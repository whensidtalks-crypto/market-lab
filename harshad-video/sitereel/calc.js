const pmt=(P,r,n)=>r?P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1):P/n;
const loanFrom=(e,r,n)=>{const i=r/1200;return e<=0?0:i?e*(1-Math.pow(1+i,-n))/i:e*n};
const EL=v=>{const I=v.inc+v.oth,bankE=Math.max(0,I*v.foir/100-v.emi),comfE=Math.max(0,I-v.exp-I*v.sv/100-v.emi),e=Math.min(bankE,comfE),n=v.y*12;
return{I,bankE,comfE,e,n,L:loanFrom(e,v.r,n),Lb:loanFrom(bankE,v.r,n),sv:I*v.sv/100}};
const HA=v=>{const I=v.inc,bankE=Math.max(0,I*0.5-v.emi),comfE=Math.max(0,I-v.exp-I*v.sv/100-v.emi),e=Math.min(bankE,comfE),n=v.y*12,L=loanFrom(e,v.r,n),c=v.cost/100,l=v.ltv/100,
byEmi=(L+v.sav)/(1+c),byLtv=v.sav/Math.max(0.01,1+c-l),P=Math.max(0,Math.min(byEmi,byLtv));return{I,e,L,P,loan:Math.max(0,P*(1+c)-v.sav),costs:P*c,byEmi,byLtv,lim:byEmi<=byLtv?'monthly budget':'down payment'}};
const RB=v=>{const P=v.price,dp=P*v.dp/100,L=P-dp,n=v.y*12,ri=v.r/1200,e=pmt(L,ri,n),buy=P*v.cost/100,i=Math.pow(1+v.inv/100,1/12)-1;let bal=L,cr=dp+buy,cb=0,rent=v.rent,ser=[],behind=0;
for(let k=1;k<=v.h*12;k++){const val=P*Math.pow(1+v.app/100,k/12);let pay=0;if(k<=n&&bal>0){bal=Math.max(0,bal-(e-bal*ri));pay=e}
if(k>1&&(k-1)%12==0)rent*=1+v.ri/100;const d=pay+val*v.mt/100/12-rent;cr=cr*(1+i)+(d>0?d:0);cb=cb*(1+i)+(d<0?-d:0);
if(k%12==0){const nb=val-bal+cb;ser.push([k/12,nb,cr]);if(nb<cr)behind=k/12}}
const z=ser[ser.length-1];return{e,dp,buy,ser,nb:z[1],nr:z[2],be:z[1]>=z[2]?behind+1:null}};
const PI=(v,rt)=>{const n=v.rem*12,ri=v.r/1200,e=pmt(v.bal,ri,n),x=v.ex,i=Math.pow(1+(rt==null?v.ret:rt)/100,1/12)-1,t=v.tax/100;let b=v.bal,intA=0,cA=0,pA=0,closed=null;
for(let k=1;k<=n;k++){if(b>0){const it=b*ri,pr=Math.min(b,e+x-it);intA+=it;b-=pr;if(b<=1e-6){b=0;closed=k;const left=e+x-it-pr;cA=cA*(1+i)+left;pA+=left}}else{cA=cA*(1+i)+e+x;pA+=e+x}}
let cB=0;for(let k=1;k<=n;k++)cB=cB*(1+i)+x;const pB=x*n,A=cA-t*Math.max(0,cA-pA),B=cB-t*Math.max(0,cB-pB);return{e,n,closed,saved:(e*n-v.bal)-intA,A,B}};
const EF=v=>{const out=v.ess+v.emi,mo=Math.min(12,[3,6,9][v.job]+Math.min(v.dep,4)*0.5+[0,1,2][v.ins]),T=mo*out,gap=Math.max(0,T-v.sav),i=v.r/1200;let n=0;
if(gap>0){if(v.mon<=0)n=NaN;else if(i){const g=(T+v.mon/i)/(v.sav+v.mon/i);n=Math.log(g)/Math.log(1+i)}else n=gap/v.mon}return{out,mo,T,gap,n}};
const LNd=v=>{const n=Math.max(0,v.ret-v.age),rr=(1+v.rate/100)/(1+v.infl/100)-1,ann=v.inc*v.exp/100,pv=n?(Math.abs(rr)<1e-9?ann*n:ann*(1-Math.pow(1+rr,-n))/rr):0,need=pv+v.loans+v.goals,extra=Math.max(0,need-v.sav-v.cov);return{n,ann,pv,need,add:extra}};
const L=x=>(x/1e5).toFixed(2)+' L';
const el=EL({inc:80000,oth:0,emi:0,exp:30000,sv:20,r:9,y:20,foir:50});
console.log('EL: comfortable',L(el.L),'safe EMI',Math.round(el.e),'bank',L(el.Lb),'bankEMI',el.bankE,'comfE',el.comfE);
const rb=RB({price:8000000,dp:20,r:8.75,y:20,rent:25000,ri:5,app:5,inv:10,cost:7,mt:1,h:15});
console.log('RB: buy',L(rb.nb),'rent',L(rb.nr),'emi',Math.round(rb.e),'be',rb.be, 'day1',L(rb.dp+rb.buy));
const ef=EF({ess:30000,emi:0,dep:1,job:1,ins:1,sav:50000,mon:10000,r:6.5});console.log('EF',ef.mo,'months',L(ef.T),'gap',L(ef.gap),'n',ef.n.toFixed(1));
const ln=LNd({age:28,ret:60,inc:960000,exp:70,loans:0,goals:2500000,sav:500000,cov:0,rate:8,infl:6});console.log('LI need',L(ln.need),'add',L(ln.add));
const pi=PI({bal:3000000,r:9,rem:15,ex:10000,ret:11,tax:12.5});console.log('PI A',L(pi.A),'B',L(pi.B),'saved',L(pi.saved));
const out={el:{L:el.L,Lb:el.Lb,e:el.e,bankE:el.bankE,ratio:(0+el.e)/80000},flatEmi:pmt(6400000,8.75/1200,240),rb:{nb:rb.nb,nr:rb.nr,ser:rb.ser.map(([y,b,r])=>[y,Math.round(b),Math.round(r)])},ef:{mo:ef.mo,T:ef.T},ln:{need:ln.need,add:ln.add,pv:ln.pv}};
require('fs').writeFileSync('src/sitereel/numbers.json',JSON.stringify(out,null,1));console.log(JSON.stringify(out).slice(0,600));
