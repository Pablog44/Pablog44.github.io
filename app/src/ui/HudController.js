/**
 * HudController — Tabbed Luxury Cathedral Pipe Organ Interface
 * 4 Clean Tabs:
 *  1. 🎼 Obras (10 Complete Urtext Masterpieces + Speed 0.25x..2.00x + Pause/Seek/Loop!)
 *  2. 🎓 Práctica (8 Conservatory Exercises + Virtuoso Demo + Interactive Wait-for-Note Coach!)
 *  3. 🎛️ Órgano (16 Physical Drawstops + 6 Presets + 3 Couplers + Swell + 6.2s Reverb!)
 *  4. 🖥️ Gráficos (Quality Presets, Resolution, Shadows, Exposure, PBR Reflections, Toggles, FPS + Cameras + X-Ray!)
 */
import { REGISTRATION_PRESETS } from '../audio/OrganAudioEngine.js';
import { CONCERT_REPERTOIRE, formatTimeMMSS } from '../audio/MidiScorePlayer.js';
import { PRACTICE_EXERCISES } from '../audio/PracticeStudio.js';
import { CAMERA_PRESETS } from '../input/InteractionManager.js';

const SHARP_SET = new Set([1, 3, 6, 8, 10]);
const NOTE_LABELS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export const GRAPHICS_PRESETS = {
  low: { pixelRatio: 0.75, shadows: 'off', exposure: 1.08, metalReflections: 0.9, godRays: false, pipeGlow: false, candleFlicker: false, fog: false },
  medium: { pixelRatio: 1.0, shadows: 'medium', exposure: 1.08, metalReflections: 1.1, godRays: true, pipeGlow: true, candleFlicker: true, fog: true },
  high: { pixelRatio: 1.5, shadows: 'high', exposure: 1.08, metalReflections: 1.35, godRays: true, pipeGlow: true, candleFlicker: true, fog: true },
  ultra: { pixelRatio: 2.0, shadows: 'ultra', exposure: 1.12, metalReflections: 1.75, godRays: true, pipeGlow: true, candleFlicker: true, fog: true },
};

export class HudController {
  constructor(audio, organRig, interaction, midiPlayer, practiceStudio, graphicsState, callbacks) {
    this.audio = audio;
    this.organRig = organRig;
    this.interaction = interaction;
    this.midiPlayer = midiPlayer;
    this.practice = practiceStudio;
    this.gfx = graphicsState;
    this.cb = callbacks;

    this.activeTab = 'works'; // 'works' | 'practice' | 'organ' | 'graphics'
    this.stopBtns = new Map();
    this.couplerBtns = new Map();
    this.workBtns = new Map();
    this.practiceCards = new Map();
    this.manualBtns = new Map();
    this.touchKeyMap = new Map();
    this.touchKeyEls = new Map();
    this.panelOpen = window.innerWidth > 960;
    this.kbdDockOpen = window.innerWidth <= 960;
    this.seeking = false;

    this._buildUI();
    this._bindXRButtons();
    this.syncUI();
  }

