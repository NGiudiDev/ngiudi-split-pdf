# Split PDF

Este script de Node.js permite dividir un archivo PDF en múltiples archivos, donde cada archivo contiene una sola página del PDF original.

## Características

- Divide un PDF en páginas individuales.
- Guarda cada página como un archivo PDF separado en un directorio de salida.
- Utiliza `pdf-lib` para la manipulación de PDF.
- Código moderno con módulos de ES.

## Requisitos

- Node.js (v14.x o superior)
- npm (normalmente viene con Node.js)

## Instalación

1. Clona este repositorio:
   ```bash
   git clone <URL-del-repositorio>
   cd <nombre-del-repositorio>
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

## Uso

1. Coloca el archivo PDF que deseas dividir en el directorio raíz del proyecto.

2. Actualiza la variable `inputFile` en `app.js` con el nombre de tu archivo PDF:

   ```javascript
   // ...

   // USO
   const inputFile = "./tu-archivo.pdf";     // tu PDF original
   const outputFolder = "./output";       // carpeta destino

   splitPDF(inputFile, outputFolder);
   ```

3. Ejecuta el script:
   
   ```bash
   npm start
   ```

4. Los archivos PDF divididos se guardarán en la carpeta `output`.

## Dependencias

- [pdf-lib](https://pdf-lib.js.org/): Una biblioteca para crear y modificar documentos PDF con JavaScript.
