import { ZSTDDecoder } from './zstddec.module.js';

const decoder = new ZSTDDecoder();

async function fetchFile(path) {
    const url=new URL(path,import.meta.url);
    const version=new URL(import.meta.url).searchParams.get('v');
    if(version)url.searchParams.set('v',version);
    const response = await fetch(url);
    if (!response.ok) throw new Error(`No se pudo descargar ${path} (HTTP ${response.status})`);
    return response;
}

function decodeValue(bytes, row, column, rows, width) {
    const start = column * width * rows + row;
    let value = bytes[start];
    if (width >= 2) value |= bytes[start + rows] << 8;
    if (width === 4) value |= bytes[start + 2 * rows] << 16 | bytes[start + 3 * rows] << 24;
    return value >>> 0;
}

function unpack(encoded, record, destination, count, width, lanes) {
    const [offset, bytes, decodedSize, mode, colors] = record;
    const stream = decoder.decode(encoded.subarray(offset, offset + bytes), decodedSize);
    if (stream.length !== decodedSize) throw new Error('Bloque de geometría incompleto');
    if (mode === 'raw') {
        destination.set(stream);
        return;
    }

    if (mode === 'palette' || mode === 'paletteDelta') {
        const palette = stream.subarray(0, colors * 3);
        const indices = stream.subarray(colors * 3);
        const indexWidth = colors <= 256 ? 1 : colors <= 65536 ? 2 : 4;
        const mask = indexWidth === 1 ? 255 : indexWidth === 2 ? 65535 : 0xffffffff;
        let previous = 0;
        for (let i = 0; i < count; i++) {
            let index = decodeValue(indices, i, 0, count, indexWidth);
            if (mode === 'paletteDelta') index = ((index + previous) & mask) >>> 0;
            if (index >= colors) throw new Error('Índice de color no válido');
            previous = index;
            const p = index * 3;
            destination[i * 3] = palette[p];
            destination[i * 3 + 1] = palette[p + 1];
            destination[i * 3 + 2] = palette[p + 2];
        }
        return;
    }

    const flat = mode === 'flatDelta' || mode === 'interleavedDelta';
    const zigzag = mode === 'delta' || flat;
    if (flat) {
        count *= lanes;
        lanes = 1;
    }
    const target = width === 4
        ? new Uint32Array(destination.buffer, destination.byteOffset, count * lanes)
        : destination;
    const interleaved = mode === 'interleavedDelta'
        ? new Uint32Array(stream.buffer, stream.byteOffset, count)
        : null;
    for (let column = 0; column < lanes; column++) {
        let previous = 0;
        for (let row = 0; row < count; row++) {
            let value = interleaved ? interleaved[row] : decodeValue(stream, row, column, count, width);
            if (zigzag) value = (previous + ((value >>> 1) ^ -(value & 1))) >>> 0;
            if (mode === 'delta8') value = (previous + value) & 255;
            if (mode === 'xor') value = (previous ^ value) >>> 0;
            target[row * lanes + column] = value;
            previous = value;
        }
    }
}

async function load(batches, verify) {
    const [manifest] = await Promise.all([
        fetchFile('./datos/mallas.json').then(r => r.json()),
        decoder.init()
    ]);
    if (batches.length !== manifest.packets.length) throw new Error('La geometría y la planta no corresponden');
    const geometry = new Uint8Array(manifest.size);
    const total = manifest.chunks.reduce((sum, item) => sum + item.bytes, manifest.shadow.bytes);
    let downloaded = 0;
    let completed = 0;
    function report() {
        self.postMessage({ progress: Math.min(1, downloaded / total), completed });
    }
    async function download(file, expected) {
        const response = await fetchFile(file);
        const data = new Uint8Array(expected);
        if (!response.body) {
            const buffer = new Uint8Array(await response.arrayBuffer());
            if (buffer.length !== expected) throw new Error('Tamaño de descarga inesperado');
            downloaded += buffer.length;
            report();
            return buffer;
        }
        const reader = response.body.getReader();
        let cursor = 0;
        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            data.set(value, cursor);
            cursor += value.length;
            downloaded += value.length;
            report();
        }
        if (cursor !== expected) throw new Error(`Descarga incompleta: ${file}`);
        return data;
    }
    const chunks = manifest.chunks.slice();
    async function nextChunk() {
        while (chunks.length) {
            const chunk = chunks.shift();
            const compressed = await download(chunk.file, chunk.bytes);
            for (const number of chunk.packets) {
                const [, , count, elements, offset] = batches[number];
                const indexOffset = (offset + count * 18 + 3) & ~3;
                const targets = [
                    [offset, count * 12, count, 4],
                    [offset + count * 12, count * 3, count, 1],
                    [offset + count * 15, count * 3, count, 1],
                    [indexOffset, elements * 4, elements / 3, 4]
                ];
                for (let i = 0; i < targets.length; i++) {
                    const [from, size, rows, width] = targets[i];
                    unpack(compressed, manifest.packets[number][i], geometry.subarray(from, from + size), rows, width, 3);
                }
                completed++;
            }
            report();
        }
    }
    const shadowJob = download(manifest.shadow.file, manifest.shadow.bytes).then(compressed => {
        const shadow = decoder.decode(compressed, manifest.shadow.size);
        if (shadow.length !== manifest.shadow.size) throw new Error('Mapa de sombras incompleto');
        return shadow;
    });
    const [shadow] = await Promise.all([shadowJob, nextChunk(), nextChunk(), nextChunk()]);
    if (completed !== batches.length) throw new Error('Faltan mallas del templo');
    if (verify) {
        const digest = await crypto.subtle.digest('SHA-256', geometry);
        const sha256 = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
        if (sha256 !== manifest.sha256) throw new Error('La geometría no coincide con la original');
        self.postMessage({ checked: sha256 });
    }
    self.postMessage({ geometry: geometry.buffer, shadow: shadow.buffer }, [geometry.buffer, shadow.buffer]);
}

self.onmessage = event => {
    load(event.data.batches, event.data.verify).catch(error => {
        self.postMessage({ error: error.message });
    });
};
