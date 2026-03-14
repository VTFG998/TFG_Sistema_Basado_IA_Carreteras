export const tramoColumns = [
  { id: 'pk_ini', label: 'Punto kilométrico inicial', minWidth: 10, maxWidth: 50, align: 'center' },
  { id: 'pk_fin', label: 'Punto kilométrico final', minWidth: 10, maxWidth: 50, align: 'center' },
  { id: 'Provincia', label: 'Provincia', minWidth: 20, align: 'center' },
  { id: 'Calzada', label: 'Calzada', minWidth: 20, maxWidth: 50, align: 'center' },
  { id: 'Carril', label: 'Carril', minWidth: 20, maxWidth: 50, align: 'center' },
  {
    id: 'calzada_ancho',
    label: 'Ancho de la Calzada',
    minWidth: 20,
    maxWidth: 50,
    align: 'center'
  },
  {
    id: 'arcen_dcho_ancho',
    label: 'Ancho del Arcén Derecho',
    minWidth: 20,
    maxWidth: 50,
    align: 'center'
  },
  {
    id: 'arcen_izqd_ancho',
    label: 'Ancho del Arcén Izquierdo',
    minWidth: 20,
    maxWidth: 50,
    align: 'center'
  },
  {
    id: 'naturaleza_tramo',
    label: 'Naturaleza del Tramo',
    minWidth: 20,
    maxWidth: 50,
    align: 'center'
  },
  {
    id: 'prof_nivel_freatico',
    label: 'Profundidad del nivel Freático',
    minWidth: 20,
    align: 'center'
  },
  { id: 'sec_transv_mas_repr', label: 'Sección Transversal', minWidth: 20, align: 'center' },
  { id: 'observaciones', label: 'Observaciones', minWidth: 20, align: 'center' },
  {
    id: 'fecha_exacta_ini',
    label: 'Fecha del análisis del estado inicial',
    minWidth: 80,
    align: 'center'
  },
  {
    id: 'clasificacion_firme_ini',
    label: 'Clasificación del firme inicial',
    minWidth: 20,
    align: 'center'
  },
  {
    id: 'seccion_normativa_ini',
    label: 'Sección normativa inicial',
    minWidth: 20,
    align: 'center'
  },
  {
    id: 'seccion_no_normalizada_ini',
    label: 'Sección no normalizada inicial',
    minWidth: 20,
    align: 'center'
  },
  {
    id: 'descripcion_ini',
    label: 'Descripción del paquete de firme inicial',
    minWidth: 20,
    align: 'center'
  },
  {
    id: 'fecha_exacta_act',
    label: 'Fecha del análisis del estado actual',
    minWidth: 80,
    align: 'center'
  },
  {
    id: 'desc_paquete_firme_act',
    label: 'Descripción del paquete de firme actual',
    minWidth: 20,
    align: 'center'
  },
  {
    id: 'observaciones_act',
    label: 'Observaciones del estado actual',
    minWidth: 20,
    align: 'center'
  },
  {
    id: 'last_fecha',
    label: 'Fecha de la última actuación',
    minWidth: 20,
    maxWidth: 80,
    align: 'center'
  },
  {
    id: 'last_descripcion_tratamiento',
    label: 'Descripción del tratamiento de la última actuación',
    minWidth: 20,
    align: 'center'
  },
  {
    id: 'last_descripcion_paquete_firme',
    label: 'Descripción del paquete de la última actuación',
    minWidth: 20,
    align: 'center'
  },
  {
    id: 'last_observaciones',
    label: 'Observaciones de la última actuación',
    minWidth: 20,
    align: 'center'
  },
  {
    id: 'pen_fecha',
    label: 'Fecha del análisis del estado de la penúltima actuación',
    minWidth: 20,
    maxWidth: 100,
    align: 'center'
  },
  {
    id: 'pen_descripcion_tratamiento',
    label: 'Descripción del tratamiento de la penúltima actuación',
    minWidth: 20,
    align: 'center'
  },
  {
    id: 'pen_descripcion_paquete_firme',
    label: 'Descripción del paquete de la penúltima actuación',
    minWidth: 20,
    align: 'center'
  },
  {
    id: 'pen_observaciones',
    label: 'Observaciones de la penúltima actuación',
    minWidth: 20,
    align: 'center'
  },
  {
    id: 'ant_fecha',
    label: 'Fecha de la antepenúltima actuación',
    minWidth: 20,
    maxWidth: 100,
    align: 'center'
  },
  {
    id: 'ant_descripcion_tratamiento',
    label: 'Descripción del tratamiento de la antepenúltima actuación',
    minWidth: 20,
    align: 'center'
  },
  {
    id: 'ant_descripcion_paquete_firme',
    label: 'Descripción del paquete de firme de la antepenúltima actuación',
    minWidth: 20,
    align: 'center'
  },
  {
    id: 'ant_observaciones',
    label: 'Observaciones de la antepenúltima actuación',
    minWidth: 20,
    align: 'center'
  },
  {
    id: 'categ_traf_18',
    label: 'Categoría del tráfico en 2018',
    minWidth: 20,
    align: 'center'
  },
  { id: 'categ_traf_19', label: 'Categoría del tráfico en 2019', minWidth: 20, align: 'center' }
];

