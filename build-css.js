const fs = require('fs');
const path = require('path');
const { compile } = require('@tailwindcss/node');
const { Scanner } = require('@tailwindcss/oxide');

async function build() {
  try {
    const inputCss = `@import "tailwindcss";`;
    const compiler = await compile(inputCss, {
      from: path.join(__dirname, 'src/app/globals.css'),
      base: __dirname,
      shouldRewriteUrls: true,
      onDependency: () => {},
    });
    console.log('Compiler ready. Scanning files...');

    const scanner = new Scanner({
      sources: [{ base: path.join(__dirname, 'src'), pattern: '**/*', negated: false }]
    });

    const candidates = new Set();
    for (const c of scanner.scan()) {
      candidates.add(c);
    }

    console.log(`Found ${candidates.size} Tailwind candidates in src/`);
    const css = compiler.build([...candidates]);
    console.log(`Generated CSS length: ${css.length} characters.`);
    
    const customStyles = `
/* Custom Luxury Spa Overrides */
:root {
  --font-serif: 'Cormorant Garamond', 'Playfair Display', Georgia, Cambria, 'Times New Roman', serif;
  --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

body {
  background-color: #0e0907;
  color: #f7f2ea;
  font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  margin: 0;
  padding: 0;
}

.font-serif {
  font-family: 'Cormorant Garamond', 'Playfair Display', Georgia, Cambria, 'Times New Roman', serif !important;
}
`;

    fs.writeFileSync(path.join(__dirname, 'src/app/globals.css'), `@import "tailwindcss";\n\n` + css + customStyles);
    console.log('Successfully written complete compiled Tailwind styles to src/app/globals.css!');
  } catch (err) {
    console.error('Error:', err);
  }
}

build();
