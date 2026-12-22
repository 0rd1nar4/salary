// Контрольні приклади з ТЗ. Запуск: node tests/calc.test.js
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const src=html.split('<script>')[1].split('</script>')[0].trim().replace(/\}$/,'globalThis.T={calc,perDay,full,days:()=>days};}');
function load(search='',now='2026-12-22T20:00:00',saved=null){
  const el=()=>({children:[],append(){},addEventListener(){},querySelectorAll:()=>[]});const els={},store={zp3:saved};
  const Real=Date;class Fake extends Real{constructor(...a){super(...(a.length?a:[now]))}}
  const c={Date:Fake,URLSearchParams,setTimeout(){},addEventListener(){},history:{replaceState(){}},
    location:{search,hash:'',pathname:'/'},localStorage:{getItem:k=>store[k],setItem:(k,v)=>store[k]=v},
    document:{getElementById:i=>els[i]||(els[i]=el()),createElement:el,querySelectorAll:()=>[]}};
  vm.createContext(c);vm.runInContext(src,c);return{...c.T,els}}
const T=load();
const day=(k,s,e,xp=0)=>T.calc(k,{st:'work',s,e,hol:false,xp,pr:0}).total;
const cases=[ // 2026-12-07 — понеділок
  ['2026-12-07','06:00','18:00',0,414],['2026-12-07','18:00','06:00',0,438],['2026-12-06','18:00','06:00',0,675],
  ['2026-12-11','18:00','06:00',0,675],['2026-12-07','18:00','12:00',0,882],['2026-12-11','06:00','00:00',0,864],
  ['2026-12-11','06:00','00:00',90,1050.3],['2026-12-12','06:00','18:00',0,888],['2026-12-13','06:00','18:00',100,1302],
  ['2026-12-11','18:00','14:00',0,1307],['2026-12-11','18:00','14:00',100,1790]];
cases.forEach(([k,s,e,xp,want],i)=>assert.strictEqual(Math.round(day(k,s,e,xp)*100)/100,want,'приклад '+(i+1)));
const saved=(q,now)=>load(q,now).days();
assert.deepStrictEqual({...saved('?hours=8','2026-12-22T20:00:00')['2026-12-22']},{st:'work',s:'06:00',e:'14:00'});
assert.strictEqual(saved('?ot=6','2026-12-22T20:00:00')['2026-12-22'].e,'00:00');
assert.strictEqual(saved('?hours=18','2026-12-16T12:05:00')['2026-12-15'].e,'12:00'); // нічна, закінчена вдень
assert.strictEqual(Object.keys(saved('?hours=abc','2026-12-22T20:00:00')).length,0);
assert.strictEqual(Object.keys(saved('?hours=99','2026-12-22T20:00:00')).length,0);
console.log('OK: 11 прикладів і посилання Shortcuts');
// свята 24–27.12 рахуються за календарною годиною
assert.strictEqual(day('2026-12-24','06:00','18:00'),888);
assert.strictEqual(day('2026-12-23','18:00','06:00'),213+462); // після півночі вже свято
assert.strictEqual(day('2026-12-27','18:00','06:00'),450+225); // 28.12 вже звичайний день
console.log('OK: свята');
// своя ставка надгодини: 12 × 34,5 + 2 × 50
assert.strictEqual(T.calc('2026-12-07',{st:'work',s:'06:00',e:'20:00',or:50}).total,514);
console.log('OK: своя ставка');
