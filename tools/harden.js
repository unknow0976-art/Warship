// Usage: node harden.js Warship.html app/src/main/assets/index.html
const fs=require('fs'),{minify}=require('html-minifier-terser');
const [src,out]=process.argv.slice(2);
minify(fs.readFileSync(src,'utf8'),{removeComments:true,minifyCSS:t=>t.replace(/\/\*[\s\S]*?\*\//g,''),collapseWhitespace:false,
 continueOnParseError:false,
 minifyJS:{compress:{defaults:false,drop_console:true},mangle:{toplevel:false},format:{comments:false}}
}).then(h=>fs.writeFileSync(out,h));
