# Instrucciones de Instalación y Configuración

## Pasos Rápidos

1. **Instalar dependencias:**
```bash
npm install
```

2. **Configurar variables de entorno:**
Crea un archivo `.env.local` en la raíz del proyecto con:
```
OPENAI_API_KEY=tu_api_key_de_openai_aqui
```

Para obtener una API key de OpenAI:
- Ve a https://platform.openai.com/api-keys
- Crea una nueva API key
- Cópiala y pégala en `.env.local`

3. **Ejecutar en desarrollo:**
```bash
npm run dev
```

4. **Abrir en el navegador:**
Navega a http://localhost:3000

## Verificación

Una vez que la aplicación esté corriendo:
1. Deberías ver la página principal con el hero y el área de upload
2. Arrastra o selecciona una imagen de interfaz
3. Espera a que se complete el análisis (10-30 segundos)
4. Deberías ver la imagen con anotaciones y el panel de sugerencias

## Solución de Problemas

### Error: "OPENAI_API_KEY no está configurada"
- Verifica que el archivo `.env.local` existe en la raíz del proyecto
- Verifica que la variable `OPENAI_API_KEY` está correctamente escrita
- Reinicia el servidor de desarrollo después de crear/modificar `.env.local`

### Error al procesar imagen
- Verifica que la imagen es menor a 10MB
- Verifica que el formato es PNG, JPG, JPEG, GIF o WEBP
- Verifica que Sharp está instalado correctamente: `npm install sharp`

### Error de análisis con OpenAI
- Verifica que tu API key es válida
- Verifica que tienes créditos disponibles en tu cuenta de OpenAI
- Verifica que el modelo `gpt-4o` está disponible en tu cuenta

### La imagen no se muestra correctamente
- Verifica que `use-image` está instalado: `npm install use-image`
- Verifica la consola del navegador para errores de CORS

## Notas Importantes

- El análisis puede tomar tiempo dependiendo de la complejidad de la imagen
- Las imágenes se procesan en memoria y no se almacenan permanentemente
- Para producción, considera usar Vercel Pro para funciones serverless de mayor duración