  _buildUI() {
    // 1. Top Luxury Bar
    const topBar = document.createElement('header');
    topBar.className = 'top-bar';
    topBar.innerHTML = `
      <div class="brand">
        <div class="brand-crest">⛪</div>
        <div>
          <div class="brand-title">GRAND ORGUE DE CATHÉDRALE</div>
          <div class="brand-sub" id="telemetry-line">735 tubos · 215 teclas · Jeux d'Orgues 1.4 SF2</div>
        </div>
      </div>
      <div class="top-actions">
        <span id="fps-badge" class="fps-badge" style="display:none">60 FPS</span>
        <button id="btn-xray-quick" class="pill-btn accent-cyan" title="Ver tracción mecánica interior (Tab)">⚙️ Rayos-X</button>
        <button id="btn-vr" class="pill-btn accent-gold" title="Entrar en Realidad Virtual dentro de la Catedral">🥽 VR Puro</button>
        <button id="btn-mr" class="pill-btn accent-emerald" title="Colocar el Órgano en tu habitación real (Passthrough MR)">🌐 Realidad Mixta</button>
        <button id="btn-kbd-toggle" class="pill-btn" title="Teclado táctil en pantalla (ideal móvil)">🎹 Teclado</button>
        <button id="btn-panel-toggle" class="pill-btn" title="Mostrar/Ocultar Consola">🎛️ Consola</button>
      </div>
    `;
    document.body.appendChild(topBar);

    // 2. Floating Practice Coach HUD (visible whenever a Practice Exercise is active!)
    this.coachHud = document.createElement('div');
    this.coachHud.className = 'coach-hud hidden';
    this.coachHud.innerHTML = `
      <div class="coach-top">
        <span class="coach-title" id="coach-title">Ejercicio</span>
        <span class="coach-stats" id="coach-stats">Precisión 100% · Racha 0</span>
        <button id="btn-coach-stop" class="mini-btn danger">✕ Salir</button>
      </div>
      <div class="coach-target" id="coach-target">Toca: C4</div>
      <div class="coach-hint" id="coach-hint">Indicación de digitación / pedalero</div>
      <div class="coach-bar"><div id="coach-bar-fill"></div></div>
    `;
    document.body.appendChild(this.coachHud);

    // 3. Floating Right Tabbed Console Drawer
    this.drawer = document.createElement('aside');
    this.drawer.className = `console-drawer ${this.panelOpen ? 'open' : ''}`;
    this.drawer.innerHTML = `
      <nav class="drawer-tabs">
        <button class="dtab active" data-tab="works">🎼 Obras</button>
        <button class="dtab" data-tab="practice">🎓 Práctica</button>
        <button class="dtab" data-tab="organ">🎛️ Órgano</button>
        <button class="dtab" data-tab="graphics">🖥️ Gráficos</button>
      </nav>
      <div class="drawer-scroll">
        <!-- TAB 1: 10 COMPLETE VIRTUOSO CATHEDRAL WORKS -->
        <div class="tab-pane active" id="pane-works">
          <section class="card transport-card">
            <div class="card-head">🎻 Reproductor de Concierto (Partituras Urtext Completas)</div>
            <div class="now-playing" id="now-playing-title">Selecciona una obra completa abajo</div>
            <div class="seek-row">
              <span id="time-cur">0:00</span>
              <input type="range" id="sl-seek" min="0" max="1000" value="0" />
              <span id="time-tot">0:00</span>
            </div>
            <div class="transport-btns">
              <button id="btn-play-pause" class="pill-btn accent-gold">▶ Reproducir</button>
              <button id="btn-stop-work" class="pill-btn">⏹ Detener</button>
              <button id="btn-loop-work" class="pill-btn" title="Repetir obra en bucle">🔁 Bucle</button>
            </div>
            <div class="slider-row">
              <label>⚡ Velocidad de Reproducción <span id="val-work-speed">1.00×</span></label>
              <input type="range" id="sl-work-speed" min="25" max="200" step="5" value="100" />
            </div>
            <div class="speed-pills" id="work-speed-pills">
              <button class="sp-btn" data-spd="0.5">0.5× Estudio</button>
              <button class="sp-btn" data-spd="0.75">0.75×</button>
              <button class="sp-btn active" data-spd="1">1.0× Concierto</button>
              <button class="sp-btn" data-spd="1.25">1.25×</button>
              <button class="sp-btn" data-spd="1.5">1.5× Virtuoso</button>
            </div>
          </section>
          <section class="card">
            <div class="card-head">📚 Repertorio Completo (10 Obras Maestras · +1h 18m)</div>
            <div class="repertoire-list" id="repertoire-list"></div>
          </section>
        </div>

        <!-- TAB 2: CONSERVATORY PRACTICE EXERCISES & WAIT COACH -->
        <div class="tab-pane" id="pane-practice">
          <section class="card">
            <div class="card-head">🎓 Estudio de Práctica Organística</div>
            <div class="slider-row">
              <label>⚡ Velocidad Demostración <span id="val-pr-speed">1.00×</span></label>
              <input type="range" id="sl-pr-speed" min="25" max="200" step="5" value="100" />
            </div>
            <div class="speed-pills" id="pr-speed-pills">
              <button class="sp-btn" data-spd="0.5">0.5× Lento</button>
              <button class="sp-btn" data-spd="0.75">0.75×</button>
              <button class="sp-btn active" data-spd="1">1.0×</button>
              <button class="sp-btn" data-spd="1.3">1.3× Rápido</button>
            </div>
            <div class="toggle-row inline-checks">
              <label class="chk-label"><input type="checkbox" id="chk-metro" checked /> ⏱ Metrónomo</label>
              <label class="chk-label"><input type="checkbox" id="chk-pr-loop" checked /> 🔁 Repetir Demo</label>
            </div>
            <p class="practice-tip">
              Usa <b>▶ Demo</b> para escuchar la articulación exacta, o <b>🎓 Practicar</b> para que el órgano ilumine en <b style="color:#5ee6a8">verde esmeralda</b> las teclas exactas y espere tu ejecución (Ratón, Teclado, Móvil, MIDI o Manos VR).
            </p>
          </section>
          <section class="card">
            <div class="card-head">🔥 8 Ejercicios de Conservatorio (Pedalero y Manuales)</div>
            <div class="practice-list" id="practice-list"></div>
          </section>
        </div>

        <!-- TAB 3: ORGAN STOPS, PRESETS, COUPLERS & ACOUSTICS -->
        <div class="tab-pane" id="pane-organ">
          <section class="card">
            <div class="card-head">✨ Combinaciones de Registros</div>
            <div class="preset-grid" id="preset-grid"></div>
          </section>
          <section class="card">
            <div class="card-head">🎚️ Expresión, Acústica y Acoplamientos</div>
            <div class="slider-row">
              <label>🪟 Caja Expresiva (Persianas Récit) <span id="val-swell">78%</span></label>
              <input type="range" id="sl-swell" min="0" max="100" value="78" />
            </div>
            <div class="slider-row">
              <label>🏛️ Reverberación Catedral (6.2s IR) <span id="val-reverb">62%</span></label>
              <input type="range" id="sl-reverb" min="0" max="100" value="62" />
            </div>
            <div class="slider-row">
              <label>🔊 Volumen Maestro <span id="val-vol">85%</span></label>
              <input type="range" id="sl-vol" min="0" max="125" value="85" />
            </div>
            <div class="coupler-row" id="coupler-row"></div>
          </section>
          <section class="card">
            <div class="card-head">🎺 16 Tiradores Reales (Jeux d'Orgues 1.4 SF2)</div>
            <div class="stops-container" id="stops-container"></div>
          </section>
        </div>

        <!-- TAB 4: GRAPHICS SETTINGS, CAMERAS & X-RAY -->
        <div class="tab-pane" id="pane-graphics">
          <section class="card">
            <div class="card-head">📷 Cámaras y Rayos-X Mecánico</div>
            <div class="cam-grid" id="cam-grid"></div>
            <div class="slider-row">
              <label>⚙️ Vista Rayos-X Interior <span id="val-xray">0%</span></label>
              <input type="range" id="sl-xray" min="0" max="100" value="0" />
            </div>
            <div class="slider-row" id="mr-scale-row" style="display:none">
              <label>📐 Escala Realidad Mixta <span id="val-mr-scale">55%</span></label>
              <input type="range" id="sl-mr-scale" min="20" max="100" value="55" />
            </div>
            <div class="toggle-row">
              <label class="chk-label"><input type="checkbox" id="chk-walk" /> Modo Caminar (WASD / Flechas)</label>
            </div>
          </section>

          <section class="card">
            <div class="card-head">🖥️ Ajustes de Gráficos PBR</div>
            <div class="gfx-presets" id="gfx-presets">
              <button class="gp-btn" data-gp="low">Baja (Móvil)</button>
              <button class="gp-btn" data-gp="medium">Media</button>
              <button class="gp-btn" data-gp="high">Alta</button>
              <button class="gp-btn" data-gp="ultra">Ultra PBR</button>
            </div>
            <div class="gfx-select-row">
              <label>Resolución (Pixel Ratio)</label>
              <select id="sel-pixel-ratio">
                <option value="0.75">0.75× (Rendimiento)</option>
                <option value="1">1.0× (Estándar)</option>
                <option value="1.5">1.5× (Alta Nitidez)</option>
                <option value="2">2.0× (Nativa HiDPI)</option>
              </select>
            </div>
            <div class="gfx-select-row">
              <label>Sombras en Tiempo Real</label>
              <select id="sel-shadows">
                <option value="off">Desactivadas</option>
                <option value="low">Bajas (512 px)</option>
                <option value="medium">Medias (1024 px)</option>
                <option value="high">Altas (2048 px)</option>
                <option value="ultra">Ultra (4096 px)</option>
              </select>
            </div>
            <div class="slider-row">
              <label>☀️ Exposición / Brillo <span id="val-exposure">1.08</span></label>
              <input type="range" id="sl-exposure" min="60" max="170" value="108" />
            </div>
            <div class="slider-row">
              <label>✨ Reflejos Metálicos PBR (Tubos/Oro) <span id="val-metal">1.35×</span></label>
              <input type="range" id="sl-metal" min="40" max="250" value="135" />
            </div>
            <div class="gfx-toggles">
              <label class="chk-label"><input type="checkbox" id="chk-godrays" checked /> Haces de Luz de Vidrieras (God Rays)</label>
              <label class="chk-label"><input type="checkbox" id="chk-pipeglow" checked /> Brillo Acústico en Bocas de Tubos</label>
              <label class="chk-label"><input type="checkbox" id="chk-flicker" checked /> Parpadeo de Velas en Lámparas</label>
              <label class="chk-label"><input type="checkbox" id="chk-fog" checked /> Niebla Atmosférica de Catedral</label>
              <label class="chk-label"><input type="checkbox" id="chk-fps" /> Mostrar Contador FPS y Draw Calls</label>
            </div>
          </section>

          <section class="card help-card">
            <div class="card-head">⌨️ Controles Rápidos</div>
            <ul class="help-list">
              <li><b>Ratón / Táctil 3D:</b> Clic o arrastre (glissando) sobre los 3 teclados, pedalero, 16 tiradores o pedal de expresión.</li>
              <li><b>Teclado PC:</b> Filas <code>Z–M</code> y <code>Q–P</code> (2 octavas). <code>F1–F4</code> manual/pedalero. <code>- / +</code> octava. <code>Tab</code> Rayos-X.</li>
              <li><b>VR / MR:</b> Láser + háptica o <b>Hand Tracking</b> tocando las teclas con los dedos.</li>
              <li><b>MIDI USB:</b> Conecta cualquier teclado MIDI real y toca o practica al instante.</li>
            </ul>
          </section>
        </div>
      </div>
    `;
    document.body.appendChild(this.drawer);

    // 4. Bottom Ergonomic Multi-Touch Keyboard Dock
    this.kbdDock = document.createElement('div');
    this.kbdDock.className = `kbd-dock ${this.kbdDockOpen ? 'open' : ''}`;
    this.kbdDock.innerHTML = `
      <div class="kbd-toolbar">
        <div class="manual-tabs" id="manual-tabs"></div>
        <div class="oct-controls">
          <button id="btn-oct-down" class="mini-btn">− Oct</button>
          <span id="oct-label" class="oct-badge">C3–C5</span>
          <button id="btn-oct-up" class="mini-btn">+ Oct</button>
          <button id="btn-panic" class="mini-btn danger" title="Silenciar todas las notas">■ Silencio</button>
        </div>
      </div>
      <div class="piano-keys" id="touch-piano"></div>
    `;
    document.body.appendChild(this.kbdDock);

    // 5. Audio Unlock Banner
    this.audioBanner = document.createElement('div');
    this.audioBanner.className = 'audio-banner';
    this.audioBanner.innerHTML = `
      <span>🔊 Toca cualquier tecla o elige una de las <b>10 obras completas</b> para activar <b>Jeux d'Orgues 1.4 SF2</b> + Catedral 6.2s</span>
    `;
    document.body.appendChild(this.audioBanner);

    this._populateControls();
  }

