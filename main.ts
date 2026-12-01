import{readFileSync as a,writeFileSync as b,mkdirSync as c}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const L=Math.floor;
const[D,V,R,M,A,U,G]='#DIV/0!|#VALUE!|#REF!|#NAME?|#N/A|#NUM!|#CIRC!'.split('|').map(e=>({e}));
const k=v=>v&&v.e;
const f=x=>Number.isFinite(x)?x:U;
const w=v=>k(v)?v:Math.trunc(v);
let m,u;
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v==null?0:k(v)?v:typeof v=='boolean'?+v:(m=NR.exec(v))?(m[2]?m[1]/100:+m[1]):V;
const T=v=>typeof v=='string'?v:v==null?'':k(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const B=v=>typeof v=='boolean'?v:k(v)?v:v==null?false:typeof v=='number'?v!==0:(u=v.toUpperCase())=='TRUE'?true:u=='FALSE'?false:V;
const Y=v=>v===+v?0:typeof v=='string'?1:2;
const J=(v,o)=>v==null?[0,'',false][Y(o)]:v;
function z(a,b){a=J(a,b);b=J(b,a);const x=Y(a),y=Y(b);if(x!=y)return(x>y)-(x<y);if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)}
function P(y,mo,d){y-=mo<3;const e=L(y/400),o=y-e*400;return e*146097+o*365+L(o/4)-L(o/100)+L((153*(mo+(mo>2?-3:9))+2)/5)+d-1-719468}
function S(z){z+=719468;const e=L(z/146097),o=z-e*146097,y=L((o-L(o/1460)+L(o/36524)-L(o/146096))/365),dy=o-(365*y+L(y/4)-L(y/100)),mp=L((5*dy+2)/153),d=dy-L((153*mp+2)/5)+1,mo=mp+(mp<10?3:-9);return[y+e*400+(mo<=2?1:0),mo,d]}
const H=-25569;
const X=/(?:(\d+(?:\.\d+)?)|("[^"]*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const LV='=<> & +- */ ^'.split(' ');
const AR={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
function pa(s){const t=[];for(const m of s.matchAll(X)){const j=m[1]?1:m[2]?2:m[3]?3:m[4]?4:5;t.push([j,m[j]])}let i=0;const th=()=>{throw 0},io=v=>t[i]&&t[i][0]==5&&t[i][1]==v,rc=q=>[q.charCodeAt(0)-64,+q.slice(1)];function ex(l){let a=l>4?up():ex(l+1),q;while(l<5&&(q=t[i])&&q[0]==5&&LV[l].includes(q[1][0])){i++;a=[3,q[1],a,ex(l+1)]}return a}function pr(){const q=t[i++];if(!q)th();if(q[0]<3)return[0,q[0]==1?+q[1]:q[1].slice(1,-1)];if(q[0]==3){const s=q[1].replaceAll('$','').split(':'),A=rc(s[0]);if(s.length==1)return[1,...A,...A];const B=rc(s[1]);return[2,Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])]}if(q[0]==4){const w=q[1].toUpperCase();if(io('(')){i++;const a=[];if(!io(')')){a.push(ex(0));while(io(',')){i++;a.push(ex(0))}}if(!io(')'))th();i++;return[6,w,a]}if(w=='TRUE'||w=='FALSE')return[0,w[0]=='T'];return[7,w]}if(q[1]=='('){const e=ex(0);if(!io(')'))th();i++;return e}th()}function up(){let a;if(io('-')||io('+'))a=[4,t[i++][1],up()];else a=pr();while(io('%'))i++,a=[5,a];return a}const r=ex(0);if(i<t.length)th();return r}
let AT;
function cv(c,r){const x=AT[r*32+c];if(!x)return null;if(!x.ast)return x.v;if(x.circ)return G;return x.v??(x.v=ev(x.ast)??0)}
const rc=n=>n[0]&&n[0]<3?n.slice(1):null;
function cf(q){const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o}
function nu(a){const o=[];for(const g of a){const q=rc(g);for(const v of q?cf(q):[N(ev(g))]){if(k(v))return v;typeof v=='number'&&o.push(v)}}return o}
function lk(v,l,t){let f=-1;for(const[j,x]of l.entries()){if(x==null||k(x)||Y(x)!=Y(v))continue;const o=z(x,v);if(!t){if(!o)return j}else if(t>0?o<=0:o>=0)f=j;else break}return f}
const wn=g=>w(N(ev(g)));
function si(a,l){const t=T(ev(a[0]));if(k(t))return t;const n=a[1]?wn(a[1]):1;if(k(n))return n;if(n<0)return V;return l?t.slice(0,n):t.slice(-n||9e9)}
function pt(a,j){const n=wn(a[0]);if(k(n))return n;if(n<61||n>2958465)return U;return S(n+H)[j]}
const sm=a=>a.reduce((s,v)=>s+v,0);
const mm=(a,s)=>{const x=nu(a);return k(x)?x:x.reduce((m,v)=>(v-m)*s>0?v:m,x[0]||0)};
const vr=a=>{const v=ev(a[0]);if(k(v))return v;if(v==null)return A;const q=rc(a[1]);if(!q)return V;return[q,v]};
const F={
SUM(a){const x=nu(a);return k(x)?x:f(sm(x))},
AVERAGE(a){const x=nu(a);return k(x)?x:x.length?f(sm(x)/x.length):D},
MIN(a){return mm(a,-1)},
MAX(a){return mm(a,1)},
COUNT(a){let n=0;for(const g of a){const q=rc(g);if(q){for(const v of cf(q))typeof v=='number'&&n++}else{const v=ev(g);v!=null&&typeof v!='object'&&!(typeof v=='string'&&k(N(v)))&&n++}}return n},
IF(a){const c=B(ev(a[0]));if(k(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP(a){const r=vr(a);if(k(r))return r;const q=r[0],v=r[1],c=wn(a[2]);if(k(c))return c;const p=a[3]?B(ev(a[3])):true;if(k(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return R;const j=lk(v,cf([q[0],q[1],q[0],q[3]]),p?1:0);if(j<0)return A;return cv(q[0]+c-1,q[1]+j)},
INDEX(a){const q=rc(a[0]);if(!q)return V;let r=wn(a[1]);if(k(r))return r;let c=1;if(a[2]){c=wn(a[2]);if(k(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return cv(q[0]+c-1,q[1]+r-1)},
MATCH(a){const r=vr(a);if(k(r))return r;const q=r[0],v=r[1];let t=1;if(a[2]){t=wn(a[2]);if(k(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return A;const j=lk(v,cf(q),t);return j<0?A:j+1},
CONCAT(a){let s='';for(const g of a){const q=rc(g);for(const v of q?cf(q):[ev(g)]){const t=T(v);if(k(t))return t;s+=t}}return s},
LEFT(a){return si(a,1)},
RIGHT(a){return si(a,0)},
LEN(a){const t=T(ev(a[0]));return k(t)?t:t.length},
DATE(a){const p=a.map(wn);for(const x of p)if(k(x))return x;const[y,m,d]=p;if(y<1900||y>9999)return U;const e=y+L((m-1)/12),s=P(e,m-(e-y)*12,d)-H;if(s<61||s>2958465)return U;return s},
YEAR(a){return pt(a,0)},
MONTH(a){return pt(a,1)},
DAY(a){return pt(a,2)}};
const E=[n=>n[1],n=>cv(n[1],n[2]),n=>V,n=>{const a=ev(n[2]);if(k(a))return a;const b=ev(n[3]),o=n[1];if(o=='&'){const t=T(b);return k(t)?t:T(a)+t}if('<=>'.includes(o[0])){if(k(b))return b;const c=z(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}const x=N(a);if(k(x))return x;const y=N(b);if(k(y))return y;if(o=='/')return y?f(x/y):D;if(o=='^')return x?f(x**y):y?y<0?D:0:U;return f(o=='+'?x+y:o=='-'?x-y:x*y)},n=>{const v=ev(n[2]);return n[1]=='+'?v:(m=N(v),k(m)?m:-m||0)},n=>{const x=N(ev(n[1]));return k(x)?x:x/100},n=>{if(!F[n[1]])return M;const g=AR[n[1]];if(g&&(n[2].length<(g/10|0)||n[2].length>g%10))return V;return F[n[1]](n[2])},n=>M];
const ev=n=>E[n[0]](n);
const fm=v=>k(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+(v??0);
const co=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
function so(t){AT={};const fs=[];function wk(n,cb){if(n[0]==1){const g=AT[n[2]*32+n[1]];if(g&&g.ast)cb(g)}else if(n[0]==2){for(const g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])cb(g)}else if(n[0]==3){wk(n[2],cb);wk(n[3],cb)}else if(n[0]>3&&n[0]<6)wk(n[6-n[0]],cb);else if(n[0]==6)for(const a of n[2])wk(a,cb)}for(const l of t.split('\n')){if(!l)continue;const[r,c]=l.split('\t'),x={c:r.charCodeAt(0)-64,r:+r.slice(1),ref:r};if(c[0]=='='){try{x.ast=pa(c.slice(1))}catch{x.ast=[7]}fs.push(x)}else x.v=co(c);AT[x.r*32+x.c]=x}for(const x of fs){const e=new Set;let c=false;const r=y=>wk(y.ast,g=>g===x?c=true:e.has(g)||(e.add(g),r(g)));r(x);if(c)x.circ=true}return fs.map(x=>x.ref+'\t'+fm(cv(x.c,x.r))).join('\n')+'\n'}
for(let i=10;i--;){const d='i'+(i<9?'00':'0')+(i+1);let t;try{t=a(I+'/'+d+'/workbook.txt','utf8')}catch{continue}c(O+'/'+d,{recursive:true});b(O+'/'+d+'/values.txt',so(t))}
