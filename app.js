
async function loadData(){return await (await fetch('robots.json')).json();}

function invalid(v){
 if(!v) return true;
 v=v.trim().toLowerCase();
 return ["unknown","unknown motor","servo (unknown)","?","n/a","na",""].includes(v);
}

function normalizeWeapon(v=''){
 v=v.replace(/,+$/g,'');
 return v.split(/\+|\/|,/)
 .map(x=>x.trim())
 .map(x=>x.replace(/,+$/,''))
 .filter(x=>!invalid(x));
}

function normalizeDrive(v=''){
 if(!v) return null;
 v=v.replace(/rectied/ig,'Rectified');
 v=v.replace(/repeaat pro/ig,'Repeat Drive Pro');
 v=v.replace(/\b\d+\s*kv\b/ig,'');
 v=v.replace(/,+$/g,'');
 v=v.replace(/^\d+x\s*/i,'');
 v=v.trim();

 if(/^repeat drive pro$/i.test(v)) v='Repeat Drive Pro 2006';

 if(/1806/i.test(v)) v='Rectified 1806';

 return invalid(v)?null:v;
}

function count(arr){
 const c={};
 arr.filter(x=>x && !invalid(x)).forEach(x=>c[x]=(c[x]||0)+1);
 return Object.fromEntries(Object.entries(c).sort((a,b)=>b[1]-a[1]));
}

function tableHTML(obj){
 return '<table><tr><th>Item</th><th>Count</th></tr>'+
 Object.entries(obj).map(([k,v])=>`<tr><td>${k}</td><td>${v}</td></tr>`).join('')+
 '</table>';
}