  _populateControls() {
    // Tabs switching
    this.drawer.querySelectorAll('.dtab').forEach((btn) => {
      btn.onclick = () => {
        this.activeTab = btn.dataset.tab;
        this.drawer.querySelectorAll('.dtab').forEach((b) => b.classList.toggle('active', b === btn));
        this.drawer.querySelectorAll('.tab-pane').forEach((p) => p.classList.toggle('active', p.id === `pane-${this.activeTab}`));
      };
    });

    // Top bar actions
    document.getElementById('btn-panel-toggle').onclick = () => {
      this.panelOpen = !this.panelOpen;
      this.drawer.classList.toggle('open', this.panelOpen);
    };
    document.getElementById('btn-kbd-toggle').onclick = () => {
      this.kbdDockOpen = !this.kbdDockOpen;
      this.kbdDock.classList.toggle('open', this.kbdDockOpen);
    };
    document.getElementById('btn-xray-quick').onclick = () => {
      this.cb.setXRay(this.organRig.xrayLevel > 0.3 ? 0.0 : 0.92);
    };

    // ==================== TAB 1: REPERTOIRE & TRANSPORT ====================
    const repList = document.getElementById('repertoire-list');
    for (const p of CONCERT_REPERTOIRE) {
      const b = document.createElement('button');
      b.className = 'work-btn';
      b.innerHTML = `
        <div class="work-title">▶ ${p.title}</div>
        <div class="work-meta"><span>${p.era}</span><span class="work-tag">${p.difficulty}</span></div>
      `;
      b.onclick = async () => {
        await this.audio.init();
        this.hideAudioBanner();
        this.practice.stop();
        if (this.midiPlayer.currentPiece?.id === p.id && this.midiPlayer.playing && !this.midiPlayer.paused) {
          this.midiPlayer.togglePause();
        } else {
          b.querySelector('.work-title').textContent = `⏳ Cargando ${p.title}...`;
          await this.midiPlayer.play(p.id);
        }
        this.syncUI();
      };
      repList.appendChild(b);
      this.workBtns.set(p.id, b);
    }

    document.getElementById('btn-play-pause').onclick = async () => {
      await this.audio.init();
      this.hideAudioBanner();
      if (!this.midiPlayer.currentPiece) {
        this.practice.stop();
        await this.midiPlayer.play(CONCERT_REPERTOIRE[0].id);
      } else {
        this.midiPlayer.togglePause();
      }
      this.syncUI();
    };
    document.getElementById('btn-stop-work').onclick = () => {
      this.midiPlayer.stop();
      this.syncUI();
    };
    document.getElementById('btn-loop-work').onclick = () => {
      this.midiPlayer.loop = !this.midiPlayer.loop;
      this.syncUI();
    };

    const slSeek = document.getElementById('sl-seek');
    slSeek.onpointerdown = () => { this.seeking = true; };
    slSeek.oninput = (e) => {
      if (this.midiPlayer.duration > 0) {
        const t = (Number(e.target.value) / 1000) * this.midiPlayer.duration;
        document.getElementById('time-cur').textContent = formatTimeMMSS(t);
      }
    };
    slSeek.onchange = (e) => {
      this.seeking = false;
      if (this.midiPlayer.duration > 0) {
        this.midiPlayer.seek((Number(e.target.value) / 1000) * this.midiPlayer.duration);
      }
    };

    const slWorkSpd = document.getElementById('sl-work-speed');
    slWorkSpd.oninput = (e) => {
      const spd = Number(e.target.value) / 100;
      this.midiPlayer.setSpeed(spd);
      this.syncUI();
    };
    document.querySelectorAll('#work-speed-pills .sp-btn').forEach((btn) => {
      btn.onclick = () => {
        this.midiPlayer.setSpeed(Number(btn.dataset.spd));
        this.syncUI();
      };
    });

    // ==================== TAB 2: PRACTICE STUDIO ====================
    const prList = document.getElementById('practice-list');
    for (const ex of PRACTICE_EXERCISES) {
      const card = document.createElement('div');
      card.className = 'practice-card';
      card.innerHTML = `
        <div class="pr-title">${ex.title}</div>
        <div class="pr-meta">${ex.level} · ${ex.steps.length} pasos · ${ex.bpm} BPM</div>
        <div class="pr-desc">${ex.description}</div>
        <div class="pr-actions">
          <button class="pr-btn demo">▶ Demo Virtuosa</button>
          <button class="pr-btn wait">🎓 Practicar (Guiado)</button>
        </div>
      `;
      card.querySelector('.pr-btn.demo').onclick = async () => {
        await this.audio.init();
        this.hideAudioBanner();
        this.midiPlayer.stop();
        if (this.practice.activeExercise?.id === ex.id && this.practice.mode === 'demo') {
          this.practice.stop();
        } else {
          this.practice.startDemo(ex.id);
        }
        this.syncUI();
      };
      card.querySelector('.pr-btn.wait').onclick = async () => {
        await this.audio.init();
        this.hideAudioBanner();
        this.midiPlayer.stop();
        this.practice.startWaitPractice(ex.id);
        // Open keyboard dock automatically for effortless guided practice if closed on smaller screens!
        if (!this.kbdDockOpen) {
          this.kbdDockOpen = true;
          this.kbdDock.classList.add('open');
        }
        this.syncUI();
      };
      prList.appendChild(card);
      this.practiceCards.set(ex.id, card);
    }

    document.getElementById('btn-coach-stop').onclick = () => {
      this.practice.stop();
      this.syncUI();
    };
    const slPrSpd = document.getElementById('sl-pr-speed');
    slPrSpd.oninput = (e) => {
      this.practice.setSpeed(Number(e.target.value) / 100);
      this.syncUI();
    };
    document.querySelectorAll('#pr-speed-pills .sp-btn').forEach((btn) => {
      btn.onclick = () => {
        this.practice.setSpeed(Number(btn.dataset.spd));
        this.syncUI();
      };
    });
    document.getElementById('chk-metro').onchange = (e) => this.practice.setMetronome(e.target.checked);
    document.getElementById('chk-pr-loop').onchange = (e) => this.practice.setLoop(e.target.checked);

    // ==================== TAB 3: ORGAN STOPS & ACOUSTICS ====================
    const presetGrid = document.getElementById('preset-grid');
    for (const [k, p] of Object.entries(REGISTRATION_PRESETS)) {
      const b = document.createElement('button');
      b.className = 'preset-btn';
      b.textContent = p.label;
      b.onclick = () => this.cb.applyPreset(k);
      presetGrid.appendChild(b);
    }

    this.slSwell = document.getElementById('sl-swell');
    this.valSwell = document.getElementById('val-swell');
    this.slSwell.oninput = (e) => this.cb.setSwell(Number(e.target.value) / 100);

    const slRev = document.getElementById('sl-reverb');
    const valRev = document.getElementById('val-reverb');
    slRev.oninput = (e) => {
      const v = Number(e.target.value);
      valRev.textContent = `${v}%`;
      this.audio.setReverbMix(v / 100);
    };

    const slVol = document.getElementById('sl-vol');
    const valVol = document.getElementById('val-vol');
    slVol.oninput = (e) => {
      const v = Number(e.target.value);
      valVol.textContent = `${v}%`;
      this.audio.setMasterVolume(v / 100);
    };

    const cRow = document.getElementById('coupler-row');
    [
      ['posToGo', 'POS → GO'],
      ['recToGo', 'REC → GO'],
      ['goToPed', 'GO → PÉD'],
    ].forEach(([key, label]) => {
      const b = document.createElement('button');
      b.className = `coupler-btn ${this.audio.couplers[key] ? 'active' : ''}`;
      b.textContent = label;
      b.onclick = () => {
        this.audio.setCoupler(key, !this.audio.couplers[key]);
        this.syncUI();
      };
      cRow.appendChild(b);
      this.couplerBtns.set(key, b);
    });

    const stopsCont = document.getElementById('stops-container');
    [
      { code: 'GO', label: 'II. Grand-Orgue' },
      { code: 'POS', label: 'I. Positif' },
      { code: 'REC', label: 'III. Récit Expressif' },
      { code: 'PED', label: 'Pédale (32\' / 16\')' },
    ].forEach((dm) => {
      const grp = document.createElement('div');
      grp.className = 'stop-div-group';
      grp.innerHTML = `<div class="stop-div-title">${dm.label}</div>`;
      const grid = document.createElement('div');
      grid.className = 'stop-grid';
      for (const st of this.organRig.manifest.stops.filter((s) => s.div === dm.code)) {
        const b = document.createElement('button');
        b.className = `stop-knob-btn ${this.audio.activeStops.has(st.id) ? 'on' : ''}`;
        b.innerHTML = `<span class="knob-dot"></span><span>${st.name}</span>`;
        b.onclick = () => this.cb.toggleStop(st.id);
        grid.appendChild(b);
        this.stopBtns.set(st.id, b);
      }
      grp.appendChild(grid);
      stopsCont.appendChild(grp);
    });

    // ==================== TAB 4: CAMERAS, X-RAY & GRAPHICS SETTINGS ====================
    const camGrid = document.getElementById('cam-grid');
    for (const [k, cam] of Object.entries(CAMERA_PRESETS)) {
      const b = document.createElement('button');
      b.className = 'cam-btn';
      b.textContent = cam.label;
      b.onclick = () => this.interaction.goToCameraPreset(k);
      camGrid.appendChild(b);
    }

    this.slXray = document.getElementById('sl-xray');
    this.valXray = document.getElementById('val-xray');
    this.slXray.oninput = (e) => this.cb.setXRay(Number(e.target.value) / 100);

    const slMR = document.getElementById('sl-mr-scale');
    const valMR = document.getElementById('val-mr-scale');
    slMR.oninput = (e) => {
      const v = Number(e.target.value);
      valMR.textContent = `${v}%`;
      this.interaction.setOrganMRScale(v / 100);
    };

    document.getElementById('chk-walk').onchange = (e) => {
      this.interaction.walkMode = e.target.checked;
    };

    // Graphics Presets & Controls
    document.querySelectorAll('#gfx-presets .gp-btn').forEach((btn) => {
      btn.onclick = () => {
        const key = btn.dataset.gp;
        const p = GRAPHICS_PRESETS[key];
        if (p) {
          this.cb.applyGraphics({ ...this.gfx, ...p, preset: key });
          this.syncGraphicsUI();
        }
      };
    });

    document.getElementById('sel-pixel-ratio').onchange = (e) => {
      this.cb.applyGraphics({ ...this.gfx, pixelRatio: Number(e.target.value), preset: 'custom' });
      this.syncGraphicsUI();
    };
    document.getElementById('sel-shadows').onchange = (e) => {
      this.cb.applyGraphics({ ...this.gfx, shadows: e.target.value, preset: 'custom' });
      this.syncGraphicsUI();
    };
    document.getElementById('sl-exposure').oninput = (e) => {
      this.cb.applyGraphics({ ...this.gfx, exposure: Number(e.target.value) / 100, preset: 'custom' });
      this.syncGraphicsUI();
    };
    document.getElementById('sl-metal').oninput = (e) => {
      this.cb.applyGraphics({ ...this.gfx, metalReflections: Number(e.target.value) / 100, preset: 'custom' });
      this.syncGraphicsUI();
    };
    document.getElementById('chk-godrays').onchange = (e) => {
      this.cb.applyGraphics({ ...this.gfx, godRays: e.target.checked, preset: 'custom' });
      this.syncGraphicsUI();
    };
    document.getElementById('chk-pipeglow').onchange = (e) => {
      this.cb.applyGraphics({ ...this.gfx, pipeGlow: e.target.checked, preset: 'custom' });
      this.syncGraphicsUI();
    };
    document.getElementById('chk-flicker').onchange = (e) => {
      this.cb.applyGraphics({ ...this.gfx, candleFlicker: e.target.checked, preset: 'custom' });
      this.syncGraphicsUI();
    };
    document.getElementById('chk-fog').onchange = (e) => {
      this.cb.applyGraphics({ ...this.gfx, fog: e.target.checked, preset: 'custom' });
      this.syncGraphicsUI();
    };
    document.getElementById('chk-fps').onchange = (e) => {
      this.cb.applyGraphics({ ...this.gfx, showFps: e.target.checked });
      this.syncGraphicsUI();
    };

    // ==================== BOTTOM MULTI-TOUCH KEYBOARD ====================
    const mTabs = document.getElementById('manual-tabs');
    [
      ['POS', 'I. Positif'],
      ['GO', 'II. Grand-Orgue'],
      ['REC', 'III. Récit'],
      ['PED', 'Pédale 32\''],
    ].forEach(([code, label]) => {
      const b = document.createElement('button');
      b.className = `manual-tab ${this.interaction.activeManual === code ? 'active' : ''}`;
      b.textContent = label;
      b.onclick = () => {
        this.interaction.activeManual = code;
        this.rebuildTouchKeyboard();
        this.syncUI();
      };
      mTabs.appendChild(b);
      this.manualBtns.set(code, b);
    });

    document.getElementById('btn-oct-down').onclick = () => {
      this.interaction.baseOctaveMidi = Math.max(36, this.interaction.baseOctaveMidi - 12);
      this.rebuildTouchKeyboard();
    };
    document.getElementById('btn-oct-up').onclick = () => {
      this.interaction.baseOctaveMidi = Math.min(72, this.interaction.baseOctaveMidi + 12);
      this.rebuildTouchKeyboard();
    };
    document.getElementById('btn-panic').onclick = () => {
      this.midiPlayer.stop();
      this.practice.stop();
      this.audio.allNotesOff();
      this.organRig.releaseAllKeys();
      this.syncUI();
    };

    this.rebuildTouchKeyboard();
    this.syncGraphicsUI();
  }

