// Esquemas eléctricos vectoriales SVG 100% offline para ambos modelos de dron DIY

export function getWiringDiagramHTML(modelKey) {
  if (modelKey === 'nanocam104') {
    return `
      <div class="wire-head">
        <h3>⚡ Esquema Eléctrico · NanoCam-117 (ESP32-CAM + 4× MOSFET SI2302 + MPU-6050)</h3>
        <p>Circuito mínimo funcional de 1S (3,7V). Cada motor 8520 se conmuta por el polo negativo mediante un MOSFET canal N disparable a 3,3V PWM (20 kHz).</p>
      </div>
      <svg viewBox="0 0 860 400" class="wire-svg">
        <defs>
          <marker id="arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8"/>
          </marker>
        </defs>
        <rect x="0" y="0" width="860" height="400" rx="12" fill="#090f1d"/>

        <!-- Batería 1S -->
        <rect x="24" y="34" width="146" height="92" rx="8" fill="#172236" stroke="#f97316" stroke-width="2"/>
        <text x="97" y="60" fill="#fb923c" font-size="13" font-weight="700" text-anchor="middle">LiPo 1S 3,7V</text>
        <text x="97" y="80" fill="#cbd5e1" font-size="11" text-anchor="middle">550 mAh ≥ 25C–30C</text>
        <text x="97" y="102" fill="#ef4444" font-size="11" font-weight="700" text-anchor="middle">+ VBAT (4,2V máx)</text>
        <text x="97" y="118" fill="#94a3b8" font-size="11" text-anchor="middle">- GND Común</text>

        <!-- Condensador 220uF -->
        <rect x="206" y="42" width="110" height="76" rx="8" fill="#131c2e" stroke="#facc15" stroke-width="1.6"/>
        <text x="261" y="66" fill="#fde047" font-size="12" font-weight="700" text-anchor="middle">C 220 µF</text>
        <text x="261" y="84" fill="#cbd5e1" font-size="10.5" text-anchor="middle">6,3V / 10V Low-ESR</text>
        <text x="261" y="102" fill="#94a3b8" font-size="9.5" text-anchor="middle">Evita reinicios ESP32</text>

        <!-- Bus alimentación -->
        <line x1="170" y1="62" x2="206" y2="62" stroke="#ef4444" stroke-width="3"/>
        <line x1="170" y1="102" x2="206" y2="102" stroke="#64748b" stroke-width="3"/>
        <line x1="316" y1="62" x2="540" y2="62" stroke="#ef4444" stroke-width="2.5"/>
        <line x1="316" y1="102" x2="540" y2="102" stroke="#64748b" stroke-width="2.5"/>

        <!-- ESP32-CAM -->
        <rect x="24" y="164" width="248" height="206" rx="10" fill="#111b2c" stroke="#38bdf8" stroke-width="2"/>
        <text x="148" y="190" fill="#38bdf8" font-size="14" font-weight="700" text-anchor="middle">ESP32-CAM (OV2640)</text>
        <text x="148" y="208" fill="#94a3b8" font-size="10.5" text-anchor="middle">Alimentar en pin 5V (regulador AMS1117)</text>
        <g font-family="monospace" font-size="11.5" fill="#e2e8f0">
          <text x="38" y="238">IO12 ──► PWM Motor 1 (FL · CW)</text>
          <text x="38" y="260">IO13 ──► PWM Motor 2 (FR · CCW)</text>
          <text x="38" y="282">IO15 ──► PWM Motor 3 (RL · CCW)</text>
          <text x="38" y="304">IO14 ──► PWM Motor 4 (RR · CW)</text>
          <text x="38" y="334" fill="#4ade80">IO2  ──► SDA (MPU-6050)</text>
          <text x="38" y="354" fill="#4ade80">IO4* ──► SCL (sin flash LED)</text>
        </g>

        <!-- MPU-6050 -->
        <rect x="306" y="266" width="184" height="104" rx="8" fill="#13203b" stroke="#22c55e" stroke-width="1.8"/>
        <text x="398" y="292" fill="#4ade80" font-size="13" font-weight="700" text-anchor="middle">IMU MPU-6050 (I2C)</text>
        <text x="398" y="314" fill="#cbd5e1" font-size="11" text-anchor="middle">VCC → 3,3V · GND → GND</text>
        <text x="398" y="334" fill="#cbd5e1" font-size="11" text-anchor="middle">SDA / SCL → Bus I2C 400 kHz</text>
        <text x="398" y="354" fill="#94a3b8" font-size="10" text-anchor="middle">Montar sobre espuma en CG</text>
        <line x1="272" y1="336" x2="306" y2="336" stroke="#22c55e" stroke-width="2" marker-end="url(#arr)"/>

        <!-- Etapa MOSFET (detalle x4) -->
        <rect x="524" y="34" width="312" height="336" rx="10" fill="#111827" stroke="#f97316" stroke-width="2"/>
        <text x="680" y="60" fill="#fb923c" font-size="13.5" font-weight="700" text-anchor="middle">Etapa de Potencia (×4 canales iguales)</text>

        <!-- Motor símbolo -->
        <circle cx="648" cy="118" r="24" fill="#1e293b" stroke="#cbd5e1" stroke-width="2"/>
        <text x="648" y="123" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">M 8520</text>
        <line x1="648" y1="74" x2="648" y2="94" stroke="#ef4444" stroke-width="2.5"/>
        <text x="660" y="84" fill="#ef4444" font-size="10.5" font-weight="700">+VBAT</text>

        <!-- Diodo Schottky SS14 antiparalelo -->
        <rect x="708" y="98" width="96" height="40" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
        <text x="756" y="116" fill="#7dd3fc" font-size="10.5" font-weight="700" text-anchor="middle">Diodo SS14</text>
        <text x="756" y="131" fill="#94a3b8" font-size="9.5" text-anchor="middle">Cátodo (raya) a +</text>
        <line x1="648" y1="84" x2="756" y2="84" stroke="#38bdf8" stroke-width="1.5"/>
        <line x1="756" y1="84" x2="756" y2="98" stroke="#38bdf8" stroke-width="1.5"/>
        <line x1="756" y1="138" x2="756" y2="160" stroke="#38bdf8" stroke-width="1.5"/>
        <line x1="648" y1="160" x2="756" y2="160" stroke="#38bdf8" stroke-width="1.5"/>

        <!-- MOSFET SI2302 -->
        <rect x="598" y="182" width="102" height="62" rx="7" fill="#1f2937" stroke="#facc15" stroke-width="2"/>
        <text x="649" y="205" fill="#fde047" font-size="12" font-weight="700" text-anchor="middle">MOSFET SI2302</text>
        <text x="649" y="222" fill="#cbd5e1" font-size="10" text-anchor="middle">D: Motor (-) · S: GND</text>
        <text x="649" y="236" fill="#cbd5e1" font-size="10" text-anchor="middle">G: PWM ESP32</text>

        <line x1="648" y1="142" x2="648" y2="182" stroke="#f97316" stroke-width="2.5"/>
        <line x1="648" y1="244" x2="648" y2="278" stroke="#64748b" stroke-width="2.5"/>
        <text x="660" y="274" fill="#94a3b8" font-size="11" font-weight="700">GND</text>

        <!-- R 10k pull-down -->
        <line x1="546" y1="213" x2="598" y2="213" stroke="#38bdf8" stroke-width="2"/>
        <text x="546" y="202" fill="#38bdf8" font-size="10.5" font-weight="700">PWM</text>
        <rect x="546" y="234" width="44" height="24" rx="4" fill="#1e293b" stroke="#94a3b8"/>
        <text x="568" y="250" fill="#e2e8f0" font-size="10" text-anchor="middle">10 kΩ</text>
        <line x1="568" y1="213" x2="568" y2="234" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="568" y1="258" x2="568" y2="278" stroke="#64748b" stroke-width="1.5"/>
        <line x1="568" y1="278" x2="648" y2="278" stroke="#64748b" stroke-width="2"/>

        <!-- Mapa de giro -->
        <rect x="544" y="294" width="272" height="62" rx="7" fill="#0d1526" stroke="#334155"/>
        <text x="680" y="314" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">Disposición de Giro (Vista Superior ▲ PROA)</text>
        <text x="615" y="334" fill="#fb923c" font-size="11" text-anchor="middle">FL: ↻ CW (Rojo/Azul)</text>
        <text x="748" y="334" fill="#38bdf8" font-size="11" text-anchor="middle">FR: ↺ CCW (Bco/Neg)</text>
        <text x="615" y="350" fill="#38bdf8" font-size="11" text-anchor="middle">RL: ↺ CCW (Bco/Neg)</text>
        <text x="748" y="350" fill="#fb923c" font-size="11" text-anchor="middle">RR: ↻ CW (Rojo/Azul)</text>
      </svg>
      <div class="wire-tips">
        <span><b>Nota XIAO ESP32-S3 Sense:</b> Si eliges la versión XIAO S3, usa los pines D0–D3 para los 4 PWM y D4/D5 (SDA/SCL nativos) para el MPU-6050, con programación directa por USB-C sin FTDI.</span>
      </div>
    `;
  }

  return `
    <div class="wire-head">
      <h3>⚡ Esquema Eléctrico · MicroFPV-78 (AIO F411+ELRS + 4× Brushless 0802 + FPV 5,8 GHz)</h3>
      <p>Montaje limpio y modular: la placa AIO integra controlador Betaflight, 4 ESC 5A y receptor ExpressLRS 2,4 GHz en un solo PCB de 4,8 g.</p>
    </div>
    <svg viewBox="0 0 860 360" class="wire-svg">
      <rect x="0" y="0" width="860" height="360" rx="12" fill="#090f1d"/>

      <!-- AIO FC -->
      <rect x="295" y="96" width="270" height="176" rx="12" fill="#111b2c" stroke="#38bdf8" stroke-width="2.2"/>
      <text x="430" y="128" fill="#38bdf8" font-size="15" font-weight="700" text-anchor="middle">Placa AIO F411 5A + ELRS</text>
      <text x="430" y="148" fill="#94a3b8" font-size="11" text-anchor="middle">25,5 × 25,5 mm · Betaflight · OSD</text>
      <text x="430" y="176" fill="#e2e8f0" font-size="11.5" font-family="monospace" text-anchor="middle">4× Conectores/Pads 3-Fases (M1..M4)</text>
      <text x="430" y="200" fill="#fde047" font-size="11.5" font-family="monospace" text-anchor="middle">Pads FPV: 5V · GND · CAM · VTX · TX1</text>
      <text x="430" y="226" fill="#fb923c" font-size="11.5" font-family="monospace" text-anchor="middle">Antena ELRS 2,4G integrada en PCB</text>
      <text x="430" y="252" fill="#4ade80" font-size="11.5" font-family="monospace" text-anchor="middle">USB-C → Configuración Betaflight</text>

      <!-- 4 Motores Brushless -->
      <rect x="28" y="34" width="180" height="66" rx="8" fill="#172236" stroke="#0ea5e9" stroke-width="1.8"/>
      <text x="118" y="60" fill="#7dd3fc" font-size="12" font-weight="700" text-anchor="middle">M4 · FL Brushless 0802</text>
      <text x="118" y="80" fill="#cbd5e1" font-size="10.5" text-anchor="middle">3 hilos (cualquier orden*)</text>

      <rect x="652" y="34" width="180" height="66" rx="8" fill="#172236" stroke="#0ea5e9" stroke-width="1.8"/>
      <text x="742" y="60" fill="#7dd3fc" font-size="12" font-weight="700" text-anchor="middle">M2 · FR Brushless 0802</text>
      <text x="742" y="80" fill="#cbd5e1" font-size="10.5" text-anchor="middle">3 hilos (cualquier orden*)</text>

      <rect x="28" y="260" width="180" height="66" rx="8" fill="#172236" stroke="#0ea5e9" stroke-width="1.8"/>
      <text x="118" y="286" fill="#7dd3fc" font-size="12" font-weight="700" text-anchor="middle">M3 · RL Brushless 0802</text>
      <text x="118" y="306" fill="#cbd5e1" font-size="10.5" text-anchor="middle">3 hilos (cualquier orden*)</text>

      <rect x="652" y="260" width="180" height="66" rx="8" fill="#172236" stroke="#0ea5e9" stroke-width="1.8"/>
      <text x="742" y="286" fill="#7dd3fc" font-size="12" font-weight="700" text-anchor="middle">M1 · RR Brushless 0802</text>
      <text x="742" y="306" fill="#cbd5e1" font-size="10.5" text-anchor="middle">3 hilos (cualquier orden*)</text>

      <line x1="208" y1="68" x2="295" y2="128" stroke="#38bdf8" stroke-width="2.5"/>
      <line x1="652" y1="68" x2="565" y2="128" stroke="#38bdf8" stroke-width="2.5"/>
      <line x1="208" y1="292" x2="295" y2="236" stroke="#38bdf8" stroke-width="2.5"/>
      <line x1="652" y1="292" x2="565" y2="236" stroke="#38bdf8" stroke-width="2.5"/>

      <!-- Cámara + VTX -->
      <rect x="305" y="16" width="250" height="58" rx="8" fill="#1e293b" stroke="#facc15" stroke-width="1.8"/>
      <text x="430" y="39" fill="#fde047" font-size="12.5" font-weight="700" text-anchor="middle">Cámara FPV 14×14 + VTX 5,8 GHz</text>
      <text x="430" y="58" fill="#cbd5e1" font-size="10.5" text-anchor="middle">5V (Rojo) · GND (Negro) · VID (Amarillo)</text>
      <line x1="430" y1="74" x2="430" y2="96" stroke="#facc15" stroke-width="2.5"/>

      <!-- Batería LiHV -->
      <rect x="305" y="294" width="250" height="50" rx="8" fill="#172236" stroke="#f97316" stroke-width="2"/>
      <text x="430" y="316" fill="#fb923c" font-size="12.5" font-weight="700" text-anchor="middle">LiHV 1S 450 mAh 80C (BT2.0)</text>
      <text x="430" y="334" fill="#cbd5e1" font-size="10.5" text-anchor="middle">+ VBAT (Rojo) · - GND (Negro)</text>
      <line x1="430" y1="272" x2="430" y2="294" stroke="#ef4444" stroke-width="3"/>
    </svg>
    <div class="wire-tips">
      <span><b>*Truco Brushless:</b> No hace falta cruzar cables si un motor gira al revés; en <b>Betaflight Configurator → Motores</b> puedes invertir el sentido de giro en 2 clics por software.</span>
    </div>
  `;
}
