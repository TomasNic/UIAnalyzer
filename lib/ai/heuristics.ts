export interface Heuristic {
  id: string;
  name: string;
  description: string;
  examples: string[];
}

export const nielsenHeuristics: Heuristic[] = [
  {
    id: 'visibility-of-system-status',
    name: 'Visibilidad del estado del sistema',
    description: 'El sistema debe mantener a los usuarios informados sobre lo que está ocurriendo, mediante retroalimentación apropiada dentro de un tiempo razonable.',
    examples: [
      'Indicadores de carga visibles',
      'Mensajes de confirmación después de acciones',
      'Estados de botones (hover, active, disabled)',
      'Barras de progreso para procesos largos',
    ],
  },
  {
    id: 'match-real-world',
    name: 'Coincidencia con el mundo real',
    description: 'El sistema debe hablar el lenguaje del usuario, con palabras, frases y conceptos familiares al usuario, en lugar de términos orientados al sistema.',
    examples: [
      'Iconos reconocibles universalmente',
      'Terminología familiar en lugar de técnica',
      'Metáforas del mundo real',
      'Orden lógico de información',
    ],
  },
  {
    id: 'user-control-freedom',
    name: 'Control y libertad del usuario',
    description: 'Los usuarios a menudo eligen funciones del sistema por error y necesitan una "salida de emergencia" claramente marcada para dejar el estado no deseado.',
    examples: [
      'Botón de deshacer/rehacer',
      'Botón de cancelar en diálogos',
      'Navegación clara (breadcrumbs, menús)',
      'Opción de salir sin guardar',
    ],
  },
  {
    id: 'consistency-standards',
    name: 'Consistencia y estándares',
    description: 'Los usuarios no deben preguntarse si palabras, situaciones o acciones diferentes significan lo mismo.',
    examples: [
      'Estilos consistentes de botones',
      'Colores con significados consistentes',
      'Ubicación consistente de elementos',
      'Convenciones de plataforma respetadas',
    ],
  },
  {
    id: 'error-prevention',
    name: 'Prevención de errores',
    description: 'Mejor que buenos mensajes de error es un diseño cuidadoso que previene que ocurra un problema.',
    examples: [
      'Validación en tiempo real',
      'Confirmaciones para acciones destructivas',
      'Deshabilitar opciones inválidas',
      'Formularios con validación previa',
    ],
  },
  {
    id: 'recognition-over-recall',
    name: 'Reconocimiento antes que recuerdo',
    description: 'Hacer visibles objetos, acciones y opciones. El usuario no debe recordar información de una parte del diálogo a otra.',
    examples: [
      'Menús visibles en lugar de comandos ocultos',
      'Historial de acciones recientes',
      'Autocompletado en búsquedas',
      'Información contextual visible',
    ],
  },
  {
    id: 'flexibility-efficiency',
    name: 'Flexibilidad y eficiencia de uso',
    description: 'Los aceleradores pueden acelerar la interacción para el usuario experto, permitiendo que el sistema se adapte tanto a usuarios novatos como experimentados.',
    examples: [
      'Atajos de teclado',
      'Personalización de interfaces',
      'Accesos rápidos frecuentes',
      'Modos avanzados para expertos',
    ],
  },
  {
    id: 'aesthetic-minimalist',
    name: 'Estética y diseño minimalista',
    description: 'Los diálogos no deben contener información que sea irrelevante o raramente necesaria.',
    examples: [
      'Interfaces limpias sin elementos innecesarios',
      'Espaciado adecuado',
      'Jerarquía visual clara',
      'Enfoque en contenido relevante',
    ],
  },
  {
    id: 'help-errors',
    name: 'Ayuda a reconocer, diagnosticar y recuperarse de errores',
    description: 'Los mensajes de error deben expresarse en lenguaje claro, indicar el problema y sugerir una solución constructiva.',
    examples: [
      'Mensajes de error claros y específicos',
      'Sugerencias de solución',
      'Códigos de error útiles',
      'Ayuda contextual en errores',
    ],
  },
  {
    id: 'help-documentation',
    name: 'Ayuda y documentación',
    description: 'Aunque es mejor si el sistema puede usarse sin documentación, puede ser necesario proporcionar ayuda y documentación.',
    examples: [
      'Tooltips informativos',
      'Tours guiados para nuevos usuarios',
      'Documentación accesible',
      'FAQ y ejemplos',
    ],
  },
];

export function getHeuristicById(id: string): Heuristic | undefined {
  return nielsenHeuristics.find(h => h.id === id);
}
