// ============================================================
//  CONFIGURACIÓN DE LA FIESTA — edita estos valores a tu gusto
//  La contraseña del panel en internet NO es la de aquí: se guarda
//  aparte en Cloudflare (ver README).
// ============================================================

export default {
  evento: {
    nombre: 'Fiesta de Fin de Año 2026',
    fecha: 'Nochevieja, jueves 31 de diciembre',
    hora: '1:30',
    horario: 'Entrada a partir de la 1:30 · cierre a las 6:00',
    // Apertura de puertas (para la cuenta atrás)
    apertura: '2027-01-01T01:30:00+01:00',
    lugar: 'Sala Dalí',
    direccion: 'Calle Cardenal Bueno Monreal, 56',
    descripcion: 'El año pasado salió de 10, así que repetimos. Barra libre de primeras marcas hasta las seis.',
    // Fecha límite para apuntarse (texto informativo, déjalo vacío si no hay)
    fechaLimite: '',
  },

  pago: {
    precio: 30, // € por persona
    // El Bizum se puede mandar a cualquiera de los organizadores
    organizadores: [
      { nombre: 'David',   bizum: '674 15 11 45' },
      { nombre: 'Antonio', bizum: '674 58 26 24' },
      { nombre: 'Pablo',   bizum: '644 02 17 99' },
      { nombre: 'Curro',   bizum: '673 92 08 38' },
    ],
    // Opcional: si alguien prefiere transferencia
    iban: '',
  },

  // Contraseña del panel de organizador y de la lista de la puerta
  adminPassword: 'cambiame',

  // Aforo máximo (0 = sin límite)
  aforo: 120,

  // Bebidas que puede elegir cada invitado.
  // Lista de la compra: los destilados se calculan a 1 botella por cada "personasPorBotella";
  // el resto, con "copasPorUnidad".
  bebidas: [
    { id: 'ron',      nombre: 'Ron',              unidad: 'botella 70cl', personasPorBotella: 4 },
    { id: 'ginebra',  nombre: 'Ginebra',          unidad: 'botella 70cl', personasPorBotella: 4 },
    { id: 'whisky',   nombre: 'Whisky',           unidad: 'botella 70cl', personasPorBotella: 4 },
    { id: 'vodka',    nombre: 'Vodka',            unidad: 'botella 70cl', personasPorBotella: 4 },
    { id: 'cerveza',  nombre: 'Cerveza',          unidad: 'lata/botellín', copasPorUnidad: 1, sinRefresco: true }, // se bebe sola: no se elige refresco
    { id: 'sinalcohol', nombre: 'Sin alcohol',    unidad: 'botella 2L',   copasPorUnidad: 8 },
  ],

  refrescos: [
    { id: 'cola',         nombre: 'Coca-Cola' },
    { id: 'colazero',     nombre: 'Coca-Cola Zero' },
    { id: 'tonica',       nombre: 'Tónica' },
    { id: 'fantanaranja', nombre: 'Fanta Naranja' },
    { id: 'fantalimon',   nombre: 'Fanta Limón' },
    { id: 'sprite',       nombre: 'Sprite' },
  ],

  // Consumo estimado que elige el invitado → nº de copas para calcular la compra
  consumo: [
    { id: 'poco',  nombre: 'Tranqui (1–2 copas)', copas: 2 },
    { id: 'medio', nombre: 'Normal (3–4 copas)',  copas: 4 },
    { id: 'mucho', nombre: 'A tope (5+ copas)',   copas: 6 },
  ],

  // Cada copa de destilado lleva ~1 refresco de 33cl (o 1/6 de botella de 2L)
  refrescoPorCopa: 1,

  // Presupuesto (pestaña "Presupuesto" del panel). Se calcula con los APUNTADOS, no solo con los pagados.
  // Precios sacados de "Análisis y Presupuesto Fiesta 120 Personas" (Confisur).
  presupuesto: {
    local: 1400,                       // alquiler fijo
    dj: { min: 200, max: 300 },        // lo que intentamos pagarle
    personasPorBotella: 4,             // botellas de alcohol: 1 cada 4 apuntados
    // Precio por botella según lo que elige cada invitado
    // (ron = media de Barceló 1L, Cacique 1L y Legendario de la lista del documento)
    precioBotella: { ron: 14.29, ginebra: 8.82, whisky: 12.00, vodka: 8.50 },
    // Para quien no ha elegido destilado aún (o cerveza / sin alcohol): media de la compra del documento
    // (40 botellas por 479,44 €)
    precioBotellaMedio: 11.99,
    // Refrescos (115,61 €) y vasos (22,89 €) del documento, repartidos entre 120 personas.
    // El hielo lo pone el local, así que no se cuenta.
    refrescosPorPersona: 0.96,
    vasosPorPersona: 0.19,
    // Parte de lo que entra que se aparta para decoración y entretenimiento (se puede cambiar en el panel)
    decoracionPct: 10,
    // Organizadores de la lista de Bizums que NO entran en el reparto del beneficio
    // (Enrique ya no está en la lista: no viene ni aporta)
    fueraDelReparto: [],
  },
};
