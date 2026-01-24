import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { processImage } from '@/lib/utils/imageUtils';
import { analyzeImage } from '@/lib/ai/analyzer';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

const analyzeRequestSchema = z.object({
  image: z.instanceof(File, {
    message: 'Debe ser un archivo de imagen válido',
  }),
});

export async function POST(request: NextRequest) {
  try {
    // Verificar API keys
    if (!process.env.OPENAI_API_KEY && !process.env.XAI_API_KEY) {
      return NextResponse.json(
        { error: 'No hay API Keys configuradas (OPENAI_API_KEY o XAI_API_KEY)' },
        { status: 500 }
      );
    }

    // Parsear form data
    const formData = await request.formData();
    const imageFile = formData.get('image') as File | null;
    const screenObjective = formData.get('screenObjective') as string | null;
    const provider = (formData.get('provider') as 'openai' | 'grok') || 'openai';

    if (!imageFile) {
      return NextResponse.json(
        { error: 'No se proporcionó ninguna imagen' },
        { status: 400 }
      );
    }

    // Validar archivo
    if (imageFile.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: `La imagen es demasiado grande. Máximo ${MAX_FILE_SIZE / 1024 / 1024}MB` },
        { status: 400 }
      );
    }

    const validTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/gif', 'image/webp'];
    if (!validTypes.includes(imageFile.type)) {
      return NextResponse.json(
        { error: 'Formato de imagen no soportado. Use PNG, JPG, JPEG, GIF o WEBP.' },
        { status: 400 }
      );
    }

    // Procesar imagen
    let processedImage;
    try {
      processedImage = await processImage(imageFile);
    } catch (error) {
      return NextResponse.json(
        { error: error instanceof Error ? error.message : 'Error al procesar imagen' },
        { status: 400 }
      );
    }

    // Analizar imagen
    let analysisResult;
    try {
      analysisResult = await analyzeImage({
        imageBase64: processedImage.base64,
        imageMimeType: processedImage.mimeType,
        screenObjective: screenObjective || undefined,
        provider,
      });
    } catch (error) {
      console.error('Error en análisis:', error);
      return NextResponse.json(
        {
          error: error instanceof Error ? error.message : 'Error al analizar imagen',
        },
        { status: 500 }
      );
    }

    return NextResponse.json(analysisResult);
  } catch (error) {
    console.error('Error en endpoint /api/analyze:', error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Error interno del servidor',
      },
      { status: 500 }
    );
  }
}

// Configurar para funciones serverless de larga duración
export const maxDuration = 60; // 60 segundos máximo para análisis (Vercel Pro)