  rebuildTouchKeyboard() {
    const piano = document.getElementById('touch-piano');
    piano.innerHTML = '';
    this.touchKeyEls.clear();

    const div = this.interaction.activeManual;
    const startMidi = div === 'PED' ? 36 : this.interaction.baseOctaveMidi;
    const endMidi = div === 'PED' ? 60 : Math.min(96, startMidi + 24);
    const octLbl = document.getElementById('oct-label');
    const n0 = `${NOTE_LABELS[startMidi % 12]}${Math.floor(startMidi / 12) - 1}`;
    const n1 = `${NOTE_LABELS[endMidi % 12]}${Math.floor(endMidi / 12) - 1}`;
    octLbl.textContent = `${n0}–${n1}`;

    const whites = [];
    for (let m = startMidi; m <= endMidi; m++) {
      if (!SHARP_SET.has(m % 12)) whites.push(m);
    }
    const wPct = 100 / whites.length;

    whites.forEach((m, idx) => {
      const el = document.createElement('div');
      el.className = 'tkey white';
      el.dataset.midi = String(m);
      el.style.left = `${idx * wPct}%`;
      el.style.width = `${wPct}%`;
      if (m % 12 === 0) el.innerHTML = `<span>C${Math.floor(m / 12) - 1}</span>`;
      piano.appendChild(el);
      this.touchKeyEls.set(m, el);
    });

    for (let m = startMidi; m <= endMidi; m++) {
      if (SHARP_SET.has(m % 12)) {
        const leftIdx = whites.indexOf(m - 1);
        if (leftIdx < 0) continue;
        const el = document.createElement('div');
        el.className = 'tkey black';
        el.dataset.midi = String(m);
        el.style.left = `${(leftIdx + 1) * wPct - wPct * 0.34}%`;
        el.style.width = `${wPct * 0.68}%`;
        piano.appendChild(el);
        this.touchKeyEls.set(m, el);
      }
    }

    const findKeyAt = (x, y) => {
      const el = document.elementFromPoint(x, y);
      if (!el) return null;
      const k = el.closest('.tkey');
      return k ? { el: k, midi: Number(k.dataset.midi) } : null;
    };

    piano.onpointerdown = (e) => {
      e.preventDefault();
      piano.setPointerCapture(e.pointerId);
      const hit = findKeyAt(e.clientX, e.clientY);
      if (hit) {
        const curDiv = this.interaction.activeManual;
        this.touchKeyMap.set(e.pointerId, { div: curDiv, midi: hit.midi, el: hit.el });
        hit.el.classList.add('pressed');
        this.cb.pressKey(curDiv, hit.midi, 112, true);
      }
    };
    piano.onpointermove = (e) => {
      if (!this.touchKeyMap.has(e.pointerId)) return;
      const prev = this.touchKeyMap.get(e.pointerId);
      const hit = findKeyAt(e.clientX, e.clientY);
      if (hit && hit.midi !== prev.midi) {
        prev.el.classList.remove('pressed');
        this.cb.releaseKey(prev.div, prev.midi);
        const curDiv = this.interaction.activeManual;
        this.touchKeyMap.set(e.pointerId, { div: curDiv, midi: hit.midi, el: hit.el });
        hit.el.classList.add('pressed');
        this.cb.pressKey(curDiv, hit.midi, 110, true);
      }
    };
    const endTouch = (e) => {
      if (!this.touchKeyMap.has(e.pointerId)) return;
      const prev = this.touchKeyMap.get(e.pointerId);
      prev.el.classList.remove('pressed');
      this.cb.releaseKey(prev.div, prev.midi);
      this.touchKeyMap.delete(e.pointerId);
    };
    piano.onpointerup = endTouch;
    piano.onpointercancel = endTouch;
    this.syncGuidedTouchKeys();
  }