export const auscultationsColumns = [
  {
    id: 'PkInicial',
    label: 'Punto kilométrico inicial',
    minWidth: 20,
    maxWidth: 80,
    align: 'center'
  },
  {
    id: 'PkInicialDist',
    label: 'Distancia desde el punto kilométrico inicial',
    minWidth: 20,
    maxWidth: 100,

    align: 'center'
  },
  { id: 'PkFinal', label: 'Punto kilométrico final', minWidth: 20, maxWidth: 80, align: 'center' },
  {
    id: 'PkFinalDist',
    label: 'Distancia desde el punto kilométrico final',
    minWidth: 20,
    maxWidth: 100,
    align: 'center'
  },
  { id: 'Provincia', label: 'Provincia', minWidth: 20, align: 'center' },
  { id: 'Calzada', label: 'Calzada', minWidth: 20, align: 'center' },
  { id: 'Carril', label: 'Carril', minWidth: 20, align: 'center' },
  { id: 'IriMax', label: 'IRI Máximo', minWidth: 20, align: 'center' },
  {
    id: 'FechaRegularidadSuperficial',
    label: 'Fecha del análisis del IRI',
    minWidth: 20,
    maxWidth: 70,
    align: 'center'
  },
  { id: 'Rodera', label: 'Rodera', minWidth: 20, align: 'center' },
  { id: 'Mpd', label: 'MPD', minWidth: 20, align: 'center' },
  { id: 'Crt', label: 'CRT', minWidth: 20, align: 'center' },
  { id: 'FechaCrt', label: 'Fecha del análisis del CTR', minWidth: 20, align: 'center' },
  { id: 'Deflexion', label: 'Deflexión', minWidth: 20, align: 'center' },
  {
    id: 'FechaDeflexiones',
    label: 'Fecha del análisis de la deflexión',
    minWidth: 20,
    align: 'center'
  },
  { id: 'DTemperatura', label: 'D temperatura', minWidth: 20, align: 'center' },
  { id: 'D2', label: 'D2', minWidth: 20, align: 'center' },
  { id: 'Fisuracion', label: 'Fisuración', minWidth: 20, align: 'center' },
  {
    id: 'FechaFisuracion',
    label: 'Fecha del análisis de la fisuración',
    minWidth: 20,
    align: 'center'
  },
  {
    id: 'RegularidadLongitudinal',
    label: 'Regularidad longitudinal',
    minWidth: 20,
    align: 'center'
  },
  {
    id: 'RegularidadTransversal',
    label: 'Regularidad transversal',
    minWidth: 20,
    align: 'center'
  },
  {
    id: 'ResistenciaDeslizamiento',
    label: 'Resistencia al deslizamiento',
    minWidth: 20,
    align: 'center'
  },
  { id: 'MacroTextura', label: 'Macro-textura', minWidth: 20, align: 'center' },
  { id: 'CapacidadPortante', label: 'Capacidad portante', minWidth: 20, align: 'center' },
  { id: 'IndiceFisuracion', label: 'Índice de fisuración', minWidth: 20, align: 'center' },
  { id: 'IndiceSeguridad', label: 'Índice de seguridad', minWidth: 20, align: 'center' },
  { id: 'IndiceConfort', label: 'Índice de comfort', minWidth: 20, align: 'center' },
  { id: 'IndiceEstructural', label: 'Índice estructural', minWidth: 20, align: 'center' },
  { id: 'IndiceGlobal', label: 'Índice global', minWidth: 20, align: 'center' }
];

