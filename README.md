# UI Analyzer

Aplicación web para analizar interfaces de usuario usando las heurísticas de Nielsen y sesgos cognitivos. La aplicación permite subir una imagen de una interfaz y recibe sugerencias de mejora visualizadas directamente sobre la imagen.

## Características

- 📸 Análisis de imágenes de interfaces mediante IA (OpenAI GPT-4 Vision)
- 🎯 Evaluación basada en las 10 heurísticas de Nielsen
- 🧠 Detección de sesgos cognitivos relevantes en UX/UI
- 📍 Anotaciones visuales sobre la imagen con coordenadas específicas
- 📋 Panel de sugerencias organizadas por categoría
- 🎨 Interfaz minimalista y responsive

## Stack Tecnológico

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Estilos**: Tailwind CSS
- **Visualización**: Konva.js (React-Konva) para overlays
- **IA**: OpenAI GPT-4 Vision API
- **Procesamiento de imágenes**: Sharp
- **Estado**: Zustand
- **Validación**: Zod

## Requisitos Previos

- Node.js 18+ 
- npm o yarn
- Cuenta de OpenAI con API key

## Instalación

1. Clonar el repositorio:
```bash
git clone <repository-url>
cd UIA
```

2. Instalar dependencias:
```bash
npm install
```

3. Configurar variables de entorno:
```bash
cp .env.local.example .env.local
```

Editar `.env.local` y agregar tu API key de OpenAI:
```
OPENAI_API_KEY=tu_api_key_aqui
```

## Desarrollo

Ejecutar el servidor de desarrollo:

```bash
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

## Uso

1. Sube una imagen de interfaz (PNG, JPG, JPEG, GIF o WEBP, máx. 10MB)
2. Espera a que se complete el análisis (puede tomar unos segundos)
3. Revisa las sugerencias visualizadas sobre la imagen y en el panel lateral
4. Las sugerencias están categorizadas por heurística o sesgo cognitivo
5. Cada sugerencia tiene un nivel de severidad (crítico, advertencia, informativo)

## Estructura del Proyecto

```
/uia
  /app
    /api/analyze          # Endpoint para análisis
    /components           # Componentes React
    page.tsx              # Página principal
    layout.tsx            # Layout raíz
  /lib
    /ai                   # Lógica de análisis con OpenAI
    /utils                # Utilidades
    /store                # Estado global (Zustand)
  /types                  # Tipos TypeScript
```

## Heurísticas de Nielsen Implementadas

1. Visibilidad del estado del sistema
2. Coincidencia con el mundo real
3. Control y libertad del usuario
4. Consistencia y estándares
5. Prevención de errores
6. Reconocimiento antes que recuerdo
7. Flexibilidad y eficiencia de uso
8. Estética y diseño minimalista
9. Ayuda a reconocer, diagnosticar y recuperarse de errores
10. Ayuda y documentación

## Sesgos Cognitivos Detectados

- Efecto estético-usabilidad
- Ley de Hick (sobrecarga de opciones)
- Sesgo de confirmación
- Efecto de posición serial
- Sesgo por defecto
- Aversión a la pérdida
- Sobrecarga de elección
- Sesgo de anclaje

## Despliegue

### Vercel (Recomendado)

1. Conectar tu repositorio a Vercel
2. Agregar la variable de entorno `OPENAI_API_KEY` en la configuración de Vercel
3. Desplegar

El proyecto está optimizado para Vercel con funciones serverless.

## Limitaciones

- Las imágenes se procesan en memoria y no se almacenan permanentemente
- El análisis puede tomar 10-30 segundos dependiendo de la complejidad
- Requiere conexión a internet y API key de OpenAI válida
- Máximo 10MB por imagen

## Mejoras Futuras

- Historial de análisis (requiere base de datos)
- Exportar reporte en PDF
- Comparar antes/después
- Análisis de múltiples pantallas (flujo completo)
- Modo oscuro mejorado
- Internacionalización (i18n)

## Licencia

MIT