  syncGuidedTouchKeys() {
    for (const el of this.touchKeyEls.values()) {
      el.classList.remove('guided');
    }
    if (this.organRig.guidedTargetKeys.size === 0) return;
    for (const kStr of this.organRig.guidedTargetKeys) {
      const [, midiStr] = kStr.split(':');
      const m = Number(midiStr);
      if (this.touchKeyEls.has(m)) {
        this.touchKeyEls.get(m).classList.add('guided');
      }
    }
  }

  async _bindXRButtons() {
    const btnVR = document.getElementById('btn-vr');
    const btnMR = document.getElementById('btn-mr');
    const support = await this.interaction.checkXRSupport();

    if (!support.vr) btnVR.classList.add('xr-unavail');
    if (!support.mr) btnMR.classList.add('xr-unavail');
    btnVR.onclick = async () => {
      await this.audio.init();
      this.hideAudioBanner();
      await this.interaction.enterXR('immersive-vr');
    };
    btnMR.onclick = async () => {
      await this.audio.init();
      this.hideAudioBanner();
      await this.interaction.enterXR('immersive-ar');
    };
  }

  hideAudioBanner() {
    if (this.audioBanner) this.audioBanner.classList.add('hidden');
  }

  syncGraphicsUI() {
    const g = this.gfx;
    document.querySelectorAll('#gfx-presets .gp-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.gp === g.preset);
    });
    const selPR = document.getElementById('sel-pixel-ratio');
    if (selPR) selPR.value = String(g.pixelRatio);
    const selSh = document.getElementById('sel-shadows');
    if (selSh) selSh.value = g.shadows;
    const slExp = document.getElementById('sl-exposure');
    if (slExp) {
      slExp.value = String(Math.round(g.exposure * 100));
      document.getElementById('val-exposure').textContent = g.exposure.toFixed(2);
    }
    const slMet = document.getElementById('sl-metal');
    if (slMet) {
      slMet.value = String(Math.round(g.metalReflections * 100));
      document.getElementById('val-metal').textContent = `${g.metalReflections.toFixed(2)}×`;
    }
    document.getElementById('chk-godrays').checked = Boolean(g.godRays);
    document.getElementById('chk-pipeglow').checked = Boolean(g.pipeGlow);
    document.getElementById('chk-flicker').checked = Boolean(g.candleFlicker);
    document.getElementById('chk-fog').checked = Boolean(g.fog);
    document.getElementById('chk-fps').checked = Boolean(g.showFps);
    const fpsEl = document.getElementById('fps-badge');
    if (fpsEl) fpsEl.style.display = g.showFps ? 'inline-flex' : 'none';
  }

  syncUI() {
    // 1. Stops, Couplers, Manuals, Swell, X-Ray
    for (const [id, btn] of this.stopBtns.entries()) {
      btn.classList.toggle('on', this.audio.activeStops.has(id));
    }
    for (const [key, btn] of this.couplerBtns.entries()) {
      btn.classList.toggle('active', Boolean(this.audio.couplers[key]));
    }
    for (const [code, btn] of this.manualBtns.entries()) {
      btn.classList.toggle('active', this.interaction.activeManual === code);
    }
    if (this.slSwell) {
      const pct = Math.round(this.organRig.swellTarget * 100);
      this.slSwell.value = String(pct);
      this.valSwell.textContent = `${pct}%`;
    }
    if (this.slXray) {
      const pct = Math.round(this.organRig.xrayLevel * 100);
      this.slXray.value = String(pct);
      this.valXray.textContent = `${pct}%`;
      document.getElementById('btn-xray-quick').classList.toggle('active', pct > 20);
    }
    const mrRow = document.getElementById('mr-scale-row');
    if (mrRow) mrRow.style.display = this.interaction.xrMode === 'immersive-ar' ? 'flex' : 'none';

    // 2. Concert Repertoire Transport & Speed
    const np = document.getElementById('now-playing-title');
    const btnPP = document.getElementById('btn-play-pause');
    const btnLp = document.getElementById('btn-loop-work');
    if (this.midiPlayer.currentPiece) {
      np.textContent = `${this.midiPlayer.playing && !this.midiPlayer.paused ? '🎶' : '⏸'} ${this.midiPlayer.currentPiece.title}`;
    } else {
      np.textContent = 'Selecciona una de las 10 obras completas abajo';
    }
    btnPP.textContent = this.midiPlayer.playing && !this.midiPlayer.paused ? '⏸ Pausar' : '▶ Reproducir';
    btnLp.classList.toggle('active', this.midiPlayer.loop);

    const wSpd = this.midiPlayer.speed;
    document.getElementById('sl-work-speed').value = String(Math.round(wSpd * 100));
    document.getElementById('val-work-speed').textContent = `${wSpd.toFixed(2)}×`;
    document.querySelectorAll('#work-speed-pills .sp-btn').forEach((b) => {
      b.classList.toggle('active', Math.abs(Number(b.dataset.spd) - wSpd) < 0.03);
    });

    for (const p of CONCERT_REPERTOIRE) {
      const btn = this.workBtns.get(p.id);
      if (!btn) continue;
      const isCur = this.midiPlayer.currentPiece?.id === p.id && this.midiPlayer.playing;
      btn.classList.toggle('playing', isCur);
      const tEl = btn.querySelector('.work-title');
      if (tEl) tEl.textContent = `${isCur && !this.midiPlayer.paused ? '⏸' : '▶'} ${p.title}`;
    }

    // 3. Practice Studio & Coach Floating Banner
    const pSpd = this.practice.speed;
    document.getElementById('sl-pr-speed').value = String(Math.round(pSpd * 100));
    document.getElementById('val-pr-speed').textContent = `${pSpd.toFixed(2)}×`;
    document.querySelectorAll('#pr-speed-pills .sp-btn').forEach((b) => {
      b.classList.toggle('active', Math.abs(Number(b.dataset.spd) - pSpd) < 0.03);
    });

    const summary = this.practice.getCoachSummary();
    for (const [exId, card] of this.practiceCards.entries()) {
      const isThis = summary && summary.exercise.id === exId;
      card.classList.toggle('active-ex', Boolean(isThis));
      card.querySelector('.pr-btn.demo').classList.toggle('active', Boolean(isThis && summary.mode === 'demo'));
      card.querySelector('.pr-btn.wait').classList.toggle('active', Boolean(isThis && summary.mode === 'wait'));
    }

    if (summary) {
      this.coachHud.classList.remove('hidden');
      document.getElementById('coach-title').textContent = summary.exercise.title;
      if (summary.mode === 'wait') {
        document.getElementById('coach-stats').textContent = `Paso ${Math.min(summary.stepIdx + 1, summary.totalSteps)}/${summary.totalSteps} · Precisión ${summary.accuracy}% · Racha 🔥${summary.streak}`;
        if (summary.completed) {
          document.getElementById('coach-target').textContent = '🏆 ¡EJERCICIO COMPLETADO CON PERFECCIÓN!';
          document.getElementById('coach-hint').textContent = `Precisión final: ${summary.accuracy}% — Pulsa "Practicar" para repetir o sube velocidad.`;
        } else {
          document.getElementById('coach-target').textContent = `Toca ahora: ${summary.currentNotes}`;
          document.getElementById('coach-hint').textContent = summary.hint;
        }
      } else {
        document.getElementById('coach-stats').textContent = `Demo Virtuosa (${pSpd.toFixed(2)}×) · Paso ${summary.stepIdx}/${summary.totalSteps}`;
        document.getElementById('coach-target').textContent = `Ejecutando: ${summary.currentNotes || '...'}`;
        document.getElementById('coach-hint').textContent = summary.hint;
      }
      const pct = summary.totalSteps > 0 ? Math.round((summary.stepIdx / summary.totalSteps) * 100) : 0;
      document.getElementById('coach-bar-fill').style.width = `${summary.completed ? 100 : pct}%`;
    } else {
      this.coachHud.classList.add('hidden');
    }

    this.syncGuidedTouchKeys();
  }

  updateLiveProgress(fps, drawCalls) {
    // 1. Top Telemetry Line
    const el = document.getElementById('telemetry-line');
    if (el) {
      const speaking = this.audio.getSpeakingPipeCount();
      const stopsOn = this.audio.activeStops.size;
      const status = this.audio.ready ? "Jeux d'Orgues 1.4 SF2 Activo" : 'Listo (toca cualquier tecla)';
      el.textContent = `${stopsOn}/16 registros · ${speaking} tubos sonando · ${status}`;
    }

    // 2. FPS / Draw Calls Monitor
    if (this.gfx.showFps) {
      const fpsEl = document.getElementById('fps-badge');
      if (fpsEl) fpsEl.textContent = `${fps} FPS · ${drawCalls} draws`;
    }

    // 3. Concert Seek Timeline Bar
    if (this.midiPlayer.currentPiece && !this.seeking) {
      const cur = this.midiPlayer.currentTime;
      const dur = this.midiPlayer.duration || 1;
      document.getElementById('time-cur').textContent = formatTimeMMSS(cur);
      document.getElementById('time-tot').textContent = formatTimeMMSS(dur);
      document.getElementById('sl-seek').value = String(Math.min(1000, Math.round((cur / dur) * 1000)));
    }
  }
}
