import{mkdirSync as mk,readFileSync as rf,writeFileSync as wf}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),ie=v=>v&&typeof v=='object'&&typeof v.e=='string',fl=Math.floor;
const dy=(y,m,d)=>new Date(0).setUTCFullYear(y,m-1,d)/864e5;
const EP=dy(1899,12,30),V=E('#VALUE!'),D=E('#DIV/0!'),R=E('#REF!'),N=E('#NAME?'),A=E('#N/A'),U=E('#NUM!'),C=E('#CIRC!');
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
function parse(s,q){const t=[...s.matchAll(TK)];let i=0;
const op=v=>t[i]?.[5]===v,bn=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a};
const pr=()=>{const x=t[i++];if(x[1]||x[2])return['l',x[1]?+x[1]:x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[p,r=p]=x[3].replaceAll('$','').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]);const g={c1:Math.min(p[0],r[0]),r1:Math.min(p[1],r[1]),c2:Math.max(p[0],r[0]),r2:Math.max(p[1],r[1])};q.push(g);return['g',g,p===r]}
if(x[4]){const w=x[4].toUpperCase();if(op('(')){i++;const a=[];if(!op(')')){a.push(cm());while(op(',')){i++;a.push(cm())}}i++;return['f',w,a]}return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['l',N]}
const e=cm();i++;return e};
const un=()=>{let a=op('-')||op('+')?['n',t[i++][5],un()]:pr();for(;op('%');i++)a=['p',a];return a},cm=bn(bn(bn(bn(bn(un,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return cm()}
function wb(text){const S=new Map(),o=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r,ref};
if(s[0]==='='){x.a=parse(s.slice(1),x.q=[]);x.f=1;o.push(x)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;S.set(r*32+c,x)}
const cc=new Set();
const dp=f=>{const t=new Set();for(const q of f.q)for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++){const g=S.get(r*32+c);if(g&&g.f)t.add(g)}return t};
for(const f of S.values()){if(!f.f)continue;const sn=new Set(),st=[...dp(f)];while(st.length){const w=st.pop();if(sn.has(w))continue;sn.add(w);if(w===f){cc.add(f);break}for(const u of dp(w))st.push(u)}}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(ie(v))return v;if(typeof v==='boolean')return v?1:0;const m=NR.exec(v);return m?m[2]?+m[1]/100:+m[1]:V};
const tt=v=>{if(typeof v==='string')return v;if(v===null)return'';if(ie(v))return v;if(typeof v==='boolean')return v?'TRUE':'FALSE';return''+ +v.toPrecision(15)};
const tb=v=>{if(typeof v==='boolean')return v;if(ie(v))return v;if(v===null)return false;if(typeof v==='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:V};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const bl=(v,t)=>v===null?(typeof t==='number'?0:typeof t==='string'?'':false):v;
const o2=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a<b?-1:a>b?1:0};
const fi=x=>Number.isFinite(x)?x:U;
const vl=(c,r)=>{const x=S.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(cc.has(x))return C;if(x.v===undefined)x.v=ev(x.a)??0;return x.v};
const ev=n=>{switch(n[0]){
case'l':return n[1];
case'g':return n[2]?vl(n[1].c1,n[1].r1):V;
case'n':{if(n[1]==='+')return ev(n[2]);const x=tn(ev(n[2]));return ie(x)?x:-x}
case'p':{const x=tn(ev(n[1]));return ie(x)?x:x/100}
case'f':{const f=X[n[1]];return f?f(n[2]):N}
default:return bi(n[1],ev(n[2]),ev(n[3]))}};
const bi=(op,a,b)=>{if(op==='&'){const s=tt(a);if(ie(s))return s;const t=tt(b);return ie(t)?t:s+t}
if('<=>'.includes(op[0])){if(ie(a))return a;if(ie(b))return b;const o=o2(a,b);return({'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0})[op]}
const x=tn(a);if(ie(x))return x;const y=tn(b);if(ie(y))return y;
if(op==='^'){if(x===0&&y===0)return U;if(x===0&&y<0)return D;const p=x**y;return Number.isNaN(p)?U:fi(p)}
return op==='/'?y===0?D:fi(x/y):fi(op==='+'?x+y:op==='-'?x-y:x*y)};
const rc=n=>n[0]==='g'?n[1]:null;
const cs=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(vl(c,r));return o};
const ns=a=>{const o=[];for(const n of a){const q=rc(n);for(const v of q?cs(q):[tn(ev(n))]){if(ie(v))return v;if(!q||typeof v==='number')o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||ie(x)||rk(x)!==rk(v))continue;const o=o2(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const hn=a=>{const v=tn(ev(a));return ie(v)?v:Math.trunc(v)},ct=(a,l,h)=>a.length>=l&&a.length<=h;
const ag=a=>{const x=ns(a);if(ie(x))return x;let s=0;for(const v of x)s+=v;return[s,x.length]};
const ex=(a,h)=>{const x=ns(a);if(ie(x))return x;let m=x.length?x[0]:0;for(const v of x)if(h?v>m:v<m)m=v;return m};
const X={
SUM:a=>{const r=ag(a);return ie(r)?r:fi(r[0])},
AVERAGE:a=>{const r=ag(a);return ie(r)?r:r[1]?fi(r[0]/r[1]):D},
MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const q0 of a){const q=rc(q0);if(q){for(const v of cs(q))if(typeof v==='number')n++;continue}const v=ev(q0);if(typeof v==='number')n++;else if(typeof v!=='object'&&!ie(tn(v)))n++}return n},
IF:a=>{if(!ct(a,2,3))return V;const c=tb(ev(a[0]));if(ie(c))return c;if(c)return ev(a[1]);return a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(!ct(a,3,4))return V;const v=ev(a[0]);if(ie(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;const col=hn(a[2]);if(ie(col))return col;const ap=a.length===4?tb(ev(a[3])):true;if(ie(ap))return ap;if(col<1)return V;if(col>q.c2-q.c1+1)return R;const k=lk(v,cs({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),ap?1:0);if(k<0)return A;return vl(q.c1+col-1,q.r1+k)},
INDEX:a=>{if(!ct(a,2,3))return V;const q=rc(a[0]);if(!q)return V;let row=hn(a[1]);if(ie(row))return row;let col=1;if(a.length===3){col=hn(a[2]);if(ie(col))return col}else if(q.r1===q.r2&&q.c2>q.c1){col=row;row=1}if(row<1||col<1)return V;if(row>q.r2-q.r1+1||col>q.c2-q.c1+1)return R;return vl(q.c1+col-1,q.r1+row-1)},
MATCH:a=>{if(!ct(a,2,3))return V;const v=ev(a[0]);if(ie(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length===3){t=hn(a[2]);if(ie(t))return t;t=Math.sign(t)}if(q.r1!==q.r2&&q.c1!==q.c2)return A;const k=lk(v,cs(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?cs(q):[ev(n)]){const t=tt(v);if(ie(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!ct(a,1,1))return V;const t=tt(ev(a[0]));return ie(t)?t:t.length},
DATE:a=>{if(!ct(a,3,3))return V;const p=[];for(const n of a){const x=hn(n);if(ie(x))return x;p.push(x)}const[y,m,d]=p;if(y<1900||y>9999)return U;const mo=y*12+(m-1),yy=fl(mo/12),s=dy(yy,mo-yy*12+1,1)+(d-1)-EP;return s>=61&&s<=2958465?s:U},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2),
};
function sd(a,l){if(!ct(a,1,2))return V;const t=tt(ev(a[0]));if(ie(t))return t;const n=a.length===2?hn(a[1]):1;if(ie(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)}
function pt(a,k){if(!ct(a,1,1))return V;let n=tn(ev(a[0]));if(ie(n))return n;n=fl(n);if(n<61||n>2958465)return U;const t=new Date((n+EP)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]}
const fm=v=>ie(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+v;
return o.map(x=>x.ref+'\t'+fm(vl(x.c,x.r))+'\n').join('');
}
for(let k=1;k<11;k++){const id='i'+String(1000+k).slice(1),p=O+'/'+id;mk(p,{recursive:true});wf(p+'/values.txt',wb(rf(I+'/'+id+'/workbook.txt','utf8')))}
