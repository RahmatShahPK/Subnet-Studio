// Run with node test.js. Test the exact calculation engine embedded in the app.
const assert = require('node:assert/strict');
const html = require('node:fs').readFileSync(__dirname+'/index.html','utf8');
const {plan,ip}=require('node:vm').runInNewContext(html.split('<script>')[1].split('// Interface')[0]+';({plan,ip})');
const one=[['Lab',1]];
assert.equal(plan('192.168.1.252/30',one,0).rows[0].first,'192.168.1.254');
assert.equal(plan('255.255.255.252/30',one,0).rows[0].broadcast,'255.255.255.255');
assert.equal(plan('0.0.0.0/0',one,0).total,4294967296);
assert.equal(plan('10.0.0.0/30',one,1).fit,false);
assert.equal(plan('10.0.0.0/24',[['Lab',253]],0).used,256);
assert.equal(plan('10.0.0.0/24',[['Lab',254]],0).fit,false);
for(const s of ['1.1.1.1/24','256.0.0.0/8','10.0.0.0/31','1.1.1.1','01.0.0.0/8'])assert.throws(()=>plan(s,one,0));
for(const g of [[['a',0]],[['a',1.1]],[[' ',23]],[['a',2],['A',4]]])assert.throws(()=>plan('10.0.0.0/8',g,20));
for(let i=1;i<=1000;i++){
 const groups=Array.from({length:1+i%12},(_,k)=>['D'+k,(i*17+k*57)%2000+1]);
 const p=plan('10.0.0.0/16',groups,i%101);
 let pos=0;
 assert.ok(p.fit);
 for(const r of p.rows){
  assert.equal(pos%r.size,0);
  assert.equal(r.network,ip(167772160+pos)+'/'+r.prefix);
  assert.ok(r.need+3<=r.size && r.need+3>r.size/2);
  assert.equal(r.broadcast,ip(167772160+pos+r.size-1));
  pos+=r.size;
 }
 assert.equal(pos,p.used);
 assert.ok(pos<=65536);
}
console.log('All edge cases and 1,000 generated allocation tests passed.');
