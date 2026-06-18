
function normalizeWeapon(v){
 if(!v)return[];
 v=v.replace(/Badass/gi,'BA');
 v=v.replace(/\b\d+\s*kv\b/gi,'');
 return v.split(/[,/]+|\s+\+\s+/).map(x=>x.trim()).filter(x=>x&&!/^\d+x$/i.test(x));
}
function normalizeDrive(v){
 if(!v)return[];
 v=v.replace(/Rectied/gi,'Rectified').replace(/Repeaat Pro/gi,'Repeat Drive Pro');
 v=v.replace(/^4x\s+/i,'');
 v=v.replace(/^1806$/i,'1806 Brushless');
 return [v.trim()];
}
function count(arr){let c={};arr.forEach(x=>c[x]=(c[x]||0)+1);return c;}
