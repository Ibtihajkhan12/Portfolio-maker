const KEY = 'portfolios_pro_v1'
export function loadAll(){ try{ return JSON.parse(localStorage.getItem(KEY) || '{}') }catch(e){ return {} } }
export function saveAll(obj){ localStorage.setItem(KEY, JSON.stringify(obj)) }
export function savePortfolio(id, data){ const all = loadAll(); all[id] = data; saveAll(all) }
export function loadPortfolio(id){ const all = loadAll(); return all[id] || null }
