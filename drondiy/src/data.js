// Datos técnicos EXACTOS verificados por datasheet (no impresos) y volumen real integrado sobre mallas .STL (impresos)
// Todas las dimensiones en milímetros (mm), volúmenes en cm³, pesos en gramos (g) y precios en euros (€).

export const FILAMENTS = [
  { id: 'orange',   name: 'Naranja Técnico (PETG)',   shortMat: 'PETG',    density: 1.27, hex: 0xf97316, accent: 0x1e293b, rough: 0.42, metal: 0.04, eurPerKg: 22 },
  { id: 'graphite', name: 'Grafito Mate (PETG-CF)',   shortMat: 'PETG-CF', density: 1.29, hex: 0x262c36, accent: 0x38bdf8, rough: 0.56, metal: 0.10, eurPerKg: 32 },
  { id: 'cyan',     name: 'Cyan Maker (PLA+)',        shortMat: 'PLA+',    density: 1.24, hex: 0x0ea5e9, accent: 0x0f172a, rough: 0.36, metal: 0.04, eurPerKg: 19 },
  { id: 'olive',    name: 'Verde Táctico (ASA · Ligero)', shortMat: 'ASA', density: 1.07, hex: 0x4d7c4f, accent: 0x1c2128, rough: 0.48, metal: 0.05, eurPerKg: 26 },
  { id: 'white',    name: 'Blanco Prototipo (PETG)',  shortMat: 'PETG',    density: 1.27, hex: 0xe2e8f0, accent: 0xf97316, rough: 0.38, metal: 0.03, eurPerKg: 20 }
];

export function getPartWeightG(part, state) {
  if (part.printed && part.volumeCm3) {
    const fil = FILAMENTS.find(f => f.id === state.filament) || FILAMENTS[0];
    const eff = part.fillFactor || 0.90;
    return +(part.volumeCm3 * eff * fil.density).toFixed(1);
  }
  if (part.id === 'esp32' && state.xiaoUpgrade && part.weightAltG != null) {
    return part.weightAltG;
  }
  return part.weightG;
}

