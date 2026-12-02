import*as f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,E=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const e=v=>v&&v.e;
const K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const P=s=>{let t=[],m,i=0,R=[];K.lastIndex=0;while(K.lastIndex<s.length&&(m=K.exec(s)))t.push(m);const o=v=>t[i]?.[5]===v,B=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a},q=()=>{let T=t[i++];if(T[1])return['l',+T[1]];if(T[2])return['l',T[2].slice(1,-1).replaceAll('""','"')];if(T[3]){let[p,y=p]=T[3].replaceAll('$','').split(':').map(at),r={a:Math.min(p[0],y[0]),b:Math.min(p[1],y[1]),c:Math.max(p[0],y[0]),d:Math.max(p[1],y[1])};R.push(r);return['g',r,p===y]}if(T[4]){let w=T[4].toUpperCase(),a=[];if(!o('('))return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['x'];for(i++;!o(')');o(',')&&i++)a.push(C());i++;return['f',w,a]}let v=C();i++;return v},p=()=>{let a=o('-')||o('+')?['u',t[i++][5],p()]:q();for(;o('%');i++)a=['p',0,a];return a},C=B(B(B(B(B(p,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return[C(),R]};
const D=(y,m,d)=>Date.UTC(y,m-1,d)/864e5;
const G=-25569;
function W(s){let M=new Map(),Y=[];for(let l of s.split('\n')){if(!l)continue;let[r,c]=l.split('\t'),[a,b]=at(r),x={c:a,r:b};if(c[0]==='='){let z=P(c.slice(1));x.a=z[0],x.q=z[1],Y.push(r)}else x.v=c[0]==="'"?c.slice(1):c==='TRUE'?true:c==='FALSE'?false:c!==''&&+c==c?+c:c;M.set(b*32+a,x)}
let F=[...M.values()].filter(x=>x.a);
const d=f=>{let o=[];for(let q of f.q)for(let g of F)if(g.c>=q.a&&g.c<=q.c&&g.r>=q.b&&g.r<=q.d)o.push(g);return o};
const y=(f,s,t)=>{for(let w of d(f))if(w===t||!s.has(w)&&s.add(w)&&y(w,s,t))return 1;return 0};
let X=new Set();for(let f of F)if(y(f,new Set(),f))X.add(f);
const g=(c,r)=>{let x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(X.has(x))return E[6];if(x.v===undefined)x.v=v(x.a)??0;return x.v};
const N=v=>{if(v===+v)return v;if(v===null)return 0;if(e(v))return v;if(v===!!v)return v?1:0;let m=/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)(%?)$/.exec(v.trim());return m===null?E[1]:m[2]==='%'?+m[1]/100:+m[1]};
const T=v=>{if(v===''+v)return v;if(v===null)return'';if(e(v))return v;if(v===!!v)return v?'TRUE':'FALSE';return String(+v.toPrecision(15))};
const B=v=>{if(v===!!v)return v;if(e(v))return v;if(v===null)return false;if(v===+v)return v!==0;let u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:E[1]};
const k=v=>v===+v?0:v===''+v?1:2;
const z=(v,t)=>v===null?(t?t==1?'':false:0):v;
const w=(a,b)=>{a=z(a,k(b));b=z(b,k(a));let x=k(a),y=k(b);if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const j=n=>n[0]==='g'?n[1]:null;
const A=q=>{let o=[];for(let r=q.b;r<=q.d;r++)for(let c=q.a;c<=q.c;c++)o.push(g(c,r));return o};
const n=a=>{let o=[];for(let x of a){let q=j(x);if(q)for(let v of A(q)){if(e(v))return v;if(v===+v)o.push(v)}else{let z=N(v(x));if(e(z))return z;o.push(z)}}return o};
const L=(v,l,t)=>{let f=-1;for(let[x,z]of l.entries()){if(z===null||e(z)||k(z)!==k(v))continue;let o=w(z,v);if(t===0){if(o===0)return x}else if(t===1?o<=0:o>=0)f=x;else break}return f};
const Z=v=>e(v)?v:Math.trunc(v);
const f=x=>isFinite(x)?x:E[5];
const t=(a,l,h)=>a.length>=l&&a.length<=h;
const S=(a,l)=>{if(!t(a,1,2))return E[1];let x=T(v(a[0]));if(e(x))return x;let m=a.length===2?Z(N(v(a[1]))):1;if(e(m))return m;if(m<0)return E[1];return l?x.slice(0,m):m===0?'':x.slice(-m)};
const Q=(a,k)=>{if(!t(a,1,1))return E[1];let m=N(v(a[0]));if(e(m))return m;m=Z(m);if(m<61||m>2958465)return E[5];let d=new Date((m+G)*864e5);return d.toISOString().slice(0,10).split('-').map(Number)[k]};
const sm=(a,d)=>{let x=n(a);if(e(x))return x;if(d&&!x.length)return E[0];let s=x.reduce((a,b)=>a+b,0);return f(d?s/x.length:s)};
const ex=(a,h)=>{let x=n(a);if(e(x))return x;return x.reduce((m,v)=>h?Math.max(m,v):Math.min(m,v),x[0]??0)};
const lk=(a,l,h)=>{if(!t(a,l,h))return E[1];let x=v(a[0]);if(e(x))return x;if(x===null)return E[4];let q=j(a[1]);if(!q)return E[1];return[x,q]};
const U={SUM:a=>sm(a,0),AVERAGE:a=>sm(a,1),MIN:a=>ex(a,0),MAX:a=>ex(a,1),COUNT:a=>{let m=0;for(let x of a){let q=j(x);if(q){for(let v of A(q))if(v===+v)m++;continue}let z=v(x);if(z===+z)m++;else if(z===!!z||(z===''+z&&!e(N(z))))m++}return m},IF:a=>{if(!t(a,2,3))return E[1];let c=B(v(a[0]));if(e(c))return c;return c?v(a[1]):a.length===3?v(a[2]):false},VLOOKUP:a=>{let r=lk(a,3,4);if(e(r))return r;let[x,q]=r;let c=Z(N(v(a[2])));if(e(c))return c;let p=a.length===4?B(v(a[3])):true;if(e(p))return p;if(c<1)return E[1];if(c>q.c-q.a+1)return E[2];let s=L(x,A({...q,c:q.a}),p?1:0);if(s<0)return E[4];return g(q.a+c-1,q.b+s)},INDEX:a=>{if(!t(a,2,3))return E[1];let q=j(a[0]);if(!q)return E[1];let r=Z(N(v(a[1])));if(e(r))return r;let c=1;if(a.length===3){c=Z(N(v(a[2])));if(e(c))return c}else if(q.b===q.d&&q.c>q.a)c=r,r=1;if(r<1||c<1)return E[1];if(r>q.d-q.b+1||c>q.c-q.a+1)return E[2];return g(q.a+c-1,q.b+r-1)},MATCH:a=>{let r=lk(a,2,3);if(e(r))return r;let[x,q]=r;let z=1;if(a.length===3){z=Z(N(v(a[2])));if(e(z))return z;z=Math.sign(z)}if(q.b!==q.d&&q.a!==q.c)return E[4];let s=L(x,A(q),z);return s<0?E[4]:s+1},CONCAT:a=>{let s='';for(let x of a){let q=j(x);for(let z of q?A(q):[v(x)]){let y=T(z);if(e(y))return y;s+=y}}return s},LEFT:a=>S(a,1),RIGHT:a=>S(a,0),LEN:a=>{if(!t(a,1,1))return E[1];let x=T(v(a[0]));return e(x)?x:x.length},DATE:a=>{if(!t(a,3,3))return E[1];let p=[];for(let x of a){let z=Z(N(v(x)));if(e(z))return z;p.push(z)}let[y,m,d]=p;if(y<1900||y>9999)return E[5];let s=D(y,m,d)-G;if(!(s>=61&&s<=2958465))return E[5];return s},YEAR:a=>Q(a,0),MONTH:a=>Q(a,1),DAY:a=>Q(a,2)};
function b(o,a,c){if('=<>'.includes(o[0])){if(e(a))return a;if(e(c))return c;let x=w(a,c);return o==='='?x===0:o==='<>'?x!==0:o==='<'?x<0:o==='>'?x>0:o==='<='?x<=0:x>=0}if(o==='&'){let s=T(a);if(e(s))return s;let z=T(c);return e(z)?z:s+z}let x=N(a);if(e(x))return x;let y=N(c);if(e(y))return y;if(o==='/')return y===0?E[0]:f(x/y);if(o==='^'){if(x===0&&y===0)return E[5];if(x===0&&y<0)return E[0];let p=Math.pow(x,y);return p!==p?E[5]:f(p)}return f(o==='+'?x+y:o==='-'?x-y:x*y)}
function v(n){switch(n[0]){case'l':return n[1];case'g':return n[2]?g(n[1].a,n[1].b):E[1];case'x':return E[3];case'u':{let x=v(n[2]);if(n[1]==='+')return x;let z=N(x);return e(z)?z:z===0?0:-z}case'p':{let x=N(v(n[2]));return e(x)?x:x/100}case'f':{let F=U[n[1]];return F?F(n[2]):E[3]}default:return b(n[1],v(n[2]),v(n[3]))}}
const H=v=>v===''+v?JSON.stringify(v):v===!!v?(v?'TRUE':'FALSE'):e(v)?v.e:String(v);
return Y.map(r=>{let[c,a]=at(r);return r+'\t'+H(g(c,a))+'\n'}).join('')}
for(let d of f.readdirSync(I).sort()){let p=O+'/'+d;f.mkdirSync(p,{recursive:true});f.writeFileSync(p+'/values.txt',W(f.readFileSync(I+'/'+d+'/workbook.txt','utf8')))}