export const initialColumns = [
  { id: 'via', label: 'Vía', minWidth: 100, align: 'center' },
  { id: 'provincia', label: 'Provincia', minWidth: 100, align: 'center' },
  { id: 'calzada', label: 'Calzada', minWidth: 100, align: 'center' },
  { id: 'carril', label: 'Carril', minWidth: 100, align: 'center' }
];

export const basic_info_filter = [
  { name: 'Ancho de la calzada', filter_name: 'calzada_ancho' },
  { name: 'Ancho del arcén derecho', filter_name: 'arcen_dcho_ancho' },
  { name: 'Ancho de arcén izquierdo', filter_name: 'arcen_izqd_ancho' },
  { name: 'Naturaleza del tramo', filter_name: 'naturaleza_tramo' },
  { name: 'Prof. nivel freático bajo firme estimado', filter_name: 'prof_nivel_freatico' },
  { name: 'Sección transversal más representativa', filter_name: 'sec_transv_mas_repr' },
  { name: 'Observaciones', filter_name: 'observaciones' },
  { name: 'Categoría del tráfico 2018', filter_name: 'categ_traf_18' },
  { name: 'Categoría del tráfico 2019', filter_name: 'categ_traf_19' }
];

export const initial_surface_filter = [
  { name: 'Fecha exacta', filter_name: 'fecha_exacta_ini' },
  { name: 'Clasificación del firme', filter_name: 'clasificacion_firme_ini' },
  { name: 'Sección según normativa', filter_name: 'seccion_normativa_ini' },
  { name: 'Sección no normalizada', filter_name: 'seccion_no_normalizada_ini' },
  { name: 'Descripción paquete de firme', filter_name: 'descripcion_ini' }
];

export const current_situation_filter = [
  { name: 'Fecha exacta', filter_name: 'fecha_exacta_act' },
  {
    name: 'Descripción del paquete de firme',
    filter_name: 'desc_paquete_firme_act'
  },
  { name: 'Observaciones', filter_name: 'observaciones_act' }
];

export const last_actuation_filter = [
  { name: 'Fecha exacta', filter_name: 'last_fecha' },
  { name: 'Descripcion del tratamiento', filter_name: 'last_descripcion_tratamiento' },
  { name: 'Descripción del paquete de firme', filter_name: 'last_descripcion_paquete_firme' }
];

export const penultimate_actuation_filter = [
  { name: 'Fecha exacta', filter_name: 'pen_fecha' },
  { name: 'Descripcion del tratamiento', filter_name: 'pen_descripcion_tratamiento' },
  { name: 'Descripción del paquete de firme', filter_name: 'pen_descripcion_paquete_firme' }
];

export const antepenultimate_actuation_filter = [
  {
    name: 'Fecha exacta',
    filter_name: 'ant_fecha'
  },
  {
    name: 'Descripcion del tratamiento',
    filter_name: 'ant_descripcion_tratamiento'
  },
  {
    name: 'Descripción del paquete de firme',
    filter_name: 'ant_descripcion_paquete_firme'
  }
];

export const auscultations_filter = [
  {
    name: 'Iri max',
    filter_name: 'IriMax'
  },
  {
    name: 'Fecha Iri',
    filter_name: 'FechaRegularidadSuperficial'
  },
  {
    name: 'Rodera',
    filter_name: 'Rodera'
  },
  {
    name: 'Mpd',
    filter_name: 'Mpd'
  },
  {
    name: 'Crt',
    filter_name: 'Crt'
  },
  {
    name: 'Fecha Crt',
    filter_name: 'FechaCrt'
  },
  {
    name: 'Deflexión',
    filter_name: 'Deflexion'
  },
  {
    name: 'Fecha deflexiones',
    filter_name: 'FechaDeflexiones'
  },
  {
    name: 'DTemperatura',
    filter_name: 'DTemperatura'
  },
  {
    name: 'D2',
    filter_name: 'D2'
  },
  {
    name: 'Fisuración',
    filter_name: 'Fisuracion'
  },
  {
    name: 'Fecha fisuración',
    filter_name: 'FechaFisuracion'
  },
  {
    name: 'Regularidad longitudinal',
    filter_name: 'RegularidadLongitudinal'
  },
  {
    name: 'Regularidad transversal',
    filter_name: 'RegularidadTransversal'
  },
  {
    name: 'Resistencia al deslizamiento',
    filter_name: 'ResistenciaDeslizamiento'
  },
  {
    name: 'Macro textura',
    filter_name: 'MacroTextura'
  },
  {
    name: 'Capacidad portante',
    filter_name: 'CapacidadPortante'
  },
  {
    name: 'Índice de fisuracion',
    filter_name: 'IndiceFisuracion'
  },
  {
    name: 'Índice de seguridad',
    filter_name: 'IndiceSeguridad'
  },
  {
    name: 'Índice de comfort',
    filter_name: 'IndiceConfort'
  },
  {
    name: 'Índice estructural',
    filter_name: 'IndiceEstructural'
  },
  {
    name: 'Índice global',
    filter_name: 'IndiceGlobal'
  }
];

