(()=>{'use strict';
const $=id=>document.getElementById(id);
const usdt={
 trc20:{network:'TRON (TRC20)',address:'TJp3shsHqETxGkbL3UeApNE8TX36kB3G3i',qr:'usdt-trc20'},
 erc20:{network:'Ethereum (ERC20) / BNB Smart Chain (BEP20)',address:'0xd38b31e2135ef6b43e8bd9a6a523d4fdda0a9991',qr:'usdt-erc20'},
 ton:{network:'TON',address:'UQBy2xWhK9JeigZVZLIW7kf82XClA0k4bj93sqSD0SDggAKW',qr:'usdt-ton'},
 sol:{network:'Solana (SPL)',address:'Gt1YBqwC2SpqaZsMT21zrBnvfdZ2nUCheUkfKLo6hQZ',qr:'usdt-sol'}
};
const assets={
 usdt:{title:'USDT',ticker:'Tether',symbol:'USDT'},
 btc:{title:'Bitcoin',ticker:'BTC',symbol:'BTC',network:'Bitcoin',address:'bc1qffy05zn2gup07dmpg0uvwayj5evxggc499uj88',qr:'btc'},
 eth:{title:'Ethereum',ticker:'ETH',symbol:'ETH',network:'Ethereum',address:'0xff069cF18566EF8b8938D30806dC3058866423d9',qr:'eth'},
 sol:{title:'Solana',ticker:'SOL',symbol:'SOL',network:'Solana',address:'AtgT77JyibKLFeEmGwXEAs4x8rhzeEMpE8Lccw2HHw9g',qr:'sol'},
 trx:{title:'Tron',ticker:'TRX',symbol:'TRX',network:'Tron',address:'TV36NoMEL7ACyGC74bTUc2dNshMPLzE2ce',qr:'trx'},
 bybit:{title:'Bybit',ticker:'USDT · UID',symbol:'USDT',network:'Bybit',address:'590253266'}
};
let asset='usdt',network='trc20',showQR=false,lang='ru',timer;try{lang=localStorage.getItem('gicowd-lang')==='en'?'en':'ru'}catch{}
const tr=(ru,en)=>lang==='ru'?ru:en;
const selected=()=>asset==='usdt'?{...assets.usdt,...usdt[network]}:assets[asset];
function clearStatus(){clearTimeout(timer);$('status').textContent='';$('copy-label').textContent=tr('Копировать','Copy')}
function render(){const w=selected(),isUSDT=asset==='usdt',isUID=asset==='bybit';if(!w.qr)showQR=false;
 document.documentElement.lang=lang;document.querySelectorAll('[data-'+lang+']').forEach(e=>e.textContent=e.dataset[lang]);$('lang').textContent=tr('EN','RU');
 document.querySelectorAll('[data-asset]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.asset===asset)));
 $('asset-title').textContent=w.title;$('asset-ticker').textContent=w.ticker;$('network-label').textContent=isUID?tr('Способ','Method'):tr('Сеть','Network');
 $('network').hidden=!isUSDT;document.querySelectorAll('[data-network]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.network===network)));$('fixed-network').hidden=isUSDT;$('fixed-network').textContent=isUID?tr('Внутренний перевод Bybit','Bybit internal transfer'):w.network;
 $('address-label').textContent=isUID?'Bybit UID':tr('Адрес кошелька','Wallet address');$('wallet-address').textContent=w.address;
 $('wallet-note').textContent=isUID?tr('USDT: внутренний перевод, не адрес блокчейна.','USDT: internal transfer, not a blockchain address.'):isUSDT&&network==='erc20'?tr('Один адрес для ERC20 (Ethereum) и BEP20 (BNB Smart Chain). Выбери соответствующую сеть при переводе.','Same address for ERC20 (Ethereum) and BEP20 (BNB Smart Chain). Select the matching network when sending.'):tr(`${w.symbol} — только в сети ${w.network}.`,`${w.symbol} — ${w.network} network only.`);
 $('text-view').hidden=showQR;$('qr-view').hidden=!showQR;$('toggle-qr').disabled=!w.qr;$('toggle-qr').setAttribute('aria-pressed',String(showQR));$('qr-label').textContent=showQR?tr('Адрес','Address'):'QR';
 if(w.qr){$('wallet-qr').src='./qr/'+w.qr+'.png';$('wallet-qr').alt=`${w.symbol} · ${w.network} QR`;}
 clearStatus();
}
document.querySelectorAll('[data-asset]').forEach(b=>b.addEventListener('click',()=>{if(asset!==b.dataset.asset){asset=b.dataset.asset;showQR=false;render()}}));
document.querySelectorAll('[data-network]').forEach(b=>b.addEventListener('click',()=>{if(asset==='usdt'&&network!==b.dataset.network){network=b.dataset.network;render()}}));
$('toggle-qr').addEventListener('click',()=>{if(selected().qr){showQR=!showQR;render()}});
$('lang').addEventListener('click',()=>{lang=lang==='ru'?'en':'ru';try{localStorage.setItem('gicowd-lang',lang)}catch{}render()});
$('copy-address').addEventListener('click',async()=>{const w=selected();clearStatus();try{await navigator.clipboard.writeText(w.address);if(selected().address!==w.address)return;$('copy-label').textContent=tr('Скопировано','Copied');$('status').textContent=tr('Реквизиты скопированы','Copied to clipboard')}catch{showQR=false;render();$('status').textContent=tr('Скопируй адрес вручную','Copy the address manually')}timer=setTimeout(clearStatus,2300)});
render();})();
