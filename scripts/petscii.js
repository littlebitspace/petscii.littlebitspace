// petscii.js
const PALETTE = [ // Petmate default (Pepto)
  '#000000','#ffffff','#68372b','#70a4b2','#6f3d86','#588d43','#352879','#b8c76f',
  '#6f4f25','#433900','#9a6759','#444444','#6c6c6c','#9ad284','#6c5eb5','#959595'
];

// C64 Pro Mono (Style64): screen code -> U+EE00+code (upper) / U+EF00+code (lower)
const glyph = (code, charset) =>
  String.fromCodePoint((charset === 'lower' ? 0xEF00 : 0xEE00) + code);

const EMPTY = new Set([32, 96]); // blank glyphs; their colour never shows

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// turn either export format into rows of { code, color }
function rowsOf(fb) {
  if (fb.framebuf) return fb.framebuf;              // .petmate
  const rows = [];                                  // .json export (flat arrays)
  for (let y = 0; y < fb.height; y++) {
    const row = [];
    for (let x = 0; x < fb.width; x++) {
      const i = y * fb.width + x;
      row.push({ code: fb.screencodes[i], color: fb.colors[i] });
    }
    rows.push(row);
  }
  return rows;
}

function screenToHtml(fb, alt = '') {
  const rows = rowsOf(fb).map(row => {
    let html = '', run = '', cur = null;
    const flush = () => {
      if (!run) return;
      html += cur === null ? run
                           : `<span style="color:${PALETTE[cur]}">${run}</span>`;
      run = '';
    };
    for (const { code, color } of row) {
      if (!EMPTY.has(code) && color !== cur) {
        if (cur !== null) flush();
        cur = color;
      }
      run += glyph(code, fb.charset);
    }
    flush();
    return html;
  });
  return `<pre class="petscii" role="img" aria-label="${esc(alt)}" ` +
         `style="background:${PALETTE[fb.backgroundColor]}">${rows.join('\n')}</pre>`;
}

// <pre data-petmate="logo.petmate" data-screen="0" data-alt="littlebitspace logo"></pre>
document.querySelectorAll('pre[data-petmate]').forEach(async el => {
  const data = await (await fetch(el.dataset.petmate)).json();
  const fb = data.framebufs[+el.dataset.screen || 0];
  el.outerHTML = screenToHtml(fb, el.dataset.alt);
});