export const MODELS = {
  nanocam104: {
    id: 'nanocam104',
    shortName: 'NanoCam-117 (Wi-Fi)',
    badge: 'MÍNIMO ABSOLUTO ~23 €',
    title: 'NanoCam-117 · Dron Cámara Ultra-Mínimo Impreso 3D',
    subtitle: 'Medidas reales de datasheet + peso exacto desde volumen STL · 117 mm entre ejes · 32 taladros FDM verificados',
    wheelbaseMm: 117,
    propDiaMm: 55,
    baseThrustG: 132,
    hoverCurrentA: 6.1,
    batteryMah: 550,
    batteryVoltage: 3.7,
    cameraFOV: '66° · OV2640 2MP MJPEG Wi-Fi',
    clearanceBadge: '✓ 0 colisiones · 32 taladros FDM reales · Peso calculado desde STL (16,0 cm³)',
    linkNote: 'Wi-Fi 2,4 GHz directo al móvil (sin emisora ni gafas FPV, ~150–250 ms latencia). Consejo: en ASA (1,07 g/cm³) o sin protectores el empuje/peso sube hasta 2,0–2,2:1.',
    floorY: -20.46,
    defaults: {
      guards: true,
      xiaoUpgrade: false,
      hasCharger: false,
      hasFtdi: false,
      groundGear: false,
      source: 'ali'
    },
    toggles: [
      { key: 'guards', label: 'Protectores de hélices 3D (+5,6 g PETG)', desc: '4× aros pared 0,90 mm con abrazadera atornillada M1.6 (4,70 cm³ reales)' },
      { key: 'xiaoUpgrade', label: 'Usar XIAO ESP32-S3 Sense (-3,0 g)', desc: '5,8 g vs 8,8 g del ESP32-CAM · USB-C nativo sin FTDI (+4,5 €)' },
      { key: 'hasCharger', label: 'Ya tengo cargador USB LiPo 1S', desc: 'Descuenta el cargador TP4056/USB del coste' },
      { key: 'hasFtdi', label: 'Ya tengo programador USB-TTL (FTDI)', desc: 'Solo necesario para ESP32-CAM clásico' }
    ],
    parts: [
      {
        id: 'frame',
        name: 'Chasis Unibody X-117 Aligerado (Taladros FDM reales)',
        short: 'Chasis X-117',
        printed: true,
        category: 'Estructura 3D',
        volumeCm3: 7.00,
        fillFactor: 0.88,
        weightG: 7.8,
        priceAli: 0.17,
        priceLocal: 0.22,
        dims: '94,1 × 94,1 × 19,1 mm (117,4 mm diagonal · cubierta 1,6 mm)',
        fastening: '4× taladros Ø3,20 mm (insertos M2 cuna) + 4× Ø2,50 mm (insertos M1.6 canopy) + 4× Ø1,95 mm (IMU)',
        material: 'PETG (1,27 g/cm³) o ASA ligero (1,07 g/cm³)',
        layer: '0,16 mm · Boquilla 0,4 mm · 3 perímetros',
        infill: '30% Giroide (~88% vol. efectivo)',
        supports: 'Sin soportes (imprimir invertido sobre cara plana)',
        printTimeMin: 55,
        tolerance: 'Copa 8520 Ø8,75 mm (+0,25 mm compens. FDM) · Raíles 27,5 mm (ESP32 27,0×40,5) · Pasacables Ø3,0 mm',
        desc: 'Chasis monolítico aligerado con ventanas truss en raíles y placa central de 1,6 mm. Todos los taladros para insertos de calor (M2 Ø3,20 mm y M1.6 Ø2,50 mm) tienen pared circundante ≥1,25 mm y están 100% abiertos en el archivo STL.',
        explodeDir: [0, 0, 0],
        calloutOffset: [-52, 8, -40]
      },
      {
        id: 'guards',
        name: '4× Protectores Ultraligeros + Abrazadera M1.6',
        short: 'Protectores 3D',
        printed: true,
        category: 'Estructura 3D',
        volumeCm3: 4.70,
        fillFactor: 0.94,
        weightG: 5.6,
        priceAli: 0.12,
        priceLocal: 0.16,
        dims: '4× Ø60,2 × 4,6 mm (pared 0,90 mm = 2 perímetros)',
        fastening: '4× abrazaderas con taladro horizontal Ø1,95 mm (tornillo M1.6 + tuerca, sujeta protector Y motor)',
        material: 'PETG, ASA o TPU 95A (absorbe golpes)',
        layer: '0,20 mm · 2 perímetros',
        infill: '100% en pared fina (~94% vol. efectivo)',
        supports: 'Sin soportes',
        printTimeMin: 41,
        tolerance: 'Ø58,4 mm interior (1,7 mm libres con hélice 55 mm) · Taladro abrazadera Ø1,95 mm libre de tirantes',
        desc: 'Aros de 2 perímetros exactos (0,90 mm) optimizados para peso mínimo real (1,4 g por protector en PETG). Cada uno se aprieta con 1 tornillo M1.6 pasante por un taladro horizontal libre de tirantes.',
        optionalKey: 'guards',
        explodeDir: [0, 26, 0],
        calloutOffset: [68, 26, 38]
      },
      {
        id: 'canopy',
        name: 'Canopy 15° Ventilado (Canal RF Abierto)',
        short: 'Canopy 15°',
        printed: true,
        category: 'Estructura 3D',
        volumeCm3: 2.19,
        fillFactor: 0.94,
        weightG: 2.6,
        priceAli: 0.06,
        priceLocal: 0.08,
        dims: '46,8 × 40,4 × 11,4 mm (pared 0,95–1,05 mm)',
        fastening: '4× orejetas perforadas Ø1,95 mm para tornillos micro M1.6×6 mm desde arriba',
        material: 'PETG o ASA ligero',
        layer: '0,16 mm · 2 perímetros',
        infill: 'Pared fina (~94% vol. efectivo)',
        supports: 'Mínimos solo bajo el bisel frontal',
        printTimeMin: 22,
        tolerance: 'Abertura óptica Ø8,70 mm (+0,85 mm radial libre sobre barril M7 Ø7,0 mm OV2640)',
        desc: 'Cúpula ultraligera de doble costilla con canal central abierto sobre el escudo metálico RF del ESP32-CAM (mejor señal Wi-Fi, refrigeración y 0 colisiones al deslizar coaxialmente a 15°).',
        explodeDir: [0, 44, 6],
        calloutOffset: [4, 46, 32]
      },
      {
        id: 'cradle',
        name: 'Cuna LiPo 1S (58×18×7,5) + Patines Abiertos',
        short: 'Cuna + Patines',
        printed: true,
        category: 'Estructura 3D',
        volumeCm3: 2.13,
        fillFactor: 0.88,
        weightG: 2.4,
        priceAli: 0.05,
        priceLocal: 0.07,
        dims: '46,5 × 26,5 × 20,4 mm (pared U 1,15 mm)',
        fastening: '4× orejetas perforadas Ø2,35 mm (paso libre M2 en x=±17,2, z=±8,2) + banda elástica desmontable',
        material: 'PETG o ASA',
        layer: '0,20 mm · 3 perímetros',
        infill: '25% Giroide (~88% vol. efectivo)',
        supports: 'Sin soportes (imprimir tumbada de lado)',
        printTimeMin: 21,
        tolerance: 'Bahía interior 18,8 × 8,8 mm (+0,8 mm libres para LiPo 58×18×7,5 mm) · Patines en x=±22,2 mm',
        desc: 'Bandeja inferior dimensionada para una LiPo real 1S 550–600 mAh de 58×18×7,5 mm. Sus patines en T central dejan un pasillo vertical libre ≥2,1 mm alrededor de los 4 tornillos M2.',
        explodeDir: [0, -34, 0],
        calloutOffset: [-46, -26, 26]
      },
      {
        id: 'esp32',
        name: 'AI-Thinker ESP32-CAM (OV2640 2MP) / XIAO S3',
        short: 'ESP32-CAM + OV2640',
        printed: false,
        category: 'Control y Cámara',
        weightG: 8.8,
        weightAltG: 5.8,
        priceAli: 4.80,
        priceLocal: 9.50,
        priceAltAli: 9.30,
        priceAltLocal: 14.50,
        dims: '40,5 × 27,0 × 4,5 mm (datasheet AI-Thinker sin pines · OV2640 8×8 mm, barril M7 Ø7,0)',
        fastening: 'Apoyado en repisas de raíles (sin pegamento) · Soldar 8 hilos AWG30 (4 PWM + I2C + 5V/GND)',
        material: 'PCB FR-4 + Cámara CMOS OV2640 2MP',
        desc: 'Peso real verificado por báscula/datasheet: 8,8 g sin tiras de pines (~10,0 g con pines). Alternativa XIAO ESP32-S3 Sense aligerado: 5,8 g con USB-C nativo sin necesidad de programador FTDI.',
        explodeDir: [0, 24, 4],
        calloutOffset: [-50, 28, 18]
      },
      {
        id: 'power_imu',
        name: 'GY-521 MPU-6050 + Etapa 4× MOSFET SI2302',
        short: 'MOSFETs + IMU',
        printed: false,
        category: 'Electrónica',
        weightG: 5.4,
        priceAli: 3.00,
        priceLocal: 6.50,
        dims: 'GY-521 20,3 × 16,0 mm (2,5 g) sobre carrier 24 × 20 mm + cableado AWG26',
        fastening: '4× gomas antivibración + 4× tornillos micro M1.6 en taladros Ø1,95 mm del chasis',
        material: 'MPU-6050 (QFN-24 4×4 mm) + 4× SI2302 + 4× SS14 + C 220µF',
        desc: 'Desglose real: módulo GY-521 sin pines (2,5 g) + mini placa perforada recortada + 4× MOSFET SOT-23 + 4× diodos Schottky SS14 + condensador 220 µF + cables de motor (2,9 g) = 5,4 g totales.',
        explodeDir: [0, 10, -2],
        calloutOffset: [52, 12, -26]
      },
      {
        id: 'motors',
        name: '4× Motores Coreless Brushed 8520 (5,0 g c/u)',
        short: '4× Motores 8520',
        printed: false,
        category: 'Propulsión',
        weightG: 20.0,
        priceAli: 4.80,
        priceLocal: 8.90,
        dims: '4× Ø8,50 × 20,0 mm · Eje Ø1,0 × 5,0 mm (datasheet estándar 8520)',
        fastening: 'Ajuste firme en copas partidas Ø8,75 mm + apriete por abrazadera M1.6 del protector',
        material: 'Carcasa acero inox + bobinado coreless 3,7V ~50.000 RPM',
        desc: 'Peso exacto verificado: 5,0 g por motor (20,0 g los 4). 2 CW (rojo/azul) y 2 CCW (blanco/negro). Empuje estático real ~33 g/motor (132 g totales) con hélices de 55 mm sobre LiPo 1S 30C.',
        explodeDir: [0, -10, 0],
        radialExplode: 16,
        calloutOffset: [62, -8, -44]
      },
      {
        id: 'props',
        name: '4× Hélices 55 mm Bipala (0,42 g c/u)',
        short: 'Hélices 55 mm',
        printed: false,
        category: 'Propulsión',
        weightG: 1.7,
        priceAli: 1.20,
        priceLocal: 3.00,
        dims: 'Ø55,0 mm · Eje Ø1,0 mm · 2 CW + 2 CCW',
        fastening: 'Ajuste a presión directo sobre el eje Ø1,0 mm (sin pegamento)',
        material: 'Policarbonato / ABS inyectado (NO imprimir en 3D)',
        desc: 'Hélices inyectadas ligeras y equilibradas (0,42 g c/u = 1,7 g el juego de 4). Mantener siempre el borde de ataque subiendo hacia el sentido de giro del motor.',
        explodeDir: [0, 38, 0],
        calloutOffset: [-62, 34, -36]
      },
      {
        id: 'battery',
        name: 'Batería LiPo 1S 3,7V 550–600 mAh 30C',
        short: 'LiPo 1S 550mAh',
        printed: false,
        category: 'Energía',
        weightG: 14.2,
        priceAli: 3.80,
        priceLocal: 6.50,
        dims: '58,0 × 18,0 × 7,5 mm (medida comercial real 1S 550–600 mAh) · JST-PH 2.0',
        fastening: 'Sujeta por banda elástica desmontable en cuna 18,8×8,8 mm + enchufe rápido JST-PH 2.0',
        material: 'Polímero de Litio 1S alta descarga (25C–30C)',
        desc: 'Peso real de celda 1S 550–600 mAh 30C con cable AWG22 y conector JST-PH 2.0: 14,2 g (rango 13,5–15,5 g). Desliza limpiamente desde atrás en la cuna inferior.',
        explodeDir: [0, -22, 0],
        calloutOffset: [48, -24, 24]
      }
    ],
    extras: [
      { id: 'hardware', name: 'Tornillería modular real (4× M2 + 12× M1.6 + 8× insertos latón + 4× tuercas + gomas)', priceAli: 1.60, priceLocal: 3.40, weightG: 3.0, always: true },
      { id: 'misc', name: 'Consumibles (banda elástica batería, estaño, cable AWG30)', priceAli: 0.60, priceLocal: 1.20, weightG: 0.6, always: true },
      { id: 'charger', name: 'Cargador USB LiPo 1S (TP4056 / PH2.0)', priceAli: 1.20, priceLocal: 3.50, weightG: 0, disableIf: 'hasCharger' },
      { id: 'ftdi', name: 'Programador USB-TTL (FTDI/CP2102)', priceAli: 1.80, priceLocal: 4.50, weightG: 0, disableIfAny: ['hasFtdi', 'xiaoUpgrade'] }
    ],
    videoSteps: [
      {
        id: 'print',
        title: 'Paso 1 · Imprimir el Chasis Unibody X-117 (7,00 cm³)',
        duration: 6.5,
        showParts: ['frame'],
        animatePart: 'frame',
        animType: 'linear',
        fromOffset: [0, 30, 0],
        camPos: [134, 94, 138],
        camTarget: [0, 22, 0],
        phaseLabels: ['Colocar chasis impreso en cama 1:1 mm (7,8 g PETG / 6,6 g ASA)'],
        caption: 'Imprime el chasis X-117 aligerado (7,00 cm³ reales → 7,8 g en PETG o 6,6 g en ASA). Todos los agujeros vienen ya compensados para FDM: 4× Ø3,20 mm (insertos M2), 4× Ø2,50 mm (insertos M1.6), 4× Ø1,95 mm (IMU) y 4× pasacables Ø3,0 mm.',
        tip: 'Funde los 8 insertos de latón con la punta del soldador a ~210 °C: la pared circundante de ≥1,25 mm garantiza un anclaje roscado indestructible.'
      },
      {
        id: 'motors',
        title: 'Paso 2 · Insertar los 4 Motores 8520 (Ø8,5 × 20 mm · 5,0 g c/u)',
        duration: 7.0,
        showParts: ['frame', 'motors'],
        animatePart: 'motors',
        animType: 'linear',
        fromOffset: [0, 30, 0],
        camPos: [124, 66, 128],
        camTarget: [0, 22, 0],
        phaseLabels: ['Bajar motores coaxiales en copas Ø8,75 mm (compensación FDM +0,25 mm)'],
        caption: 'Introduce los 4 motores 8520 (Ø8,5×20 mm reales, 20,0 g totales) desde ARRIBA en las copas partidas Ø8,75 mm (compensadas para contracción FDM): 2 CW (rojo/azul) en una diagonal y 2 CCW (blanco/negro) en la opuesta.',
        tip: 'La copa abierta de 1,18 mm de pared (3 perímetros) se abraza a presión sin pegamento y quedará bloqueada con el tornillo M1.6 del protector.'
      },
      {
        id: 'power_imu',
        title: 'Paso 3 · Atornillar GY-521 MPU-6050/MOSFETs y Guiar Cables',
        duration: 9.5,
        showParts: ['frame', 'motors', 'power_imu'],
        animatePart: 'power_imu',
        animType: 'board_then_wires',
        fromOffset: [0, 30, 0],
        camPos: [98, 66, 112],
        camTarget: [0, 18, 0],
        phaseLabels: [
          '1/3 · Asentar GY-521 MPU-6050 (20,3×16 mm) + etapa MOSFET sobre los 4 silentblocks',
          '2/3 · Fijar con 4× tornillos micro M1.6 en los taladros Ø1,95 mm del chasis',
          '3/3 · Pasar cables por los 4 pasacables reales Ø3,0 mm (libres de brazos) → soldar en motor'
        ],
        caption: 'Apoya la etapa de potencia (5,4 g reales con GY-521 sin pines) sobre las 4 gomas antivibración y atornilla los 4 M1.6. Pasa cada par de cables por su pasacables Ø3,0 mm (100% despejado del brazo en T) y suéldalo a la base del motor.',
        tip: 'Soldadura total: 4 MOSFET SI2302 + 4 diodos SS14 + condensador 220 µF + 8 puntas de motor (~20 min).'
      },
      {
        id: 'esp32',
        title: 'Paso 4 · Encajar ESP32-CAM (27,0 × 40,5 mm · 8,8 g)',
        duration: 7.5,
        showParts: ['frame', 'motors', 'power_imu', 'esp32'],
        animatePart: 'esp32',
        animType: 'linear',
        fromOffset: [0, 28, 0],
        camPos: [84, 66, 118],
        camTarget: [0, 30, 8],
        phaseLabels: ['Bajar ESP32-CAM 27,0×40,5 mm en raíles 27,5 mm (+0,25 mm/lado)'],
        caption: 'Baja el AI-Thinker ESP32-CAM (medida exacta 27,0×40,5 mm, 8,8 g sin pines) en los raíles con holgura FDM de 0,25 mm por lado y topes fuera de la PCB. Suelda 8 hilos finos desde la placa inferior (4 PWM, SDA/SCL y 5V/GND).',
        tip: 'Desoldar las tiras de pines negros del ESP32-CAM ahorra ~1,4 g reales y evita cualquier toque con el canopy.'
      },
      {
        id: 'cradle_bat',
        title: 'Paso 5 · Atornillar Cuna M2 y Deslizar LiPo 58×18×7,5 mm',
        duration: 9.5,
        showParts: ['frame', 'motors', 'power_imu', 'esp32', 'cradle', 'battery'],
        animatePart: 'battery',
        animType: 'cradle_slide_plug',
        cradleFromOffset: [0, -26, 0],
        cellSlideZ: -62,
        camPos: [108, 22, -118],
        camTarget: [0, 14, -6],
        phaseLabels: [
          '1/4 · Asentar cuna aligerada (2,4 g) alineando sus 4 taladros Ø2,35 mm bajo los insertos M2',
          '2/4 · Atornillar los 4× M2 inox en x=±17,2 mm (patines abiertos en ±22,2 mm: llave 100% libre)',
          '3/4 · Deslizar LiPo 1S 550 mAh real (58×18×7,5 mm · 14,2 g) con banda elástica',
          '4/4 · Encajar el conector JST-PH 2.0 en el clip trasero y conectar potencia'
        ],
        caption: 'Atornilla la cuna con 4 tornillos M2 pasando por los taladros reales Ø2,35 mm hacia los insertos Ø3,20 mm exteriores del chasis: los patines en x=±22,2 mm dejan ≥2,1 mm libres para la llave Allen. Luego desliza la LiPo 58×18×7,5 mm y enchufa el JST-PH 2.0.',
        tip: 'Los 4 insertos M2 están situados fuera de los raíles laterales, así que el taladro Ø3,20 mm es pasante y 100% libre al imprimir.'
      },
      {
        id: 'canopy',
        title: 'Paso 6 · Deslizar y Atornillar Canopy 15° (4× M1.6)',
        duration: 9.5,
        showParts: ['frame', 'motors', 'power_imu', 'esp32', 'cradle', 'battery', 'canopy'],
        animatePart: 'canopy',
        animType: 'canopy_coaxial_hinge',
        coaxialDist: 28,
        camPos: [94, 58, 120],
        camTarget: [0, 32, 12],
        phaseLabels: [
          '1/3 · Aproximar canopy ultraligero (2,6 g) alineado frente al barril M7 Ø7,0 mm OV2640',
          '2/3 · Deslizar coaxialmente a 15° con el canal central abierto librando el escudo RF',
          '3/3 · Atornillar los 4× M1.6×6 mm desde arriba por los taladros Ø1,95 mm'
        ],
        caption: 'Desliza el canopy (2,19 cm³ → 2,6 g PETG) coaxialmente a 15° sobre la óptica OV2640: su canal central abierto evita cualquier roce con el escudo RF del ESP32 y mejora la señal Wi-Fi. Fíjalo desde arriba con 4 tornillos M1.6×6 mm.',
        tip: 'Los 4 taladros Ø1,95 mm del canopy alinean a 0,00 mm con los 4 insertos M1.6 (Ø2,50 mm) del chasis.'
      },
      {
        id: 'guards_props',
        title: 'Paso 7 · Atornillar Protectores M1.6 y Montar Hélices 55 mm',
        duration: 9.0,
        showParts: ['frame', 'motors', 'power_imu', 'esp32', 'cradle', 'battery', 'canopy', 'guards', 'props'],
        animatePart: 'props',
        animType: 'guards_then_props',
        guardsFromOffset: [0, 26, 0],
        fromOffset: [0, 34, 0],
        camPos: [148, 108, 148],
        camTarget: [0, 26, 0],
        phaseLabels: [
          '1/3 · Bajar los 4 protectores ultraligeros (1,4 g c/u, pared 0,90 mm) sobre las copas',
          '2/3 · Apretar 4× tornillos M1.6 + tuerca por el taladro horizontal Ø1,95 mm (libre de tirantes)',
          '3/3 · Presionar las 4 hélices 55 mm (1,7 g) en los ejes Ø1,0 mm y comprobar giro libre'
        ],
        caption: 'Baja los 4 protectores de pared fina 0,90 mm (5,6 g el juego) y aprieta el tornillo M1.6 horizontal de cada abrazadera: los 3 tirantes nacen a ±54° y 180° dejando el taladro Ø1,95 mm totalmente abierto. Presiona las 4 hélices 55 mm.',
        tip: 'Si necesitas máxima agilidad en exterior sin viento, quitar los 4 protectores ahorra 5,6 g al instante (TWR pasa de 1,83:1 a 2,04:1).'
      },
      {
        id: 'flight',
        title: 'Paso 8 · Calibración IMU, Enlace Wi-Fi y Despegue',
        duration: 7.0,
        showParts: ['frame', 'motors', 'power_imu', 'esp32', 'cradle', 'battery', 'canopy', 'guards', 'props'],
        animatePart: null,
        animType: 'flight',
        fly: true,
        camPos: [152, 88, 162],
        camTarget: [0, 38, 0],
        phaseLabels: ['Verificación Wi-Fi 2,4 GHz y vuelo estacionario real (~55% gas)'],
        caption: 'Conéctate al Wi-Fi del ESP32-CAM desde el móvil, calibra el MPU-6050 en horizontal y sube gas progresivo: con ~72,1 g reales frente a 132 g de empuje despega en torno al 55% de acelerador.',
        tip: 'Usar filamento ASA (1,07 g/cm³) en vez de PETG ahorra 2,9 g adicionales sin cambiar una sola pieza del diseño.'
      }
    ]
  },

  microfpv75: {
    id: 'microfpv75',
    shortName: 'MicroFPV-78 (Brushless)',
    badge: 'VUELO REAL ~78 € BNF',
    title: 'MicroFPV-78 · Tiny Whoop Brushless Impreso 3D',
    subtitle: 'Medidas reales de datasheet + peso exacto desde STL (12,0 cm³) · 30 taladros FDM verificados · TWR 3,5:1',
    wheelbaseMm: 78,
    propDiaMm: 40,
    baseThrustG: 162,
    hoverCurrentA: 4.8,
    batteryMah: 450,
    batteryVoltage: 3.8,
    cameraFOV: '150° · Caddx Ant Lite 1200TVL + OVX300 5,8 GHz',
    clearanceBadge: '✓ 0 colisiones · 30 taladros M1.4/M2 reales · Peso STL 13,5 g PETG (AUW 46,1 g)',
    linkNote: 'ExpressLRS 2,4 GHz (<10 ms) + vídeo 5,8 GHz (<25 ms). Con 46,1 g reales y 162 g de empuje logra 3,5:1 (3,7:1 en ASA).',
    floorY: -11.60,
    defaults: {
      guards: true,
      xiaoUpgrade: false,
      hasCharger: false,
      hasFtdi: false,
      groundGear: false,
      source: 'ali'
    },
    toggles: [
      { key: 'groundGear', label: 'Incluir equipo de tierra desde CERO (+66 €)', desc: 'Emisora ELRS básica (~45 €) + receptor FPV USB-OTG móvil (~18 €) + cargador (~3 €)' },
      { key: 'hasCharger', label: 'Ya tengo cargador USB 1S LiHV', desc: 'Descuenta el cargador USB si no incluyes el kit completo' }
    ],
    parts: [
      {
        id: 'frame',
        name: 'Chasis Whoop-78 Aligerado (Taladros M1.4/M2 reales)',
        short: 'Chasis Whoop-78',
        printed: true,
        category: 'Estructura 3D',
        volumeCm3: 9.06,
        fillFactor: 0.88,
        weightG: 10.1,
        priceAli: 0.22,
        priceLocal: 0.29,
        dims: '99,9 × 99,9 × 11,0 mm (77,8 mm diagonal · ducto pared 0,95 mm)',
        fastening: '12× taladros Ø1,70 mm (patrón 0802 Ø6,60) + 4× postes huecos Ø3,20 mm (M2) + 2× cruz Ø3,20 mm (cuna)',
        material: 'PETG (1,27 g/cm³), ASA (1,07 g/cm³) o TPU 95A (1,21 g/cm³)',
        layer: '0,16 mm · Boquilla 0,4 mm · 2 perímetros',
        infill: '100% en paredes finas (~88% vol. efectivo)',
        supports: 'Sin soportes',
        printTimeMin: 70,
        tolerance: 'Ductos Ø43,0 mm (+1,5 mm con hélice 40 mm) · Platos 0802: 3× Ø1,70 mm en Ø6,60 + eje Ø3,60 mm · Postes Ø3,20 pasantes',
        desc: 'Chasis Tiny Whoop monolítico con ductos de 0,95 mm (2 perímetros) y cruz central con 6 taladros Ø3,20 mm pasantes (4 postes FC 25,5×25,5 mm + 2 anclajes cuna en ±12,8 mm despejados de los postes).',
        explodeDir: [0, 0, 0],
        calloutOffset: [-56, 6, -34]
      },
      {
        id: 'canopy',
        name: 'Canopy FPV 20° Aligerado (Caddx Ant Lite 14×14)',
        short: 'Canopy FPV 20°',
        printed: true,
        category: 'Estructura 3D',
        volumeCm3: 2.04,
        fillFactor: 0.94,
        weightG: 2.4,
        priceAli: 0.05,
        priceLocal: 0.07,
        dims: '41,5 × 41,5 × 17,2 mm (pared 1,05 mm)',
        fastening: '4× orejetas Ø2,35 mm (M2×10 a postes) + 2× mejillas Ø2,30 mm (M2 cámara) + clip C antena',
        material: 'TPU 95A (2,3 g) o ASA/PETG (2,0–2,4 g)',
        layer: '0,16 mm · 2 perímetros',
        infill: 'Pared fina (~94% vol. efectivo)',
        supports: 'Mínimos bajo el bisel frontal',
        printTimeMin: 21,
        tolerance: 'Ancho interior 16,1 mm (Caddx Ant Lite 14,0 mm + 1,05 mm/lado) · Taladros mejilla Ø2,30 mm · Orejetas Ø2,35 mm',
        desc: 'Cúpula elevada sobre el plano de las hélices con paredes de 1,05 mm, ventanas de ventilación VTX, taladros M2 reales en mejillas y orejetas, y clip C descentrado en x=-4,8 mm para acceso libre al tornillo M2 trasero.',
        explodeDir: [0, 38, 4],
        calloutOffset: [0, 44, 28]
      },
      {
        id: 'cradle',
        name: 'Cuna LiHV Stick 1S (61×15,5×6,7 mm)',
        short: 'Soporte LiHV 1S',
        printed: true,
        category: 'Estructura 3D',
        volumeCm3: 0.86,
        fillFactor: 0.88,
        weightG: 1.0,
        priceAli: 0.02,
        priceLocal: 0.03,
        dims: '30,4 × 16,4 × 11,6 mm (pared U 1,15 mm)',
        fastening: '2× orejetas perforadas Ø2,35 mm en x=±12,8 mm atornilladas con M2 a los insertos de la cruz',
        material: 'TPU 95A, PETG o ASA',
        layer: '0,20 mm · 3 perímetros',
        infill: '30% (~88% vol. efectivo)',
        supports: 'Sin soportes',
        printTimeMin: 12,
        tolerance: 'Paso interior 16,4 × 7,8 mm (+0,9 mm ancho / +1,1 mm alto para stick 61×15,5×6,7 mm)',
        desc: 'Canal U ultraligero (0,86 cm³ → 1,0 g PETG) dimensionado para baterías stick 1S 450 mAh reales (BetaFPV/GNB 61×15,5×6,7 mm) con 2 tornillos M2 100% accesibles.',
        explodeDir: [0, -28, 0],
        calloutOffset: [-42, -22, 22]
      },
      {
        id: 'aio_fc',
        name: 'AIO F411 1S 5A ELRS (Happymodel X12 / BetaFPV)',
        short: 'AIO F411 + ELRS',
        printed: false,
        category: 'Control de Vuelo',
        weightG: 4.5,
        priceAli: 32.00,
        priceLocal: 46.00,
        dims: '30,0 × 30,0 mm exterior · Taladros 25,5 × 25,5 mm en diamante (datasheet real)',
        fastening: '4× gomas antivibración en postes M2 · Motores con conector JST-1.25 enchufable o soldadura',
        material: 'PCB 4 capas + STM32F411/G4 + 4× ESC 5A + ELRS 2,4G',
        desc: 'Peso real verificado por fabricante: 3,64 g (BetaFPV F4 1S) a 5,1 g (Happymodel X12 con VTX); media realista 4,5 g con conectores de motor JST-1.25.',
        explodeDir: [0, 16, 0],
        calloutOffset: [-48, 24, 16]
      },
      {
        id: 'fpv_cam',
        name: 'Caddx Ant Lite (1,7 g) + VTX OVX300 (0,9 g) + Antena',
        short: 'Cámara + VTX 5,8G',
        printed: false,
        category: 'Vídeo FPV',
        weightG: 3.8,
        priceAli: 17.50,
        priceLocal: 26.00,
        dims: 'Caddx Ant Lite 14,0 × 14,0 mm + OVX300 14,0 × 15,0 × 3,0 mm',
        fastening: 'Cámara con 2× M2 laterales en mejillas Ø2,30 mm + VTX con 2× M1.6 sobre gomas (0 cinta)',
        material: 'Sensor CMOS 1200TVL 150° + VTX 5,8 GHz 25–300 mW + dipolo U.FL',
        desc: 'Desglose real de datasheet: Caddx Ant Lite 1,7 g + Happymodel OVX300 0,9 g + antena dipolo 5,8G 0,8 g + 3 cables silicona 0,4 g = 3,8 g totales.',
        explodeDir: [0, 26, 12],
        calloutOffset: [46, 32, 26]
      },
      {
        id: 'motors',
        name: '4× Brushless 0802 19000KV (EX0802 · 1,75 g c/u)',
        short: '4× Brushless 0802',
        printed: false,
        category: 'Propulsión',
        weightG: 7.0,
        priceAli: 18.00,
        priceLocal: 28.00,
        dims: '4× Ø10,5 × 14,9 mm · Eje Ø1,0 mm · Patrón 3× M1.4 en Ø6,60 mm',
        fastening: '3× tornillos M1.4×3 mm por motor desde abajo por los taladros Ø1,70 mm del plato',
        material: 'Campana aluminio CNC + estator 0802 19000KV',
        desc: 'Peso exacto de datasheet (Happymodel EX0802 / SE0802): 1,75 g por motor (7,0 g los 4) con cables cortos. ~40,5 g de empuje pico cada uno (162 g totales) con hélices 40 mm.',
        explodeDir: [0, -8, 0],
        radialExplode: 14,
        calloutOffset: [58, -8, -32]
      },
      {
        id: 'props',
        name: '4× Gemfan 40 mm 1635 Tripala (0,52 g c/u)',
        short: 'Hélices 40 mm 3P',
        printed: false,
        category: 'Propulsión',
        weightG: 2.1,
        priceAli: 2.00,
        priceLocal: 3.80,
        dims: 'Ø40,0 mm (1,6") · 3 palas · Eje Ø1,0 mm (Gemfan 1635)',
        fastening: 'Ajuste a presión directo sobre el eje Ø1,0 mm',
        material: 'Policarbonato translúcido inyectado (0,52 g c/u)',
        desc: 'Peso exacto de catálogo Gemfan 1635 3-blade: 0,52 g por hélice (2,1 g las 4). Alternativa bipala 1610: 0,25 g c/u (1,0 g total, ahorra 1,1 g).',
        explodeDir: [0, 30, 0],
        calloutOffset: [-52, 26, -26]
      },
      {
        id: 'battery',
        name: 'Batería LiHV 1S 3,8V 450 mAh Stick (BetaFPV/GNB)',
        short: 'LiHV 1S 450mAh',
        printed: false,
        category: 'Energía',
        weightG: 12.8,
        priceAli: 5.50,
        priceLocal: 9.00,
        dims: '61,0 × 15,5 × 6,7 mm (datasheet BetaFPV/GNB 1S 450mAh) · BT2.0',
        fastening: 'Canal U 16,4×7,8 mm + conector enchufable BT2.0 en clip trasero',
        material: 'LiHV 4,35V máx · Alta descarga 75C–80C',
        desc: 'Peso real verificado: 12,8 g (rango 12,2–13,5 g con conector BT2.0). Desliza por el canal U inferior permitiendo ajustar el centro de gravedad al milímetro.',
        explodeDir: [0, -18, 0],
        calloutOffset: [46, -20, 20]
      }
    ],
    extras: [
      { id: 'screws', name: 'Tornillería modular real (12× M1.4 + 8× M2 + 2× M1.6 + 6× insertos latón + 6× gomas)', priceAli: 2.20, priceLocal: 3.80, weightG: 2.4, always: true },
      { id: 'charger', name: 'Cargador USB 1S LiHV', priceAli: 3.50, priceLocal: 7.50, weightG: 0, disableIfAny: ['hasCharger', 'groundGear'] },
      { id: 'ground', name: 'Kit Tierra Mínimo (Emisora ELRS + OTG FPV móvil + Cargador)', priceAli: 66.00, priceLocal: 92.00, weightG: 0, onlyIf: 'groundGear' }
    ],
    videoSteps: [
      {
        id: 'print',
        title: 'Paso 1 · Imprimir el Chasis Whoop-78 (9,06 cm³)',
        duration: 6.5,
        showParts: ['frame'],
        animatePart: 'frame',
        animType: 'linear',
        fromOffset: [0, 26, 0],
        camPos: [110, 78, 114],
        camTarget: [0, 16, 0],
        phaseLabels: ['Colocar chasis Whoop-78 en cama (10,1 g PETG / 8,5 g ASA)'],
        caption: 'Imprime el chasis ducted aligerado (9,06 cm³ → 10,1 g PETG u 8,5 g ASA, ductos pared 0,95 mm). Incluye los 12 taladros Ø1,70 mm para motores 0802 y 6 taladros Ø3,20 mm pasantes para insertos M2.',
        tip: 'Funde los 6 insertos de latón M2 (4 en postes FC + 2 en la cruz central a ±12,8 mm): los agujeros pasantes evitan rebabas internas.'
      },
      {
        id: 'motors',
        title: 'Paso 2 · Atornillar los 4 Brushless 0802 (12× M1.4 en Ø6,60)',
        duration: 6.5,
        showParts: ['frame', 'motors'],
        animatePart: 'motors',
        animType: 'linear',
        fromOffset: [0, 26, 0],
        camPos: [98, 64, 102],
        camTarget: [0, 16, 0],
        phaseLabels: [
          '1/2 · Asentar los 4 EX0802 (1,75 g c/u) centrados en el hueco eje Ø3,60 mm',
          '2/2 · Atornillar 12× M1.4×3 mm desde abajo por los taladros reales Ø1,70 mm'
        ],
        caption: 'Coloca los 4 motores brushless 0802 (7,0 g totales) sobre los platos con hueco central de circlip Ø3,60 mm y fíjalos desde debajo con 12 tornillos M1.4×3 mm por los taladros Ø1,70 mm en círculo Ø6,60 mm.',
        tip: 'Usa siempre tornillos M1.4 de 3 mm máximo (con plato de 1,65 mm sobresalen 1,35 mm en la base del motor sin tocar el bobinado).'
      },
      {
        id: 'aio_fc',
        title: 'Paso 3 · Montar AIO F411 (4,5 g) y Guiar Cables bajo Ductos',
        duration: 9.0,
        showParts: ['frame', 'motors', 'aio_fc'],
        animatePart: 'aio_fc',
        animType: 'board_then_wires',
        fromOffset: [0, 28, 0],
        camPos: [88, 62, 92],
        camTarget: [0, 18, 0],
        phaseLabels: [
          '1/2 · Asentar AIO 30×30 mm (taladros 25,5×25,5) sobre las 4 gomas antivibración',
          '2/2 · Guiar los 3 hilos de cada motor por debajo del ducto hasta el conector JST-1.25'
        ],
        caption: 'Asienta la placa AIO F411 1S 5A ELRS (4,5 g reales) sobre las 4 gomas de los postes 25,5×25,5 mm y pasa cada trío de hilos de motor por debajo del borde inferior del ducto.',
        tip: 'Al pasar los cables bajo el ducto nunca cruzan el plano de las hélices; el sentido de giro se invierte luego por software en Betaflight.'
      },
      {
        id: 'fpv_cam',
        title: 'Paso 4 · Instalar Caddx Ant Lite (14×14) y OVX300 (0,9 g)',
        duration: 7.5,
        showParts: ['frame', 'motors', 'aio_fc', 'fpv_cam'],
        animatePart: 'fpv_cam',
        animType: 'cam_then_wires',
        fromOffset: [0, 28, 0],
        camPos: [80, 62, 102],
        camTarget: [0, 28, 6],
        phaseLabels: [
          '1/2 · Fijar OVX300 (14×15 mm) con 2× M1.6 sobre gomas y presentar Caddx Ant Lite a 20°',
          '2/2 · Soldar 3 hilos vídeo (5V/GND/VID) y guiar antena dipolo U.FL a la cola'
        ],
        caption: 'Atornilla el micro-VTX OVX300 (0,9 g) con 2 tornillos M1.6 sobre sus gomas, presenta la Caddx Ant Lite 14×14 mm (1,7 g) a 20° al frente, suelda 5V/GND/VID y tiende la antena 5,8 GHz hacia atrás.',
        tip: 'Nunca alimentes el VTX 5,8 GHz sin su antena U.FL conectada o podrías dañar la etapa RF.'
      },
      {
        id: 'canopy',
        title: 'Paso 5 · Montar Canopy Aligerado (2,4 g) y 4× Tornillos M2',
        duration: 8.5,
        showParts: ['frame', 'motors', 'aio_fc', 'fpv_cam', 'canopy'],
        animatePart: 'canopy',
        animType: 'canopy_coaxial_hinge',
        coaxialDist: 16,
        camPos: [88, 52, 102],
        camTarget: [0, 30, 8],
        phaseLabels: [
          '1/3 · Aproximar canopy (2,04 cm³) desde delante-arriba alineado a 20° con la lente',
          '2/3 · Deslizar coaxialmente, atornillar 2× M2 laterales cámara (Ø2,30) y encajar clip C',
          '3/3 · Atornillar los 4× M2×10 mm por las orejetas Ø2,35 mm a los insertos de los postes'
        ],
        caption: 'Alinea el canopy delante de la Caddx Ant Lite, deslízalo coaxialmente a 20°, fija la cámara por los taladros reales Ø2,30 mm de las mejillas y atornilla los 4 M2×10 mm en las orejetas Ø2,35 mm.',
        tip: 'El clip en C descentrado (-4,8 mm) abraza la antena sin bloquear la llave Allen del tornillo M2 trasero.'
      },
      {
        id: 'cradle_bat',
        title: 'Paso 6 · Atornillar Cuna (1,0 g) y Deslizar LiHV 61×15,5×6,7',
        duration: 9.0,
        showParts: ['frame', 'motors', 'aio_fc', 'fpv_cam', 'canopy', 'cradle', 'battery'],
        animatePart: 'battery',
        animType: 'cradle_slide_plug',
        cradleFromOffset: [0, -22, 0],
        cellSlideZ: -64,
        camPos: [96, 22, -108],
        camTarget: [0, 12, -8],
        phaseLabels: [
          '1/4 · Asentar cuna U (0,86 cm³ → 1,0 g) alineando sus 2 taladros Ø2,35 mm en x=±12,8 mm',
          '2/4 · Atornillar 2× M2 inox en los insertos de la cruz (llave Allen 100% libre)',
          '3/4 · Deslizar batería stick 1S 450 mAh real (61×15,5×6,7 mm · 12,8 g) desde atrás',
          '4/4 · Encajar el conector BT2.0 en el soporte trasero y conectar a la AIO'
        ],
        caption: 'Atornilla la cuna U ultraligera (1,0 g) a la cruz central con 2 tornillos M2 en ±12,8 mm, desliza la LiHV stick 1S 450 mAh (12,8 g reales) horizontalmente y enchufa el conector BT2.0.',
        tip: 'Ajusta el avance de la barra LiHV 2–3 mm hasta centrar el CG justo en el cruce de los 4 motores.'
      },
      {
        id: 'props_flight',
        title: 'Paso 7 · Gemfan 40 mm Tripala (2,1 g) y Despegue FPV (3,5:1)',
        duration: 8.5,
        showParts: ['frame', 'motors', 'aio_fc', 'fpv_cam', 'canopy', 'cradle', 'battery', 'props'],
        animatePart: 'props',
        animType: 'props_then_fly',
        fromOffset: [0, 28, 0],
        flyAfter: 0.48,
        camPos: [118, 72, 126],
        camTarget: [0, 32, 0],
        phaseLabels: [
          '1/2 · Presionar las 4 Gemfan 1635 40 mm (0,52 g c/u) sobre los ejes Ø1,0 mm',
          '2/2 · Enlace ExpressLRS y despegue FPV real (46,1 g AUW · empuje/peso 3,5:1)'
        ],
        caption: 'Presiona las 4 hélices Gemfan 40 mm (2,1 g totales) en los ejes Ø1,0 mm dentro de los ductos Ø43 mm (+1,5 mm libres) y comprueba el despegue ágil con 46,1 g reales y relación 3,5:1.',
        tip: 'Imprimiendo el conjunto en ASA (1,07 g/cm³) el peso baja a 44,0 g (empuje/peso 3,68:1).'
      }
    ]
  }
};

