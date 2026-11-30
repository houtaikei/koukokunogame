// Usage: node tools/measure.mjs  — raw / gzip / brotli size of each games/*/index.html
import{readFileSync,readdirSync}from'fs';import{gzipSync,brotliCompressSync}from'zlib';
for(const g of readdirSync('games')){const b=readFileSync(`games/${g}/index.html`);
 console.log(`${g}\traw ${b.length}\tgzip ${gzipSync(b,{level:9}).length}\tbrotli ${brotliCompressSync(b).length}`)}
