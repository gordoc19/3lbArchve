
async function load(){return await (await fetch('robots.json')).json();}
function valid(v){return v && !/^unknown$/i.test(v.trim()) && v.trim()!='';}
function cleanWeapon(v=''){
 v=v.replace(/Badass/gi,'BA').replace(/\b\d+\s*kv\b/gi,'');
 return v.split(/\s*\+\s*|\//).map(x=>x.replace(/^\d+x\s*/i,'').trim()).filter(valid);
}
function cleanDrive(v=''){
 v=v.replace(/Rectied/gi,'Rectified').replace(/Repeaat Pro/gi,'Repeat Drive Pro');
 v=v.replace(/^\d+x\s*/i,'').replace(/^1806$/i,'1806 Brushless');
 return valid(v)?v.trim():null;
}
function count(arr){let c={};arr.filter(valid).forEach(x=>c[x]=(c[x]||0)+1);return c;}
function table(obj){
 return '<table><tr><th>Item</th><th>Count</th></tr>'+
 Object.entries(obj).sort((a,b)=>b[1]-a[1])
 .map(([k,v])=>`<tr><td>${k}</td><td>${v}</td></tr>`).join('')+'</table>';
}