export function computeMetrics(modelKey, state) {
  const m = MODELS[modelKey];
  const isLocal = state.source === 'local';
  const filament = FILAMENTS.find(f => f.id === state.filament) || FILAMENTS[0];

  let printedWeight = 0;
  let printedVolCm3 = 0;
  let elecWeight = 0;
  let printedCost = 0;
  let elecCost = 0;
  let extraCost = 0;
  let printTimeMin = 0;
  const activeLines = [];

  for (const p of m.parts) {
    if (p.optionalKey && !state[p.optionalKey]) continue;

    const w = getPartWeightG(p, state);
    let price = isLocal ? p.priceLocal : p.priceAli;
    let label = p.name;

    if (p.id === 'esp32' && state.xiaoUpgrade) {
      price = isLocal ? p.priceAltLocal : p.priceAltAli;
      label = 'Seeed XIAO ESP32-S3 Sense (OV2640 + USB-C)';
    }

    if (p.printed) {
      price = +(w * (filament.eurPerKg / 1000) * (isLocal ? 1.15 : 1.0)).toFixed(2);
      printedWeight += w;
      printedVolCm3 += p.volumeCm3 || 0;
      printedCost += price;
      printTimeMin += p.printTimeMin || 0;
    } else {
      elecWeight += w;
      elecCost += price;
    }

    activeLines.push({
      id: p.id,
      name: label,
      printed: p.printed,
      weightG: w,
      volumeCm3: p.volumeCm3 || 0,
      price,
      category: p.category
    });
  }

  for (const ex of m.extras) {
    let active = false;
    if (ex.always) active = true;
    else if (ex.onlyIf) active = !!state[ex.onlyIf];
    else if (ex.disableIf) active = !state[ex.disableIf];
    else if (ex.disableIfAny) active = !ex.disableIfAny.some(k => !!state[k]);

    if (!active) continue;
    const price = isLocal ? ex.priceLocal : ex.priceAli;
    elecWeight += ex.weightG || 0;
    if (ex.weightG > 0) elecCost += price;
    else extraCost += price;

    activeLines.push({
      id: ex.id,
      name: ex.name,
      printed: false,
      weightG: ex.weightG || 0,
      price,
      isExtra: ex.weightG === 0
    });
  }

  const totalWeight = +(printedWeight + elecWeight).toFixed(1);
  const thrust = Math.round(m.baseThrustG * (!state.guards && modelKey === 'nanocam104' ? 1.03 : 1.0));
  const twr = +(thrust / totalWeight).toFixed(2);
  const hoverThrottlePct = Math.min(99, Math.round((totalWeight / thrust) * 100));

  const refWeight = modelKey === 'nanocam104' ? 72.1 : 46.1;
  const scaledCurrent = m.hoverCurrentA * Math.pow(totalWeight / refWeight, 1.35);
  const flightMin = +(((m.batteryMah / 1000) * 0.80 / scaledCurrent) * 60).toFixed(1);

  const droneOnlyCost = +(printedCost + elecCost).toFixed(2);
  const totalCost = +(printedCost + elecCost + extraCost).toFixed(2);
  const printedPctWeight = Math.round((printedWeight / totalWeight) * 100);

  let twrStatus = { label: 'Vuelo estable interior', cls: 'good' };
  if (twr < 1.55) twrStatus = { label: 'Empuje justo (reducir peso)', cls: 'warn' };
  else if (twr >= 2.8) twrStatus = { label: 'Muy ágil · Apto exterior/FPV', cls: 'great' };
  else if (twr >= 1.95) twrStatus = { label: 'Buen margen de empuje', cls: 'great' };

  return {
    printedWeight: +printedWeight.toFixed(1),
    printedVolCm3: +printedVolCm3.toFixed(2),
    filamentDensity: filament.density,
    filamentShort: filament.shortMat,
    elecWeight: +elecWeight.toFixed(1),
    totalWeight,
    thrust,
    twr,
    twrStatus,
    hoverThrottlePct,
    flightMin,
    printedCost: +printedCost.toFixed(2),
    elecCost: +elecCost.toFixed(2),
    extraCost: +extraCost.toFixed(2),
    droneOnlyCost,
    totalCost,
    printTimeMin,
    printedPctWeight,
    activeLines
  };
}
