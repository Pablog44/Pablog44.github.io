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

// Ruido de la piedra. Se calcula aquí para no parar la página mientras carga.
function grain(size) {
    let seed = 984749;
    const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
    const height = new Float32Array(size * size);
    for (let u = 4; u <= size; u *= 2) {
        const grid = new Float32Array(u * u);
        for (let i = 0; i < grid.length; i++) grid[i] = random() - 0.5;
        const gain = Math.pow(4 / u, 0.3);
        for (let y = 0; y < size; y++) {
            const m = (y * u) / size, row = m | 0, below = (row + 1) % u;
            let fy = m - row;
            fy = fy * fy * (3 - 2 * fy);
            for (let x = 0; x < size; x++) {
                const v = (x * u) / size, column = v | 0, right = (column + 1) % u;
                let fx = v - column;
                fx = fx * fx * (3 - 2 * fx);
                height[x + y * size] += gain * (
                    (1 - fy) * (grid[row * u + column] * (1 - fx) + fx * grid[row * u + right]) +
                    fy * (grid[below * u + column] * (1 - fx) + fx * grid[below * u + right]));
            }
        }
    }
    const pixels = new Uint8Array(size * size);
    for (let i = 0; i < pixels.length; i++) pixels[i] = Math.min(255, Math.max(0, 128 + height[i] * 126));
    return pixels;
}

// Reparte la geometría en columnas de 4 bytes, el formato que la tarjeta gráfica lee tal cual.
// Así el navegador no tiene que convertirla al dibujar por primera vez.
function layout(batches) {
    let size = 0;
    return {
        items: batches.map(([, , count, elements]) => {
            const wide = count > 65535;
            const item = { count, elements, wide, position: size, normal: size + count * 12, color: size + count * 16, index: size + count * 20 };
            size = (item.index + elements * (wide ? 4 : 2) + 3) & ~3;
            return item;
        }),
        get size() { return size; }
    };
}

function boundingSphere(position, count) {
    let x0 = Infinity, y0 = Infinity, z0 = Infinity, x1 = -Infinity, y1 = -Infinity, z1 = -Infinity;
    for (let i = 0; i < count * 3; i += 3) {
        const x = position[i], y = position[i + 1], z = position[i + 2];
        if (x < x0) x0 = x; if (x > x1) x1 = x;
        if (y < y0) y0 = y; if (y > y1) y1 = y;
        if (z < z0) z0 = z; if (z > z1) z1 = z;
    }
    const x = (x0 + x1) / 2, y = (y0 + y1) / 2, z = (z0 + z1) / 2;
    let far = 0;
    for (let i = 0; i < count * 3; i += 3) {
        far = Math.max(far, (position[i] - x) ** 2 + (position[i + 1] - y) ** 2 + (position[i + 2] - z) ** 2);
    }
    return [x, y, z, Math.sqrt(far)];
}

async function load(batches, verify, grainSize) {
    const [manifest] = await Promise.all([
        fetchFile('./datos/mallas.json').then(r => r.json()),
        decoder.init()
    ]);
    if (batches.length !== manifest.packets.length) throw new Error('La geometría y la planta no corresponden');
    const plan = layout(batches);
    const geometry = new Uint8Array(plan.size);
    const original = verify ? new Uint8Array(manifest.size) : null;
    const spheres = new Array(batches.length);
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
                const { count, elements, wide, position, normal, color, index } = plan.items[number];
                const records = manifest.packets[number];
                unpack(compressed, records[0], geometry.subarray(position, position + count * 12), count, 4, 3);
                const normals = new Uint8Array(count * 3);
                const colors = new Uint8Array(count * 3);
                const indices = wide
                    ? new Uint32Array(geometry.buffer, index, elements)
                    : new Uint32Array(elements);
                unpack(compressed, records[1], normals, count, 1, 3);
                unpack(compressed, records[2], colors, count, 1, 3);
                unpack(compressed, records[3], new Uint8Array(indices.buffer, indices.byteOffset, elements * 4), elements / 3, 4, 3);
                for (let i = 0, from = 0, n = normal, c = color; i < count; i++, from += 3, n += 4, c += 4) {
                    geometry[n] = normals[from];
                    geometry[n + 1] = normals[from + 1];
                    geometry[n + 2] = normals[from + 2];
                    geometry[c] = colors[from];
                    geometry[c + 1] = colors[from + 1];
                    geometry[c + 2] = colors[from + 2];
                    geometry[c + 3] = 255;
                }
                if (!wide) new Uint16Array(geometry.buffer, index, elements).set(indices);
                spheres[number] = boundingSphere(new Float32Array(geometry.buffer, position, count * 3), count);
                if (original) {
                    const start = batches[number][4];
                    original.set(geometry.subarray(position, position + count * 12), start);
                    original.set(normals, start + count * 12);
                    original.set(colors, start + count * 15);
                    original.set(new Uint8Array(indices.buffer, indices.byteOffset, elements * 4), (start + count * 18 + 3) & ~3);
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
        const digest = await crypto.subtle.digest('SHA-256', original);
        const sha256 = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
        if (sha256 !== manifest.sha256) throw new Error('La geometría no coincide con la original');
        self.postMessage({ checked: sha256 });
    }
    const stone = grain(grainSize || 512);
    self.postMessage(
        { geometry: geometry.buffer, layout: plan.items, spheres, shadow: shadow.buffer, grain: stone.buffer },
        [geometry.buffer, shadow.buffer, stone.buffer]
    );
}

self.onmessage = event => {
    load(event.data.batches, event.data.verify, event.data.grain).catch(error => {
        self.postMessage({ error: error.message });
    });
};
