// Generated previews are disposable; always start from the current index and canonical JSON.
const fs=require('fs');
const bank=JSON.parse(fs.readFileSync('semester-2-g1-k-math-u01.json'));
const u02=JSON.parse(fs.readFileSync('semester-2-g1-k-math-u02.json'));
fs.writeFileSync('semester-2-data.js','// Generated from canonical JSON; do not edit.\nwindow.Semester2Data='+JSON.stringify(bank)+';\nwindow.Semester2Units=[window.Semester2Data,'+JSON.stringify(u02)+'];\n');
let html=fs.readFileSync('index.html','utf8');
if(!html.includes('src="semester-2-runtime.js'))html=html.replace('<script src="game.js', '<link rel="stylesheet" href="semester-2-runtime.css"><script src="semester-2-data.js" defer></script><script src="semester-2-figures.js" defer></script><script src="semester-2-runtime.js" defer></script><script src="game.js');
html=html.replace('<title>','<title>下學期整合驗收・');
fs.writeFileSync('semester-2-integration.html',html);
