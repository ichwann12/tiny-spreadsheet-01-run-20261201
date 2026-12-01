import fs from"node:fs";
const{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env;
const[D,Q,T,H,A,U,G]="#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!".split(" ").map(Symbol);
const iE=v=>typeof v==="symbol";
const fn=x=>isFinite(x)?x:U;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let m;
function wb(t){
const cl={},od=[];
function P(s){
const K=/\s*(?:([\d.]+)|("[^"]*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const t=[],S=[],G=[];let i=0;
while(m=K.exec(s))t.push(m)
const o=v=>t[i]?.[5]===v;
const b=(n,x)=>()=>{let a=n();while(x.includes(t[i]?.[5])){const k=t[i++][5],r=n(),p=a;a=()=>bn(k,p(),r())}return a};
const p=()=>{const q=t[i++];
if(q[1])return()=>+q[1];
if(q[2])return()=>q[2].slice(1,-1);
if(q[3]){const[a,c]=q[3].replace(/\$/g,"").split(":").map(z=>[z.charCodeAt(0)&31,+z.slice(1)]);
if(!c){S.push(a);const f=()=>gt(a[0],a[1]);return f.q=a.concat(a),f}
const w=[Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])];G.push(w);const f=()=>Q;return f.q=w,f}
if(q[4]){const w=q[4].toUpperCase();
if(o("(")){i++;const a=[];while(!o(")")){a.push(C());if(o(","))i++;else break}if(!o(")"))throw 0;i++;return()=>{try{return F[w]?F[w](a):H}catch(e){return Q}}}
return()=>({TRUE:true,FALSE:false})[w]??H}
if(q[5]==="("){const v=C();if(!o(")"))throw 0;i++;return v}throw 0};
const pu=()=>{let a;if(o("-")||o("+")){const w=t[i++][5],x=pu();a=w==="+"?x:()=>bn("-",0,x())}else a=p();while(o("%")){i++;const k=a;a=()=>bn("/",k(),100)}return a};
const C=b(b(b(b(b(pu,"^"),"*/"),"+-"),"&"),"<>=<=>");
const r=C();if(t[i])throw 0;return r.s=S,r.g=G,r}
for(const l of t.split("\n")){if(!l)continue;const[f,s]=l.split("\t"),x={c:f.charCodeAt(0)&31,r:+f.slice(1)};
if(s[0]==="="){x.a=P(s.slice(1));od.push(f)}else x.v=s[0]==="'"?s.slice(1):s==="TRUE"?true:s==="FALSE"?false:+s==s&&s?+s:s;
cl[x.r*32+x.c]=x}
const fs=Object.values(cl).filter(x=>x.a);
for(const f of fs){const o=[];for(const q of f.a.s){const x=cl[q[1]*32+q[0]];if(x&&x.a)o.push(x)}for(const q of f.a.g)for(const x of fs)if(x.c>=q[0]&&x.c<=q[2]&&x.r>=q[1]&&x.r<=q[3])o.push(x);f.d=o}
const ci=new Set();
for(const f of fs){const s=[f],q=[...f.d];let h=0;while(q.length){const w=q.pop();if(w===f){h=1;break}if(s.includes(w))continue;s.push(w);q.push(...w.d)}if(h)ci.add(f)}
const gt=(c,r)=>{const x=cl[r*32+c];return x==null?null:x.a==null?x.v:ci.has(x)?G:x.v??(x.v=x.a()??0)};
const tN=v=>typeof v==="number"?v:v==null?0:iE(v)?v:typeof v==="boolean"?+v:(m=NR.exec(v))===null?Q:m[2]?+m[1]/100:+m[1];
const tT=v=>typeof v==="string"?v:v==null?"":iE(v)?v:typeof v==="boolean"?(v?"TRUE":"FALSE"):""+(+v.toPrecision(15));
const tB=v=>typeof v==="boolean"?v:iE(v)?v:v==null?false:typeof v==="number"?v!==0:({TRUE:true,FALSE:false})[v.toUpperCase()]??Q;
const rk=v=>({number:0,string:1}[typeof v]??2);
const nz=(v,w)=>v==null?[0,"",false][rk(w)]:v;
const od2=(a,b)=>{const x=rk(a=nz(a,b)),y=rk(b=nz(b,a));if(x!==y)return x-y;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:+(a>b)};
const cO=(q,w)=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=(w||q[2]);c++)o.push(gt(c,r));return o};
const ns=a=>{const o=[];for(const n of a)for(const v of n.q?cO(n.q):[tN(n())]){if(iE(v))return v;if(typeof v==="number")o.push(v)}return o};
const lk=(v,l,t)=>{let f=-1;const y=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x==null||iE(x)||rk(x)!==y)continue;const o=od2(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const W2=a=>{const v=tN(a());return iE(v)?v:v|0};
const sm=x=>fn(x.reduce((s,v)=>s+v,0));
const ag=(a,h)=>{const x=ns(a);if(iE(x))return x;let m=x.length?x[0]:0;for(const v of x)if(h?v>m:v<m)m=v;return m};
const sd=(a,l)=>{if(a[l===2?1:2])return Q;const t=tT(a[0]());if(iE(t))return t;if(l===2)return t.length;const n=a[1]?W2(a[1]):1;if(iE(n))return n;if(n<0)return Q;return l?t.slice(0,n):t.slice(-n||t.length)};
const pt=(a,k)=>{let n=tN(a[0]());if(iE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const F={SUM:a=>{const x=ns(a);return iE(x)?x:sm(x)},AVERAGE:a=>{const x=ns(a);if(iE(x))return x;if(!x.length)return D;return fn(sm(x)/x.length)},MIN:a=>ag(a,0),MAX:a=>ag(a,1),COUNT:a=>{let n=0;for(const x of a){const q=x.q;for(const v of q?cO(q):[x()]){if(typeof v==="number")n++;else if(!q&&v!=null){const y=tN(v);if(typeof y==="number")n++}}}return n},IF:a=>{const c=tB(a[0]());if(iE(c))return c;if(c)return a[1]();return a[2]?a[2]():false},VLOOKUP:a=>{const v=a[0]();if(iE(v))return v;if(v==null)return A;const q=a[1].q;if(!q)return Q;const c=W2(a[2]);if(iE(c))return c;const p=a[3]?tB(a[3]()):true;if(iE(p))return p;if(c<1||c>q[2]-q[0]+1)return c<1?Q:T;const k=lk(v,cO(q,q[0]),p?1:0);if(k<0)return A;return gt(q[0]+c-1,q[1]+k)},INDEX:a=>{const q=a[0].q;if(!q)return Q;let r=W2(a[1]);if(iE(r))return r;let c=a[2]?W2(a[2]):1;if(iE(c))return c;if(!a[2]&&q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return Q;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return T;return gt(q[0]+c-1,q[1]+r-1)},MATCH:a=>{const v=a[0]();if(iE(v))return v;if(v==null)return A;const q=a[1].q;if(!q)return Q;let t=1;if(a[2]){t=W2(a[2]);if(iE(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return A;const k=lk(v,cO(q),t);return k<0?A:k+1},CONCAT:a=>{let s="";for(const x of a){const q=x.q;for(const v of q?cO(q):[x()]){const t=tT(v);if(iE(t))return t;s+=t}}return s},LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>sd(a,2),DATE:a=>{const p=a.map(W2);const z=p.find(iE);if(z)return z;const[y,m,d]=p;if(y<1900||y>9999)return U;const n=y*12+(m-1),w=n/12|0,s=(w<100||w>9999?NaN:Date.UTC(w,n%12,1)/864e5+25569)+(d-1);return s<61||s>2958465||s!==s?U:s},YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bn(o,a,b){
if(o==="&"){const s=tT(a),t=iE(s)?s:tT(b);return iE(t)?t:s+t}
if("<=>=".includes(o[0])){if(iE(a))return a;if(iE(b))return b;const x=od2(a,b);return{"=":x===0,"<>":x!==0,"<":x<0,">":x>0,"<=":x<=0,">=":x>=0}[o]}
const x=tN(a);if(iE(x))return x;const y=tN(b);if(iE(y))return y;
if(o!=="^")return o==="/"?y===0?D:fn(x/y):fn(o==="+"?x+y:o==="-"?x-y:x*y);
if(x===0)return y===0?U:y<0?D:0;return fn(x**y)}
const fm=v=>iE(v)?v.description:typeof v==="boolean"?v?"TRUE":"FALSE":typeof v==="string"?JSON.stringify(v):v==null?"0":v||0;
return od.map(r=>r+"\t"+fm(gt(r.charCodeAt(0)&31,+r.slice(1)))+"\n").join("")}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+"/"+id,{recursive:!0});fs.writeFileSync(O+"/"+id+"/values.txt",wb(fs.readFileSync(I+"/"+id+"/workbook.txt","utf8")))}
