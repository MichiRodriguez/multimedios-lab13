import { parseArgs, styleText } from 'node:util';
import { readFile, writeFile } from 'node:fs/promises';

const { values } = parseArgs({
  options: {
    file: {
      type: 'string',
      short: 'f'
    },
    output: {
      type: 'string',
      short: 'o'
    },
    help: {
      type: 'boolean',
      short: 'h'
    }
  }
});

function mostrarUso() {
  console.log(`
Uso:
  node analizar.js --file texto.txt
  node analizar.js -f texto.txt -o resumen.txt

Opciones:
  --file, -f     Archivo a analizar
  --output, -o   Archivo donde guardar el resumen
  --help, -h     Mostrar ayuda
`);
}

if (values.help || !values.file) {
  mostrarUso();
  process.exit(0);
}

try {
  const contenido = await readFile(values.file, 'utf8');

  const lineas = contenido.split('\n').length;
  const palabras = contenido.trim().split(/\s+/).filter(Boolean).length;
  const caracteres = contenido.length;

  console.log(styleText('green', '=== ANÁLISIS DEL ARCHIVO ==='));
  console.log(styleText('cyan', `Líneas: ${lineas}`));
  console.log(styleText('yellow', `Palabras: ${palabras}`));
  console.log(styleText('magenta', `Caracteres: ${caracteres}`));

  const resumen = `
Análisis del archivo: ${values.file}

Líneas: ${lineas}
Palabras: ${palabras}
Caracteres: ${caracteres}
`;

  if (values.output) {
    await writeFile(values.output, resumen);
    console.log(
      styleText('green', `Resumen guardado en: ${values.output}`)
    );
  }
} catch (error) {
  console.error(
    styleText('red', `Error: ${error.message}`)
  );
}