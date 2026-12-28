const fs=require('fs'),path=require('path');let pass=0,fail=0;const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const files=fs.readdirSync(__dirname);const html=files.find(f=>f.endsWith('.html'));
ok(!!html,'main html exists');const h=html?fs.readFileSync(path.join(__dirname,html),'utf8'):'';
ok(/viewport/i.test(h),'viewport');ok(h.includes('xgo-new-specs-v1000'),'new specs marker');ok(h.includes('v1000.0'),'v1000 label');
ok(h.includes('xgo-rail'),'icon rail');ok(/Honest limits/i.test(h),'honest limits');ok(/All Rights Reserved/i.test(h),'rights');
ok(/moelzy merges/i.test(h),'permission rules');ok(!/lorem ipsum/i.test(h),'no placeholder');
const r=fs.existsSync(path.join(__dirname,'README.md'))?fs.readFileSync(path.join(__dirname,'README.md'),'utf8'):'';
ok(r.includes('New specifications v1000.0'),'readme specs');ok(/ask first/i.test(r),'readme ask-first');
console.log(`\n${pass}/${pass+fail} tests passed`);process.exit(fail?1:0);
