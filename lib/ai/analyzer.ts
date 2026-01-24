import OpenAI from 'openai';
import { Suggestion, AnalysisResult } from '@/types/analysis';
import { nielsenHeuristics } from './heuristics';
import { cognitiveBiases } from './cognitiveBiases';

const openaiClient = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const xaiClient = new OpenAI({
  apiKey: process.env.XAI_API_KEY,
  baseURL: 'https://api.x.ai/v1',
});

interface AnalyzeImageParams {
  imageBase64: string;
  imageMimeType: string;
  screenObjective?: string;
  provider?: 'openai' | 'grok';
}

export async function analyzeImage({ imageBase64, imageMimeType, screenObjective, provider = 'openai' }: AnalyzeImageParams): Promise<AnalysisResult> {
  // Construir lista de heurísticas y sesgos para el prompt
  const heuristicsList = nielsenHeuristics.map(h => `- ${h.name}: ${h.description}`).join('\n');
  const biasesList = cognitiveBiases.map(b => `- ${b.name}: ${b.description}`).join('\n');

  let objectiveContext = "";
  if (screenObjective) {
    objectiveContext = `\nOBJETIVO DE LA PANTALLA (Contexto proporcionado por el usuario):\n"${screenObjective}"\n\nTen muy en cuenta este objetivo al analizar la eficacia de la interfaz.`;
  }

  const systemPrompt = `Actúa como un experto en Psicología del Usuario y UX Bancario. Analizarás capturas de pantalla o flujos de una aplicación bancaria. Para cada pantalla, evalúa la presencia (o ausencia) de los siguientes 10 sesgos cognitivos y determina si se están utilizando de forma ética (ayudando al usuario) o oscura (Dark Pattern). Adicionalmente, actúa como un experto en UX/UI que analiza interfaces usando las heurísticas de Nielsen.
${objectiveContext}
HEURÍSTICAS DE NIELSEN:
${heuristicsList}

SESGOS COGNITIVOS RELEVANTES:
${biasesList}

Tu tarea es analizar la imagen de interfaz proporcionada y generar sugerencias de mejora.
Debes categorizar CADA sugerencia en una de estas tres categorías principales ("category_group"):
1. "accessibility": Mejoras de accesibilidad (contraste, tamaño de objetivos táctiles, etiquetas aria, etc.)
2. "principles": Mejoras en principios de diseño y sesgos cognitivos (heurísticas de usabilidad + sesgos)
3. "ux_writing": Mejoras en redacción, claridad de textos, tono de voz y microcopy.

Para cada sugerencia, debes:
1. Identificar qué heurística o sesgo cognitivo se está violando o podría mejorarse
2. Asignar el "category_group" correcto.
3. Describir el problema específico encontrado
4. Proporcionar coordenadas PRECISAS del elemento problemático. Las coordenadas deben ser porcentajes (0-100) basados en las dimensiones totales de la imagen:
   - x: posición horizontal desde el borde izquierdo (0 = izquierda, 100 = derecha)
   - y: posición vertical desde el borde superior (0 = arriba, 100 = abajo)
   - width: ancho del área como porcentaje del ancho total de la imagen
   - height: alto del área como porcentaje del alto total de la imagen
   IMPORTANTE: Las coordenadas deben ser lo más precisas posible, midiendo visualmente la posición exacta del elemento en la imagen.
5. Asignar una severidad: "critical" (problemas graves), "warning" (mejoras importantes), "info" (sugerencias menores)

Responde SOLO con un JSON válido (sin markdown, sin código, solo JSON puro) en el siguiente formato:
{
  "suggestions": [
    {
      "id": "unique-id",
      "type": "heuristic",
      "category": "visibility-of-system-status",
      "category_group": "principles",
      "severity": "critical",
      "title": "Título breve de la sugerencia",
      "description": "Descripción detallada del problema y cómo solucionarlo",
      "coordinates": {
        "x": 10,
        "y": 20,
        "width": 30,
        "height": 15
      },
      "element": "Descripción del elemento UI afectado"
    }
  ]
}

IMPORTANTE:
- Las coordenadas son CRÍTICAS: deben ser porcentajes precisos (0-100) basados en la posición visual exacta del elemento
- Mide cuidadosamente la posición de cada elemento en la imagen antes de proporcionar coordenadas
- Si hay un OBJETIVO DE LA PANTALLA, prioriza sugerencias que ayuden a cumplir ese objetivo.
- Asegúrate de incluir sugerencias de las 3 categorías si es posible, pero prioriza la calidad y relevancia.
- category_group DEBE ser uno de: "accessibility", "principles", "ux_writing".
- Sé específico y constructivo en las sugerencias
- Prioriza problemas críticos de usabilidad
- Limita a máximo 15 sugerencias más relevantes`;

  // Configurar cliente y modelos según el proveedor
  let client = openaiClient;
  let models: string[] = [];

  if (provider === 'grok') {
    client = xaiClient;
    // xAI models: grok-beta, grok-vision-beta (si existe, asumo capacidad de vision similar a gpt4-v)
    // As of latest updates, grok-beta supports vision or there is a specific vision model.
    // Usaremos 'grok-vision-beta' si está disponible, o 'grok-beta' asumiendo capacidades multimodales modernas.
    // La documentación actual sugiere confirmar el nombre del modelo. Usaremos 'grok-2-vision-1212' o similar si es lo más reciente,
    // pero por seguridad probaremos los conocidos.
    models = ['grok-vision-beta', 'grok-2-vision-1212', 'grok-beta'];
  } else {
    models = ['gpt-4o', 'gpt-4-turbo', 'gpt-4-vision-preview'];
  }

  let lastError: any = null;

  for (const model of models) {
    try {
      console.log(`Intentando análisis con proveedor: ${provider}, modelo: ${model}`);

      const response = await client.chat.completions.create({
        model: model,
        messages: [
          {
            role: 'system',
            content: systemPrompt,
          },
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: 'Analiza esta interfaz y proporciona sugerencias de mejora categorizadas (Accesibilidad, Principios/Sesgos, UX Writing). Responde SOLO con JSON válido.',
              },
              {
                type: 'image_url',
                image_url: {
                  url: `data:${imageMimeType};base64,${imageBase64}`,
                },
              },
            ],
          },
        ],
        max_tokens: 2000,
        temperature: 0.3,
        // xAI podría soportar response_format json_object, intentamos si es gpt-4o o si el proveedor lo soporta
        ...((model === 'gpt-4o' || provider === 'grok') ? { response_format: { type: 'json_object' } } : {}),
      });

      const content = response.choices[0]?.message?.content;
      if (!content) {
        throw new Error(`No se recibió respuesta de ${provider}`);
      }

      // Intentar parsear el JSON de la respuesta
      let parsedResponse;
      try {
        // Limpiar el contenido por si hay markdown code blocks
        const jsonMatch = content.match(/```json\s*([\s\S]*?)\s*```/) || content.match(/```\s*([\s\S]*?)\s*```/);
        const jsonContent = jsonMatch ? jsonMatch[1] : content.trim();

        // Remover cualquier texto antes o después del JSON
        const jsonStart = jsonContent.indexOf('{');
        const jsonEnd = jsonContent.lastIndexOf('}');
        const cleanJson = jsonStart >= 0 && jsonEnd > jsonStart
          ? jsonContent.substring(jsonStart, jsonEnd + 1)
          : jsonContent;

        parsedResponse = JSON.parse(cleanJson);
      } catch (parseError) {
        // Si falla el parseo, intentar extraer JSON del texto
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          parsedResponse = JSON.parse(jsonMatch[0]);
        } else {
          console.error('Contenido recibido:', content);
          throw new Error(`No se pudo parsear la respuesta de ${provider}. Contenido: ${content.substring(0, 200)}`);
        }
      }

      const suggestions: Suggestion[] = parsedResponse.suggestions || [];

      // Calcular resumen
      const criticalIssues = suggestions.filter(s => s.severity === 'critical').length;
      const improvements = suggestions.filter(s => s.severity === 'warning' || s.severity === 'info').length;

      const result: AnalysisResult = {
        imageUrl: `data:${imageMimeType};base64,${imageBase64}`,
        suggestions,
        summary: {
          totalSuggestions: suggestions.length,
          criticalIssues,
          improvements,
        },
      };

      return result;
    } catch (error: any) {
      lastError = error;
      console.warn(`Error con modelo ${model}: ${error.message}`);
      // Si el error es de modelo no encontrado, intentar el siguiente
      if (error?.code === 'MODEL_NOT_FOUND' || error?.message?.includes('model') || error?.status === 404) {
        continue;
      }
      // Si es otro error, lanzarlo (salvo que queramos intentar otros modelos ante cualquier error)
      // Para robustez, continuaremos si hay más modelos en la lista
      continue;
    }
  }

  // Si llegamos aquí, todos los modelos fallaron
  console.error('Error en análisis de imagen:', lastError);

  // Manejar errores específicos
  if (lastError?.status === 401) {
    throw new Error(`API key de ${provider} inválida. Verifica tus variables de entorno.`);
  }
  if (lastError?.status === 429) {
    throw new Error('Límite de rate limit alcanzado. Espera un momento e intenta de nuevo.');
  }

  throw new Error(
    lastError instanceof Error
      ? `Error al analizar imagen con ${provider}: ${lastError.message}`
      : 'Error desconocido al analizar imagen'
  );
}
