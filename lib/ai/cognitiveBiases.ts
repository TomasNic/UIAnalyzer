export interface CognitiveBias {
  id: string;
  name: string;
  description: string;
  uiImplications: string[];
}

export const cognitiveBiases: CognitiveBias[] = [
  {
    id: 'aesthetic-usability-effect',
    name: 'Efecto estético-usabilidad',
    description: 'Los usuarios perciben interfaces atractivas como más fáciles de usar, incluso si no lo son objetivamente.',
    uiImplications: [
      'Diseño visual atractivo mejora percepción de usabilidad',
      'Interfaces bonitas generan más confianza',
      'Primera impresión visual es crucial',
      'Estética puede compensar problemas menores de usabilidad',
    ],
  },
  {
    id: 'hicks-law',
    name: 'Ley de Hick (Sobrecarga de opciones)',
    description: 'El tiempo que toma tomar una decisión aumenta con el número de opciones disponibles.',
    uiImplications: [
      'Menos opciones = decisiones más rápidas',
      'Agrupar opciones relacionadas',
      'Jerarquizar opciones por importancia',
      'Evitar menús con demasiadas opciones',
    ],
  },
  {
    id: 'confirmation-bias',
    name: 'Sesgo de confirmación',
    description: 'Los usuarios buscan información que confirme sus creencias existentes e ignoran información contradictoria.',
    uiImplications: [
      'Mostrar información balanceada',
      'Evitar preseleccionar opciones que refuercen sesgos',
      'Permitir fácil cambio de decisiones',
      'Presentar alternativas claramente',
    ],
  },
  {
    id: 'serial-position-effect',
    name: 'Efecto de posición serial',
    description: 'Los usuarios recuerdan mejor los elementos al principio (efecto primacía) y al final (efecto recencia) de una lista.',
    uiImplications: [
      'Colocar elementos importantes al inicio o final',
      'Elementos menos importantes en el medio',
      'Aplicar en menús y listas de opciones',
      'Considerar en orden de formularios',
    ],
  },
  {
    id: 'default-bias',
    name: 'Sesgo por defecto',
    description: 'Los usuarios tienden a mantener las opciones predeterminadas sin cuestionarlas.',
    uiImplications: [
      'Valores por defecto deben ser seguros y beneficiosos',
      'Evitar defaults que beneficien solo al negocio',
      'Hacer defaults explícitos y fáciles de cambiar',
      'Usar defaults inteligentes basados en contexto',
    ],
  },
  {
    id: 'loss-aversion',
    name: 'Aversión a la pérdida',
    description: 'Los usuarios sienten más dolor por perder algo que placer por ganar algo equivalente.',
    uiImplications: [
      'Enfocarse en prevenir pérdidas más que en ganancias',
      'Evitar eliminar contenido sin confirmación',
      'Destacar beneficios de mantener vs perder',
      'Usar lenguaje positivo sobre pérdidas potenciales',
    ],
  },
  {
    id: 'choice-overload',
    name: 'Sobrecarga de elección',
    description: 'Demasiadas opciones pueden paralizar la toma de decisiones y reducir la satisfacción.',
    uiImplications: [
      'Limitar opciones visibles simultáneamente',
      'Progresiva revelación de opciones avanzadas',
      'Agrupar y categorizar opciones',
      'Proporcionar recomendaciones o sugerencias',
    ],
  },
  {
    id: 'anchoring-bias',
    name: 'Sesgo de anclaje',
    description: 'Los usuarios se basan demasiado en la primera información que reciben al tomar decisiones.',
    uiImplications: [
      'Primera información mostrada influye decisiones',
      'Precios/anclas iniciales afectan percepciones',
      'Orden de información es crucial',
      'Establecer contexto positivo desde el inicio',
    ],
  },
];

export function getCognitiveBiasById(id: string): CognitiveBias | undefined {
  return cognitiveBiases.find(b => b.id === id);
}
