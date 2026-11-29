/* دوال مساعدة عامة */
function byId(id){for(var i=0;i<P.length;i++)if(P[i].id===id)return P[i];return null}
var fmt=function(n){return (Math.round(n*100)/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+' د.ل'};
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
function genCode(){var a=new Uint8Array(16);try{crypto.getRandomValues(a)}catch(e){for(var i=0;i<16;i++)a[i]=Math.random()*256}
  return Array.prototype.map.call(a,function(x){return x%10}).join('').replace(/(\d{4})(?=\d)/g,'$1-')}
