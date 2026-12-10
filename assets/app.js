// Prosa Mineira — camada de dados.
// Com firebase-config.js preenchido usa o Firebase (Firestore + Login).
// Sem configuração roda em MODO DEMONSTRAÇÃO, salvando só neste navegador.
import CFG from './firebase-config.js';

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const brl = v => (Number(v) || 0).toLocaleString('pt-BR', {style:'currency', currency:'BRL'});
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

const SEED = {
  site: {
    sobre: 'Na Prosa Mineira o tempo desacelera: café passado na hora, quitandas saídas do forno e aquela conversa boa de cozinha mineira, com acabamento de casa boutique.',
    endereco: 'Rua Poeta João Freire Ribeiro, 48A – Jardins', cidade: 'Aracaju / SE · CEP 49025‑600', horario: 'Seg a sáb · 12h às 20h',
    whatsapp: '', instagram: '', mapa: 'https://www.google.com/maps/search/?api=1&query=Rua+Poeta+Jo%C3%A3o+Freire+Ribeiro%2C+48A%2C+Jardins%2C+Aracaju+SE+49025-600'
  },
  categorias: [
    {id:'cafes', nome:'Cafés', ordem:1}, {id:'quitandas', nome:'Quitandas', ordem:2},
    {id:'sabores', nome:'Sabores de Minas', ordem:3}, {id:'doces', nome:'Doces', ordem:4}, {id:'bebidas', nome:'Bebidas', ordem:5}
  ],
  produtos: [
    ['cafes','Expresso','Grãos do Sul de Minas, torra média.',7,1],
    ['cafes','Coado na hora','Passado no coador de pano, servido no bule esmaltado.',9,1],
    ['cafes','Cappuccino mineiro','Expresso, leite vaporizado e calda de doce de leite.',16,0],
    ['cafes','Café com leite da roça','Café coado com leite integral e espuma.',10,0],
    ['quitandas','Pão de queijo','Porção com 6 unidades, feitos com queijo canastra.',14,1],
    ['quitandas','Broa de fubá','Fatia generosa, com erva-doce.',8,0],
    ['quitandas','Biscoito de polvilho','Saquinho crocante de polvilho azedo.',9,0],
    ['quitandas','Rosca da roça','Rosca trançada com coco e leite condensado.',11,0],
    ['sabores','Pão de queijo recheado','Com pernil desfiado e cebola caramelizada.',22,1],
    ['sabores','Torresmo de barriga','Porção pururucada com limão.',28,0],
    ['sabores','Mexidão mineiro','Arroz, feijão, ovo, couve e linguiça na panela de pedra.',36,0],
    ['doces','Doce de leite com queijo','O clássico Romeu e Julieta mineiro, versão doce de leite.',15,1],
    ['doces','Goiabada cascão com queijo','Goiabada artesanal e queijo minas frescal.',14,0],
    ['bebidas','Suco natural','Laranja, abacaxi com hortelã ou maracujá.',11,0],
    ['bebidas','Chá da casa','Erva-cidreira e capim-limão.',8,0]
  ].map(([categoria,nome,descricao,preco,destaque],i)=>({id:'p'+i,categoria,nome,descricao,preco,destaque:!!destaque,disponivel:true,foto:'assets/produtos/p'+i+'.jpg',ordem:i}))
};

let fb = null; // {db, auth, m}
export const isDemo = !CFG || !CFG.apiKey;
const LS = 'prosa-demo-v3';
function demoLoad(){ try{ const j = JSON.parse(localStorage.getItem(LS)); if (j) return j; }catch(e){} return structuredClone(SEED); }
function demoSave(d){ try{ localStorage.setItem(LS, JSON.stringify(d)); }catch(e){} }
let demo = isDemo ? demoLoad() : null;

async function boot(){
  if (isDemo || fb) return;
  const v = '10.12.2', base = `https://www.gstatic.com/firebasejs/${v}/`;
  const [{initializeApp}, fs, au] = await Promise.all([import(base+'firebase-app.js'), import(base+'firebase-firestore.js'), import(base+'firebase-auth.js')]);
  const app = initializeApp(CFG);
  fb = {db: fs.getFirestore(app), auth: au.getAuth(app), fs, au};
}

const sortO = a => a.sort((x, y) => (x.ordem ?? 0) - (y.ordem ?? 0) || String(x.nome).localeCompare(y.nome));

export async function carregar(){
  if (isDemo) return {site: demo.site, categorias: sortO([...demo.categorias]), produtos: sortO([...demo.produtos])};
  await boot();
  const {fs, db} = fb;
  const [s, c, p] = await Promise.all([fs.getDoc(fs.doc(db, 'site', 'info')), fs.getDocs(fs.collection(db, 'categorias')), fs.getDocs(fs.collection(db, 'produtos'))]);
  const lst = q => q.docs.map(d => ({id: d.id, ...d.data()}));
  return {site: s.exists() ? s.data() : SEED.site, categorias: sortO(lst(c)), produtos: sortO(lst(p))};
}

export async function salvar(col, obj){            // col: 'produtos' | 'categorias' | 'site'
  if (isDemo){
    if (col === 'site') demo.site = obj;
    else { const L = demo[col], i = L.findIndex(x => x.id === obj.id); if (i >= 0) L[i] = obj; else L.push(obj); }
    return demoSave(demo);
  }
  await boot();
  const {fs, db} = fb; const {id, ...data} = obj;
  if (col === 'site') return fs.setDoc(fs.doc(db, 'site', 'info'), data);
  return fs.setDoc(fs.doc(db, col, id), data);
}

export async function apagar(col, id){
  if (isDemo){ demo[col] = demo[col].filter(x => x.id !== id); return demoSave(demo); }
  await boot(); return fb.fs.deleteDoc(fb.fs.doc(fb.db, col, id));
}

export async function restaurarExemplo(){ if (isDemo){ demo = structuredClone(SEED); demoSave(demo); } }
export async function enviarExemplo(){                // grava o cardápio de exemplo no Firebase (1ª vez)
  for (const c of SEED.categorias) await salvar('categorias', c);
  for (const p of SEED.produtos) await salvar('produtos', p);
  await salvar('site', SEED.site);
}

export async function entrar(email, senha){
  if (isDemo) return true;
  await boot(); await fb.au.signInWithEmailAndPassword(fb.auth, email, senha); return true;
}
export async function sair(){ if (!isDemo){ await boot(); await fb.au.signOut(fb.auth); } }
export async function aoLogar(cb){
  if (isDemo) return cb({email:'demonstração'});
  await boot(); fb.au.onAuthStateChanged(fb.auth, cb);
}

// foto: reduz para no máx. 640 px e JPEG ~70% (cabe no banco, carrega rápido no celular)
export function fotoParaDataURL(file, max = 640, q = .72){
  return new Promise((ok, erro) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => { const k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas'); c.width = Math.round(img.width*k); c.height = Math.round(img.height*k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); ok(c.toDataURL('image/jpeg', q)); };
    img.onerror = erro; img.src = url;
  });
}

export function selo(){ return isDemo && /admin/.test(location.pathname) ? '<div class="demo">Modo demonstração: os dados de exemplo e as alterações ficam salvos só neste navegador até o Firebase ser configurado.</div>' : ''; }
export function wpp(n){ const d = String(n||'').replace(/\D/g,''); return d ? 'https://wa.me/' + (d.length <= 11 ? '55' + d : d) : ''; }