export const graph1 = [
  {
    name: 'Rodera',
    id: 'Rodera'
  },
  {
    name: 'Mpd',
    id: 'Mpd'
  },
  {
    name: 'Crt',
    id: 'Crt'
  },
  {
    name: 'Deflexión',
    id: 'Deflexion'
  },
  {
    name: 'DTemperatura',
    id: 'DTemperatura'
  },
  {
    name: 'D2',
    id: 'D2'
  },
  {
    name: 'Fisuración',
    id: 'Fisuracion'
  },
  {
    name: 'Regularidad longitudinal',
    id: 'RegularidadLongitudinal'
  },
  {
    name: 'Regularidad transversal',
    id: 'RegularidadTransversal'
  },
  {
    name: 'Resistencia al deslizamiento',
    id: 'ResistenciaDeslizamiento'
  },
  {
    name: 'Macro textura',
    id: 'MacroTextura'
  },
  {
    name: 'Capacidad portante',
    id: 'CapacidadPortante'
  },
  {
    name: 'Índice de fisuracion',
    id: 'IndiceFisuracion'
  },
  {
    name: 'Índice de seguridad',
    id: 'IndiceSeguridad'
  },
  {
    name: 'Índice de comfort',
    id: 'IndiceConfort'
  },
  {
    name: 'Índice estructural',
    id: 'IndiceEstructural'
  },
  {
    name: 'Índice global',
    id: 'IndiceGlobal'
  }
];

export const graph2 = [
  {
    name: 'Iri max',
    filter_name: 'iri_max'
  },
  {
    name: 'Rodera',
    filter_name: 'rodera'
  },
  {
    name: 'Mpd',
    filter_name: 'mpd'
  },
  {
    name: 'Crt',
    filter_name: 'crt'
  },
  {
    name: 'Deflexión',
    filter_name: 'deflexion'
  },
  {
    name: 'DTemperatura',
    filter_name: 'd_temperatura'
  },
  {
    name: 'D2',
    filter_name: 'D2'
  },
  {
    name: 'Fisuración',
    filter_name: 'fisuracion'
  },
  {
    name: 'Regularidad longitudinal',
    filter_name: 'regularidad_logitudinal'
  },
  {
    name: 'Regularidad transversal',
    filter_name: 'regularidad_transversal'
  },
  {
    name: 'Resistencia al deslizamiento',
    filter_name: 'resistencia_deslizamiento'
  },
  {
    name: 'Macro textura',
    filter_name: 'macro_textura'
  },
  {
    name: 'Capacidad portante',
    filter_name: 'capacidad_portante'
  },
  {
    name: 'Índice de fisuracion',
    filter_name: 'indice_fisuracion'
  },
  {
    name: 'Índice de seguridad',
    filter_name: 'indice_seguridad'
  },
  {
    name: 'Índice de comfort',
    filter_name: 'indice_comfort'
  },
  {
    name: 'Índice estructural',
    filter_name: 'indice_estructural'
  },
  {
    name: 'Índice global',
    filter_name: 'indice_global'
  }
];

export const placeholder = [
  { id: 'placeholder', label: 'Aún no hay datos', minWidth: 100, align: 'center' }
];

export const largeCells = [
  'Sección normativa inicial',
  'Descripción del paquete de firme inicial',
  'Descripción del paquete de firme actual',
  'Descripción del paquete de la última actuación	',
  'Descripción del tratamiento de la última actuación',
  'Descripción del tratamiento de la penúltima actuación',
  'Descripción del tratamiento de la antepenúltima actuación',
  'Observaciones',
  'Observaciones del estado actual',
  'Observaciones'
];
