// Complemento local de HonKit para las fórmulas de GitBook (bloque Math & TeX).
//
// GitBook guarda las fórmulas como $$ ... $$: en línea si van dentro de un
// párrafo y en bloque si el $$ de apertura va solo en su línea. El plugin
// gitbook-plugin-katex usa KaTeX 0.7.1, que en el PDF y el EPUB de Calibre
// desplaza el contenido de las raíces. Las versiones actuales de KaTeX dibujan
// el signo radical como SVG y se ven igual en el sitio, el PDF y el EPUB.
const path = require('path');
const katex = require('katex');

// Carpeta dist/ de KaTeX (katex.min.css y fuentes), relativa a este complemento.
const katexDist = path.relative(__dirname,
  path.dirname(require.resolve('katex/dist/katex.min.css')));

const recursos = { assets: katexDist, css: ['katex.min.css'] };

module.exports = {
  website: recursos,
  ebook: recursos,
  blocks: {
    math: {
      shortcuts: {
        parsers: ['markdown', 'asciidoc', 'restructuredtext'],
        start: '$$',
        end: '$$',
      },
      process(block) {
        const tex = block.body || '';
        const enBloque = tex.startsWith('\n');
        return katex.renderToString(tex.trim(), {
          displayMode: enBloque,
          throwOnError: false, // una fórmula con error se muestra en rojo sin detener la compilación
          strict: 'ignore',
        });
      },
    },
  },
};
