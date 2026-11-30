(()=>{'use strict';
const root=document.documentElement,header=document.querySelector('header');
if(!header)return;
const options=[['violet','Текущий'],['sunset','Закат'],['ocean','Океан'],['aurora','Аврора']];
const key='gicowd.gradient';let saved='violet';
try{const value=localStorage.getItem(key);if(options.some(([id])=>id===value))saved=value}catch(_){}
root.dataset.gradient=saved;
const label=document.createElement('label');label.className='palette-control';
const select=document.createElement('select');select.id='gradient-theme';select.setAttribute('aria-label','Цвет градиента');select.title='Цвет градиента';
for(const [value,name] of options){const option=document.createElement('option');option.value=value;option.textContent=name;select.append(option)}
select.value=saved;
select.addEventListener('change',()=>{const value=select.value;if(!options.some(([id])=>id===value))return;root.dataset.gradient=value;try{localStorage.setItem(key,value)}catch(_){}});
label.append(select);header.append(label);
})();