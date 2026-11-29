/* الحالة وقاعدة البيانات المحلية (localStorage) */
var KEY='karoti-db-v2';

function seed(){
  var stock={};P.forEach(function(p){stock[p.id]=p.stock});
  var now=Date.now(),H=36e5;
  function mk(seq,ago,contact,method,items){
    var its=items.map(function(t){stock[t[0]]=Math.max(0,stock[t[0]]-t[2]);var codes=[];for(var i=0;i<t[2];i++)codes.push(genCode());return{pid:t[0],di:t[1],qty:t[2],codes:codes}});
    var total=its.reduce(function(s,i){return s+byId(i.pid).d[i.di].p*i.qty},0);
    return{id:'K-'+seq,ts:now-ago*H,contact:contact,method:method,items:its,total:total,demo:true,uid:'demo'};
  }
  return{v:2,users:[],session:null,seq:1004,stock:stock,orders:[
    mk(1003,2,'0910000000','wallet',[['libyana',2,2]]),
    mk(1002,26,'0920000000','card',[['googleplay',1,1],['pubg',0,1]]),
    mk(1001,50,'example@email.com','bank',[['netflix',0,1]])]};
}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===2&&s.orders&&s.stock&&s.users)return s}catch(e){}return seed()}
var DB=load();
if(DB.prods){P.length=0;DB.prods.forEach(function(p){P.push(p)})}
P.forEach(function(p){if(p.sub==='App Store و iTunes')p.sub='App Store · iTunes';if(p.sub==='PSN بطاقة رصيد')p.sub='بطاقة رصيد PSN'});
function applyAnn(){var a=document.querySelector('.annc');if(a&&DB.ann)a.textContent=DB.ann}applyAnn();
/* حساب مدير المنصة: يُنشأ تلقائياً، وكلمة مروره محفوظة كبصمة PBKDF2 فقط */
function ensureAdmin(){var A={id:'admin',name:'مدير المنصة',contact:'admin',role:'admin',salt:'7ef989e2bd11a4b99328d3d0',hash:'36649f48a6c2dc9ebb0dc598c4c1e5d753f05339aa0dc023fca623f48360b4b8',hashW:'x301173435',wallet:0,cart:[]};var u=DB.users.filter(function(x){return x.id==='admin'})[0];if(!u){DB.users=DB.users.filter(function(x){return x.contact!=='admin'});DB.users.push(A)}else if(u.salt==='d1bb0750f63c54d633615bba'){u.contact=A.contact;u.salt=A.salt;u.hash=A.hash;u.hashW=A.hashW}else return;try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}}
ensureAdmin();
function save(){try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}}
function me(){for(var i=0;i<DB.users.length;i++)if(DB.users[i].id===DB.session)return DB.users[i];return null}
/* S exposes the signed-in user's cart and wallet plus the shared stock and orders */
var S={};
Object.defineProperties(S,{
  cart:{get:function(){return me().cart},set:function(v){me().cart=v}},
  wallet:{get:function(){return me().wallet},set:function(v){me().wallet=v}},
  stock:{get:function(){return DB.stock}},
  orders:{get:function(){return DB.orders}},
  seq:{get:function(){return DB.seq},set:function(v){DB.seq=v}}
});

var ui={cat:'all',q:'',sheet:null,method:'wallet',contact:'',err:'',payErr:'',revealed:{}};
var $=function(s){return document.querySelector(s)};
var app=$('#app'),sheet=$('#sheet'),sheetCard=$('#sheetCard'),drawer=$('#drawer'),drawerCard=$('#drawerCard');
