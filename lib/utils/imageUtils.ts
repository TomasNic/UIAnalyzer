import sharp from 'sharp';

const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 10MB
const MAX_DIMENSION = 2048; // Máxima dimensión para optimizar

export async function processImage(file: File): Promise<{ base64: string; mimeType: string }> {
  // Validar tamaño
  if (file.size > MAX_IMAGE_SIZE) {
    throw new Error('La imagen es demasiado grande. Máximo 10MB.');
  }

  // Validar tipo
  const validTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/gif', 'image/webp'];
  if (!validTypes.includes(file.type)) {
    throw new Error('Formato de imagen no soportado. Use PNG, JPG, JPEG, GIF o WEBP.');
  }

  // Leer archivo como buffer
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  // Procesar con Sharp: redimensionar si es necesario y convertir a formato optimizado
  let processedBuffer: any = buffer;

  try {
    const metadata = await sharp(buffer as any).metadata();

    // Redimensionar si es muy grande
    if (metadata.width && metadata.height) {
      const maxDim = Math.max(metadata.width, metadata.height);
      if (maxDim > MAX_DIMENSION) {
        const scale = MAX_DIMENSION / maxDim;
        processedBuffer = await sharp(buffer as any)
          .resize(Math.round(metadata.width * scale), Math.round(metadata.height * scale), {
            fit: 'inside',
            withoutEnlargement: true,
          })
          .toBuffer();
      }
    }

    // Convertir a JPEG para optimización (mejor compresión)
    // Pero mantener formato original si es PNG con transparencia
    const hasAlpha = metadata.hasAlpha;
    const outputFormat = hasAlpha ? 'png' : 'jpeg';
    const mimeType = hasAlpha ? 'image/png' : 'image/jpeg';

    if (outputFormat === 'jpeg') {
      processedBuffer = await sharp(processedBuffer)
        .jpeg({ quality: 85 })
        .toBuffer();
    } else {
      processedBuffer = await sharp(processedBuffer)
        .png({ compressionLevel: 9 })
        .toBuffer();
    }

    // Convertir a base64
    const base64 = processedBuffer.toString('base64');

    return { base64, mimeType };
  } catch (error: any) {
    console.error('Error detallado al procesar imagen:', error);

    // Manejar errores específicos de Sharp
    if (error?.code === 'MODULE_NOT_FOUND' || error?.message?.includes('sharp')) {
      throw new Error('Sharp no está instalado correctamente. Ejecuta: npm install sharp');
    }
    if (error?.message?.includes('Input buffer')) {
      throw new Error('Formato de imagen no válido o archivo corrupto');
    }

    throw new Error(`Error al procesar imagen: ${error instanceof Error ? error.message : 'Error desconocido'}`);
  }
}
