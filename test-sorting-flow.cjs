const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const nodes={sortingPlay:{value:'practice'},sortingPace:{value:'slow'},sortingWarehouse:{value:'life'},sortingLevel:{value:'1'},clock:{textContent:'',setAttribute(){},classList:{toggle(){}}}};
let writes=0;
const c=vm.createContext({console,document:{getElementById:id=>nodes[id]},localStorage:{getItem:()=>null,setItem:()=>writes++},world:'sorting',target:0,duration:60,phase:'ready',remaining:60000,elapsedTenths:100,saved:false,result:{id:'test'},reviewMode:false,recordPrefix:'test-',saveError:'',secondsText:n=>n/10+' 秒'});
for(const f of ['math.js','practice.js','sorting-data.js','sorting.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const game=fs.readFileSync('game.js','utf8');
function extract(name,next){return game.slice(game.indexOf('function '+name+'('),game.indexOf(next,game.indexOf('function '+name+'(')));}
vm.runInContext('const $=id=>document.getElementById(id);'+extract('groupKey','let combo')+extract('saveResult','function setPlayControls')+extract('updateClock','function start'),c);
vm.runInContext('Sorting.configure();updateClock();saveResult();',c);
assert.equal(c.target,10);assert.equal(nodes.clock.textContent,'不計時');assert.equal(writes,0);
nodes.sortingPlay.value='90';vm.runInContext('Sorting.configure();saveResult();',c);assert.equal(c.target,0);assert.equal(c.duration,90);assert.equal(writes,1);assert.equal(vm.runInContext('groupName()',c),'90 秒挑戰・慢速');
assert.notEqual(vm.runInContext('groupKey({mode:"sort-life-picture",world:"sorting",duration:60,sortRules:2,sortPace:"slow"})',c),vm.runInContext('groupKey({mode:"sort-life-picture",world:"sorting",duration:60,sortRules:2,sortPace:"fast"})',c));
assert.notEqual(vm.runInContext('groupKey({mode:"sort-parity",duration:60})',c),vm.runInContext('groupKey({mode:"sort-parity",duration:60,sortRules:2,sortPace:"slow"})',c));
assert.equal(vm.runInContext('groupKey({mode:"mixed",target:10})',c),'q10');
for(const warehouse of ['life','math','language','science','social'])for(const level of [1,2,3]){nodes.sortingWarehouse.value=warehouse;nodes.sortingLevel.value=String(level);const list=vm.runInContext('Sorting.available("g1",document.getElementById("sortingWarehouse").value,document.getElementById("sortingLevel").value)',c);if(list.length)for(let g=1;g<=6;g++)assert.equal(vm.runInContext(`Sorting.resolve('mixed','g${g}')`,c),list[0][0]);}
console.log('PASS: practice clock/no ranking, challenge settings, speed/legacy ranking isolation, all-grade topic access, other-game ranking unchanged');
