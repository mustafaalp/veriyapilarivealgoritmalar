(function(){
'use strict';
const examples=['3+4*5/6','(300+23)*(43-21)/(84+7)','(4+8)*(6-5)/((3-2)*(2+2))'];
function build(expr){
 const tokens=expr.match(/\d+(?:\.\d+)?|[A-Za-z_][A-Za-z_0-9]*|[()+*/^\-]/g)||[];
 if(!tokens.length||tokens.length>100||tokens.join('')!==expr.replace(/\s/g,''))throw Error('Geçerli, en fazla 100 token içeren ifade girin.');
 const p={'+':1,'-':1,'*':2,'/':2,'^':3}, stack=[],out=[],frames=[];let expect=true,depth=0;
 const snap=(i,action,msg)=>frames.push({i,action,msg,stack:[...stack],out:[...out]});
 snap(-1,'Başlangıç','Yığıt ve çıktı boş.');
 tokens.forEach((t,i)=>{
 if(t==='('){if(!expect)throw Error('Operatör eksik.');depth++;stack.push(t);snap(i,'PUSH','Açılış parantezi yığıta eklenir.');}
 else if(t===')'){if(expect||!depth)throw Error('Geçersiz kapanış parantezi.');while(stack.at(-1)!=='('){const x=stack.pop();out.push(x);snap(i,'POP',x+' çıktıya aktarılır.');}stack.pop();depth--;snap(i,'POP','Eşleşen açılış parantezi atılır; çıktıya yazılmaz.');expect=false;}
 else if(Object.hasOwn(p,t)){if(expect)throw Error('Operand eksik; unary operatör desteklenmez.');while(stack.length&&stack.at(-1)!=='('&&(p[stack.at(-1)]>p[t]||(p[stack.at(-1)]===p[t]&&t!=='^'))){const x=stack.pop();out.push(x);snap(i,'POP',x+' öncelik / birleşme yönü nedeniyle çıktıya aktarılır.');}stack.push(t);snap(i,'PUSH',t+' yığıta eklenir.');expect=true;}
 else {if(!expect)throw Error('Operandlar arasında operatör eksik.');out.push(t);snap(i,'OUTPUT',t+' doğrudan çıktıya yazılır.');expect=false;}
 });
 if(expect||depth)throw Error('Eksik operand veya kapanış parantezi.');
 while(stack.length){const x=stack.pop();out.push(x);snap(tokens.length,'POP','Girdi bitti: '+x+' çıktıya aktarılır.');}
 snap(tokens.length,'Bitti','Dönüşüm tamamlandı.');return {tokens,frames};
}
if(typeof module!=='undefined')module.exports={build,examples};
if(typeof document==='undefined')return;
const root=document.getElementById('infix-pdf-lab');if(!root)return;
const $=id=>root.querySelector('[data-ip="'+id+'"]');let data,step=0,timer=null;
function stop(){clearInterval(timer);timer=null;$('play').textContent='Oynat';}
function cells(el,values,active=-1){el.replaceChildren();values.forEach((v,i)=>{const s=document.createElement('span');s.className='ip-cell'+(i===active?' ip-active':'');s.textContent=v;el.append(s);});if(!values.length)el.textContent='∅';}
function render(){const f=data.frames[step];cells($('tokens'),data.tokens,f.i);cells($('stack'),f.stack.slice().reverse(),f.stack.length?0:-1);cells($('out'),f.out);$('top').textContent='TOP = '+(f.stack.length-1);$('status').textContent=`${step+1}/${data.frames.length} · ${f.action} — ${f.msg}`;$('range').value=step;$('prev').disabled=step===0;$('next').disabled=step===data.frames.length-1; if($('next').disabled)stop();}
function prepare(){stop();try{const next=build($('input').value);data=next;step=0;$('error').textContent='';$('range').max=data.frames.length-1;render();}catch(e){$('error').textContent=e.message+' Önceki geçerli animasyon korunuyor.';}}
$('example').onchange=()=>{$('input').value=examples[+$('example').value];prepare();};$('prepare').onclick=prepare;$('prev').onclick=()=>{stop();step=Math.max(0,step-1);render();};$('next').onclick=()=>{stop();step=Math.min(data.frames.length-1,step+1);render();};$('reset').onclick=()=>{stop();step=0;render();};$('range').oninput=()=>{stop();step=+$('range').value;render();};$('play').onclick=()=>{if(timer){stop();return;}if(step===data.frames.length-1){step=0;render();}$('play').textContent='Duraklat';timer=setInterval(()=>{step++;render();},+$('speed').value);};$('speed').onchange=()=>{if(timer){stop();$('play').click();}};prepare();
})();
