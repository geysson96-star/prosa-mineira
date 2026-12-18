// Prosa Mineira — camada de dados.
// Com firebase-config.js preenchido usa o Firebase (Firestore + Login).
// Sem configuração roda em MODO DEMONSTRAÇÃO, salvando só neste navegador.
import CFG from './firebase-config.js';

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const brl = v => (Number(v) || 0).toLocaleString('pt-BR', {style:'currency', currency:'BRL'});
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

const SEED = {
  site: {
    sobre: 'Na Prosa Mineira o tempo desacelera: café passado na hora, pão de queijo saído do forno, cuscuz da casa e aquela conversa boa de cozinha mineira.',
    endereco: 'Rua Poeta João Freire Ribeiro, 48A – Jardins', cidade: 'Aracaju / SE · CEP 49025‑600', horario: 'Seg a sáb · 12h às 20h',
    whatsapp: '', instagram: '', mapa: 'https://www.google.com/maps/search/?api=1&query=Rua+Poeta+Jo%C3%A3o+Freire+Ribeiro%2C+48A%2C+Jardins%2C+Aracaju+SE+49025-600'
  },
  categorias: [{"id": "cafes", "nome": "Cafés", "nota": "", "ordem": 1}, {"id": "gelados", "nome": "Cafés gelados", "nota": "Copo de 300 ml", "ordem": 2}, {"id": "especialidade", "nome": "Especialidade da casa", "nota": "", "ordem": 3}, {"id": "paes-queijo", "nome": "Pão de queijo mineiro", "nota": "Grandes · 150 g a 180 g", "ordem": 4}, {"id": "salgados", "nome": "Pães e salgados", "nota": "", "ordem": 5}, {"id": "refeicoes", "nome": "Refeições e sabores regionais", "nota": "", "ordem": 6}, {"id": "bolos", "nome": "Bolos caseiros", "nota": "", "ordem": 7}, {"id": "doces", "nome": "Doces e sobremesas", "nota": "", "ordem": 8}, {"id": "bebidas", "nome": "Bebidas não alcoólicas", "nota": "", "ordem": 9}],
  produtos: [ { "id": "cafe-coado", "categoria": "cafes", "nome": "Café coado", "descricao": "", "preco": 9, "destaque": false, "disponivel": true, "foto": "assets/produtos/cafe-coado.jpg", "grupo": "", "ordem": 0 }, { "id": "cafe-com-prosa", "categoria": "cafes", "nome": "Café com Prosa", "descricao": "", "preco": 18, "destaque": false, "disponivel": true, "foto": "assets/produtos/cafe-com-prosa.jpg", "grupo": "", "ordem": 1 }, { "id": "cafe-espresso", "categoria": "cafes", "nome": "Café espresso", "descricao": "", "preco": 10, "destaque": false, "disponivel": true, "foto": "assets/produtos/cafe-espresso.jpg", "grupo": "", "ordem": 2 }, { "id": "cafe-com-leite", "categoria": "cafes", "nome": "Café com leite", "descricao": "", "preco": 14, "destaque": false, "disponivel": true, "foto": "assets/produtos/cafe-com-leite.jpg", "grupo": "", "ordem": 3 }, { "id": "cappuccino", "categoria": "cafes", "nome": "Cappuccino", "descricao": "", "preco": 18, "destaque": false, "disponivel": true, "foto": "assets/produtos/cappuccino.jpg", "grupo": "", "ordem": 4 }, { "id": "chocolate-quente", "categoria": "cafes", "nome": "Chocolate quente", "descricao": "", "preco": 20, "destaque": false, "disponivel": true, "foto": "assets/produtos/chocolate-quente.jpg", "grupo": "", "ordem": 5 }, { "id": "frappe-banana-cafe", "categoria": "gelados", "nome": "Frappé de banana com café", "descricao": "", "preco": 23, "destaque": false, "disponivel": true, "foto": "assets/produtos/frappe-banana-cafe.jpg", "grupo": "", "ordem": 6 }, { "id": "frappe-morango", "categoria": "gelados", "nome": "Frappé de morango com café", "descricao": "", "preco": 22, "destaque": false, "disponivel": true, "foto": "assets/produtos/frappe-morango.jpg", "grupo": "", "ordem": 7 }, { "id": "frappe-oreo", "categoria": "gelados", "nome": "Frappé de Oreo com café", "descricao": "", "preco": 24, "destaque": true, "disponivel": true, "foto": "assets/produtos/frappe-oreo.jpg", "grupo": "", "ordem": 8 }, { "id": "iced-mocha", "categoria": "gelados", "nome": "Iced Mocha", "descricao": "", "preco": 21, "destaque": false, "disponivel": true, "foto": "assets/produtos/iced-mocha.jpg", "grupo": "", "ordem": 9 }, { "id": "espresso-tonica", "categoria": "gelados", "nome": "Espresso Tônica", "descricao": "", "preco": 19, "destaque": false, "disponivel": true, "foto": "assets/produtos/espresso-tonica.jpg", "grupo": "", "ordem": 10 }, { "id": "cafe-prosa-mineira", "categoria": "especialidade", "nome": "Café Prosa Mineira", "descricao": "Café espresso, leite, doce de leite e creme de paçoca.", "preco": 20, "destaque": true, "disponivel": true, "foto": "assets/produtos/cafe-prosa-mineira.jpg", "grupo": "", "ordem": 11 }, { "id": "pq-presunto-queijo", "categoria": "paes-queijo", "nome": "Pão de queijo com presunto e queijo", "descricao": "Grande, de 150 g a 180 g.", "preco": 18, "destaque": false, "disponivel": true, "foto": "assets/produtos/pq-presunto-queijo.jpg", "grupo": "", "ordem": 12 }, { "id": "pq-frango-coalho", "categoria": "paes-queijo", "nome": "Pão de queijo com frango e queijo coalho", "descricao": "Grande, de 150 g a 180 g.", "preco": 20, "destaque": false, "disponivel": true, "foto": "assets/produtos/pq-frango-coalho.jpg", "grupo": "", "ordem": 13 }, { "id": "pq-frango-mucarela", "categoria": "paes-queijo", "nome": "Pão de queijo com frango e muçarela", "descricao": "Grande, de 150 g a 180 g.", "preco": 19, "destaque": false, "disponivel": true, "foto": "assets/produtos/pq-frango-mucarela.jpg", "grupo": "", "ordem": 14 }, { "id": "pq-doce-de-leite", "categoria": "paes-queijo", "nome": "Pão de queijo com doce de leite", "descricao": "Grande, de 150 g a 180 g.", "preco": 18, "destaque": false, "disponivel": true, "foto": "assets/produtos/pq-doce-de-leite.jpg", "grupo": "", "ordem": 15 }, { "id": "pq-charque-requeijao", "categoria": "paes-queijo", "nome": "Pão de queijo com charque e requeijão", "descricao": "Grande, de 150 g a 180 g.", "preco": 23, "destaque": true, "disponivel": true, "foto": "assets/produtos/pq-charque-requeijao.jpg", "grupo": "", "ordem": 16 }, { "id": "pq-file-tres-queijos", "categoria": "paes-queijo", "nome": "Pão de queijo com filé e três queijos", "descricao": "Grande, de 150 g a 180 g.", "preco": 24, "destaque": false, "disponivel": true, "foto": "assets/produtos/pq-file-tres-queijos.jpg", "grupo": "", "ordem": 17 }, { "id": "pq-linguica-queijo", "categoria": "paes-queijo", "nome": "Pão de queijo com linguiça e queijo", "descricao": "Grande, de 150 g a 180 g.", "preco": 21, "destaque": true, "disponivel": true, "foto": "assets/produtos/pq-linguica-queijo.jpg", "grupo": "", "ordem": 18 }, { "id": "pq-pernil-barbecue", "categoria": "paes-queijo", "nome": "Pão de queijo com pernil, queijo e barbecue", "descricao": "Grande, de 150 g a 180 g.", "preco": 23, "destaque": true, "disponivel": true, "foto": "assets/produtos/pq-pernil-barbecue.jpg", "grupo": "", "ordem": 19 }, { "id": "pq-pequeno-tradicional", "categoria": "salgados", "nome": "Pão de queijo tradicional pequeno", "descricao": "Porção com 10 unidades.", "preco": 15, "destaque": false, "disponivel": true, "foto": "assets/produtos/pq-pequeno-tradicional.jpg", "grupo": "", "ordem": 20 }, { "id": "pq-pequeno-reino", "categoria": "salgados", "nome": "Pão de queijo do reino pequeno", "descricao": "Porção com 10 unidades.", "preco": 20, "destaque": false, "disponivel": true, "foto": "assets/produtos/pq-pequeno-reino.jpg", "grupo": "", "ordem": 21 }, { "id": "pao-manteiga", "categoria": "salgados", "nome": "Pão com manteiga", "descricao": "", "preco": 9, "destaque": false, "disponivel": true, "foto": "assets/produtos/pao-manteiga.jpg", "grupo": "", "ordem": 22 }, { "id": "pao-queijo-ovo", "categoria": "salgados", "nome": "Pão com queijo e ovo", "descricao": "", "preco": 14, "destaque": false, "disponivel": true, "foto": "assets/produtos/pao-queijo-ovo.jpg", "grupo": "", "ordem": 23 }, { "id": "misto-quente", "categoria": "salgados", "nome": "Misto quente", "descricao": "", "preco": 15, "destaque": false, "disponivel": true, "foto": "assets/produtos/misto-quente.jpg", "grupo": "", "ordem": 24 }, { "id": "coxinha-frango", "categoria": "salgados", "nome": "Coxinha artesanal de frango", "descricao": "", "preco": 15, "destaque": false, "disponivel": true, "foto": "assets/produtos/coxinha-frango.jpg", "grupo": "", "ordem": 25 }, { "id": "empada-frango", "categoria": "salgados", "nome": "Empada de frango", "descricao": "", "preco": 15, "destaque": false, "disponivel": true, "foto": "assets/produtos/empada-frango.jpg", "grupo": "", "ordem": 26 }, { "id": "empada-camarao", "categoria": "salgados", "nome": "Empada de camarão", "descricao": "", "preco": 19, "destaque": false, "disponivel": true, "foto": "assets/produtos/empada-camarao.jpg", "grupo": "", "ordem": 27 }, { "id": "cuscuz-porcao-frango", "categoria": "refeicoes", "nome": "Cuscuz com porção de frango", "descricao": "", "preco": 27, "destaque": false, "disponivel": true, "foto": "assets/produtos/cuscuz-porcao-frango.jpg", "grupo": "Cuscuz com porção", "ordem": 28 }, { "id": "cuscuz-porcao-charque", "categoria": "refeicoes", "nome": "Cuscuz com porção de charque", "descricao": "", "preco": 32, "destaque": false, "disponivel": true, "foto": "assets/produtos/cuscuz-porcao-charque.jpg", "grupo": "Cuscuz com porção", "ordem": 29 }, { "id": "cuscuz-porcao-camarao", "categoria": "refeicoes", "nome": "Cuscuz com porção de camarão", "descricao": "", "preco": 34, "destaque": false, "disponivel": true, "foto": "assets/produtos/cuscuz-porcao-camarao.jpg", "grupo": "Cuscuz com porção", "ordem": 30 }, { "id": "cuscuz-porcao-carne-de-sol", "categoria": "refeicoes", "nome": "Cuscuz com porção de carne de sol", "descricao": "", "preco": 30, "destaque": true, "disponivel": true, "foto": "assets/produtos/cuscuz-porcao-carne-de-sol.jpg", "grupo": "Cuscuz com porção", "ordem": 31 }, { "id": "cuscuz-porcao-rabada", "categoria": "refeicoes", "nome": "Cuscuz com porção de rabada", "descricao": "", "preco": 30, "destaque": false, "disponivel": true, "foto": "assets/produtos/cuscuz-porcao-rabada.jpg", "grupo": "Cuscuz com porção", "ordem": 32 }, { "id": "cuscuz-porcao-carne-de-panela", "categoria": "refeicoes", "nome": "Cuscuz com porção de carne de panela", "descricao": "", "preco": 30, "destaque": false, "disponivel": true, "foto": "assets/produtos/cuscuz-porcao-carne-de-panela.jpg", "grupo": "Cuscuz com porção", "ordem": 33 }, { "id": "cuscuz-recheado-frango", "categoria": "refeicoes", "nome": "Cuscuz recheado de frango", "descricao": "", "preco": 23, "destaque": false, "disponivel": true, "foto": "assets/produtos/cuscuz-recheado-frango.jpg", "grupo": "Cuscuz recheado", "ordem": 34 }, { "id": "cuscuz-recheado-charque", "categoria": "refeicoes", "nome": "Cuscuz recheado de charque", "descricao": "", "preco": 25, "destaque": true, "disponivel": true, "foto": "assets/produtos/cuscuz-recheado-charque.jpg", "grupo": "Cuscuz recheado", "ordem": 35 }, { "id": "cuscuz-recheado-carne-de-sol", "categoria": "refeicoes", "nome": "Cuscuz recheado de carne de sol", "descricao": "", "preco": 27, "destaque": false, "disponivel": true, "foto": "assets/produtos/cuscuz-recheado-carne-de-sol.jpg", "grupo": "Cuscuz recheado", "ordem": 36 }, { "id": "cuscuz-recheado-camarao", "categoria": "refeicoes", "nome": "Cuscuz recheado de camarão", "descricao": "", "preco": 31, "destaque": false, "disponivel": true, "foto": "assets/produtos/cuscuz-recheado-camarao.jpg", "grupo": "Cuscuz recheado", "ordem": 37 }, { "id": "escondidinho-frango", "categoria": "refeicoes", "nome": "Escondidinho de frango", "descricao": "", "preco": 30, "destaque": false, "disponivel": true, "foto": "assets/produtos/escondidinho-frango.jpg", "grupo": "Escondidinho", "ordem": 38 }, { "id": "escondidinho-charque", "categoria": "refeicoes", "nome": "Escondidinho de charque", "descricao": "", "preco": 32, "destaque": false, "disponivel": true, "foto": "assets/produtos/escondidinho-charque.jpg", "grupo": "Escondidinho", "ordem": 39 }, { "id": "escondidinho-camarao", "categoria": "refeicoes", "nome": "Escondidinho de camarão", "descricao": "", "preco": 32, "destaque": false, "disponivel": true, "foto": "assets/produtos/escondidinho-camarao.jpg", "grupo": "Escondidinho", "ordem": 40 }, { "id": "bolo-de-ovos", "categoria": "bolos", "nome": "Bolo de ovos", "descricao": "", "preco": 14, "destaque": false, "disponivel": true, "foto": "assets/produtos/bolo-de-ovos.jpg", "grupo": "", "ordem": 41 }, { "id": "bolo-cenoura-chocolate", "categoria": "bolos", "nome": "Bolo de cenoura com chocolate", "descricao": "", "preco": 16, "destaque": false, "disponivel": true, "foto": "assets/produtos/bolo-cenoura-chocolate.jpg", "grupo": "", "ordem": 42 }, { "id": "brownie", "categoria": "doces", "nome": "Brownie artesanal", "descricao": "", "preco": 9, "destaque": false, "disponivel": true, "foto": "assets/produtos/brownie.jpg", "grupo": "", "ordem": 43 }, { "id": "fatia-de-torta", "categoria": "doces", "nome": "Fatia de torta", "descricao": "", "preco": 30, "destaque": false, "disponivel": true, "foto": "assets/produtos/fatia-de-torta.jpg", "grupo": "", "ordem": 44 }, { "id": "gelato-ninho-morango", "categoria": "doces", "nome": "Gelato de Ninho com morango", "descricao": "", "preco": 20, "destaque": true, "disponivel": true, "foto": "assets/produtos/gelato-ninho-morango.jpg", "grupo": "", "ordem": 45 }, { "id": "mousse-maracuja", "categoria": "doces", "nome": "Mousse de maracujá", "descricao": "", "preco": 18, "destaque": false, "disponivel": true, "foto": "assets/produtos/mousse-maracuja.jpg", "grupo": "", "ordem": 46 }, { "id": "agua-mineral", "categoria": "bebidas", "nome": "Água mineral", "descricao": "", "preco": 6, "destaque": false, "disponivel": true, "foto": "assets/produtos/agua-mineral.jpg", "grupo": "", "ordem": 47 }, { "id": "agua-com-gas", "categoria": "bebidas", "nome": "Água mineral com gás", "descricao": "", "preco": 8, "destaque": false, "disponivel": true, "foto": "assets/produtos/agua-com-gas.jpg", "grupo": "", "ordem": 48 }, { "id": "suco-laranja", "categoria": "bebidas", "nome": "Suco natural de laranja", "descricao": "Copo de 300 ml.", "preco": 15, "destaque": false, "disponivel": true, "foto": "assets/produtos/suco-laranja.jpg", "grupo": "", "ordem": 49 }, { "id": "refrigerante-lata", "categoria": "bebidas", "nome": "Refrigerante em lata", "descricao": "", "preco": 7, "destaque": false, "disponivel": true, "foto": "assets/produtos/refrigerante-lata.jpg", "grupo": "", "ordem": 50 }, { "id": "soda-curacau", "categoria": "bebidas", "nome": "Soda italiana de curaçau", "descricao": "Copo de 300 ml.", "preco": 19, "destaque": false, "disponivel": true, "foto": "assets/produtos/soda-curacau.jpg", "grupo": "", "ordem": 51 } ]
};

let fb = null; // {db, auth, m}
export const isDemo = !CFG || !CFG.apiKey;
const LS = 'prosa-demo-v6';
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
