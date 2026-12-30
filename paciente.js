// App do paciente: entrar, próximas consultas, receitas, últimas consultas e notícias.

const Pac = { id: '', aba: 'proximas', modo: 'criar', passo: '', email: '', codigo: '', noticia: '', vistos: new Set() };
const eu = () => P(Pac.id);

// ---------- Tela inicial ----------
const formEntrada = () => {
  const redes = `<div class="rd">${linkInsta()}${linkZap()}</div>`, er = '<p class="err" id="erro" role="alert"></p>';
  if (Pac.passo === 'email') return `<form class="lg" data-f="codigoEmail"><h2>Confira seu e-mail</h2><p class="dica">Mandamos um código para <b style="overflow-wrap:anywhere">${esc(Pac.email)}</b>. Se não achar, olhe no lixo eletrônico.</p><label for="ot">Código do e-mail<input id="ot" class="otp" name="ot" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9 ]{6,12}" maxlength="12" required></label>${er}<button class="b p">Entrar</button><div class="row"><button type="button" class="b t s" data-a="reenviar">Mandar outro código</button><button type="button" class="b t s" data-a="trocarEmail">Trocar o e-mail</button></div></form>`;
  if (Pac.passo === 'convite') return `<form class="lg" data-f="convite"><h2>Falta o código da clínica</h2><p class="dica">Seu e-mail está certo. Agora digite o código que a clínica te deu.</p><label for="cod">Código da clínica<input id="cod" name="codigo" required autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ANA-4T8KQ2"></label>${er}<button class="b p">Continuar</button><button type="button" class="b t s" data-a="sair">Usar outro e-mail</button>${redes}</form>`;
  const criar = Pac.modo === 'criar';
  return `<form class="lg" data-f="${criar ? 'criarConta' : 'entrar'}"><div class="sg" role="group" aria-label="Criar conta ou entrar"><button type="button" id="md-criar" data-a="modo" data-v="criar" aria-pressed="${criar}">Criar conta</button><button type="button" id="md-entrar" data-a="modo" data-v="entrar" aria-pressed="${!criar}">Entrar</button></div>
 ${criar ? '<label for="cod">Código que a clínica te deu<input id="cod" name="codigo" required autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ANA-4T8KQ2"></label>' : ''}<label for="em">Seu e-mail<input id="em" name="email" type="email" required autocomplete="email" maxlength="200" placeholder="voce@exemplo.com"></label>
 ${criar ? '<label class="ck sm"><input type="checkbox" id="aceite" name="aceite" required><span>Li e aceito o <a href="privacidade.html" target="_blank" rel="noopener">aviso de privacidade</a></span></label>' : ''}${er}<button class="b p">${criar ? 'Criar minha conta' : 'Entrar'}</button>${redes}</form>`;
};
const telaEntrar = () => `<div class="pac"><section class="hero"><div class="pho"><img src="img/abertura.jpg" alt="${CLINICA.medica} sorrindo no consultório"></div>
 <div class="w tx"><div class="hb"><span class="brand">Image Clinic</span><div class="row">${linkInsta()}${linkZap()}</div></div><h1>${CLINICA.frase}</h1><p class="sub">Suas receitas, suas consultas e as notícias da clínica num só lugar.</p></div>
 <div class="w lgw">${formEntrada()}</div></section>
 <main><section class="w ab"><img src="img/doutora.jpg" alt="${CLINICA.medica}"><div class="col" style="gap:20px"><div><h2 style="font-size:clamp(34px,4vw,46px)">${CLINICA.medica}</h2><p class="soft">${CLINICA.reg}</p></div><p style="font-size:18px;max-width:46ch">${CLINICA.bio}</p><ul>${CLINICA.formacao.map(x => `<li>${x}</li>`).join('')}</ul><p class="row" style="flex-wrap:nowrap;align-items:flex-start;font-weight:600">${ic('map-pin')}<span>${CLINICA.endereco}</span></p></div></section></main>${rodape()}</div>`;
const rodape = () => `<footer><div class="w"><b>${CLINICA.frase}</b><p>${CFG.teste ? 'Versão de teste: use só pessoas inventadas. ' : ''}O app não substitui a consulta. Em emergência, ligue 192 (SAMU).</p><nav aria-label="Rodapé"><a href="privacidade.html">Aviso de privacidade</a>${podeInstalar() ? '<button data-a="instalar">Instalar no celular</button>' : ''}${eu() ? '<button data-a="meusDados">Baixar meus dados</button><button data-a="pedirApagar">Apagar minha conta</button>' : ''}</nav></div></footer>`;

// ---------- Abas ----------
const ABAS = { proximas: ['Próximas consultas', 'Próximas', 'calendar-days'], receitas: ['Minhas receitas', 'Receitas', 'file-text'], ultimas: ['Últimas consultas', 'Últimas', 'history'], noticias: ['Notícias', 'Notícias', 'newspaper'] };
// Convite do Instagram ao lado de "Notícias". Quem fecha não vê de novo neste aparelho, mas continua com o botão pequeno.
const chaveInsta = () => 'ic-insta-fechado-' + Pac.id;
const conviteInsta = () => Pac.instaFechado === Pac.id || lsGet(chaveInsta()) ? linkInsta() : `<aside class="ig" aria-label="Instagram da clínica">${ic('instagram')}<p><b>Você já nos segue no Instagram?</b><small>@${CLINICA.instagram}</small></p><a class="b p s" href="${INSTA}" target="_blank" rel="noopener">Seguir</a><button class="ib" data-a="fecharInsta" aria-label="Fechar o convite do Instagram" title="Fechar">${ic('x')}</button></aside>`;
const botoesConsulta = c => `<div class="row">${c.confirmou ? `<span class="ok">${ic('check')}Presença confirmada</span>` : c.remarcar ? `<span class="ok">${ic('clock')}Você pediu para remarcar</span>` : `<button class="b p" data-a="confirmar" data-id="${esc(c.id)}">${ic('check')}Confirmar presença</button>`}<a class="b" data-a="remarcar" data-id="${esc(c.id)}" href="${esc(zap(CLINICA.whatsapp, `Olá! Sou ${eu()?.nome || ''}, paciente da ${CLINICA.medica}. Preciso remarcar: ${c.proc}, dia ${ddmm(c.data)}${c.hora ? ', às ' + horaBr(c.hora) : ''}.`))}" target="_blank" rel="noopener">${ic('message-circle')}Preciso remarcar</a></div>`;
const cartaoConsulta = (c, h = 'h2') => { const e = etapa(c); return `<section class="ag ${e}"><p class="tt">${ic(e ? 'bell-ring' : 'calendar-days')}${e ? tituloEtapa(c) : 'Sua próxima consulta'}</p><div class="dd"><b>${lerData(c.data).getDate()}</b><span><strong>${fmt(c.data, { month: 'long' })}</strong>${semana(c.data)}${c.hora ? `<br>às ${horaBr(c.hora)}` : ''}</span></div><${h}>${fraseHtml(c)}</${h}>${c.obs ? `<p>${esc(c.obs)}</p>` : ''}${botoesConsulta(c)}</section>`; };
// ---------- Avisos no celular (notificação com o app fechado) ----------
const Avisos = { estado: '', chave: '' };
const painelAvisos = c => {
  const agenda = c ? `<button class="b s" data-a="agenda" data-id="${esc(c.id)}">${ic('calendar-plus')}Pôr na agenda</button>` : '';
  const T = {
    ligado: ['Ligados neste celular. Chegam um mês, uma semana e um dia antes, mesmo com o app fechado.', '<button class="b t s" data-a="desligarAvisos">Desligar</button>'],
    desligado: ['Receba um aviso um mês, uma semana e um dia antes, mesmo com o app fechado.', `<button class="b p s" data-a="ligarAvisos">${ic('bell-ring')}Ligar avisos</button>`],
    instalar: ['No iPhone, os avisos funcionam depois que o app está na tela de início. Leva um minuto.', '<button class="b p s" data-a="instalar">Ver como instalar</button>'],
    negado: ['Os avisos estão bloqueados neste celular. Libere em Ajustes, Notificações, Image Clinic. Enquanto isso, ponha a consulta na agenda.', ''],
  }[Avisos.estado] || ['Ponha a consulta na agenda do celular para ser avisado um mês, uma semana e um dia antes.', ''];
  if (!T[1] && !agenda) return '';
  return `<section class="pan"><h3>Avisos no celular</h3><p class="sm soft">${T[0]}</p><div class="row">${T[1]}${agenda}</div></section>`;
};
const bytes = b64 => Uint8Array.from(atob(b64.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const cadastrarAparelho = async s => { const j = s.toJSON(); await rpc('ic_ligar_avisos', { p_endereco: j.endpoint, p_p256dh: j.keys.p256dh, p_auth: j.keys.auth }); };
const verAvisos = async () => {
  const dizer = e => { if (Avisos.estado !== e) { Avisos.estado = e; pintar(); } };
  if (!('serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window)) return dizer(IOS && !jaEhApp() ? 'instalar' : 'nao');
  if (Notification.permission === 'denied') return dizer('negado');
  try {
    Avisos.chave = await rpc('ic_chave_avisos'); if (!Avisos.chave) return dizer('nao');
    const s = await (await navigator.serviceWorker.ready).pushManager.getSubscription();
    if (s && Notification.permission === 'granted' && lsGet('ic-avisos') === Pac.id) { await cadastrarAparelho(s); return dizer('ligado'); }
    dizer('desligado');
  } catch { dizer('nao'); }
};
ACOES.ligarAvisos = async () => {
  // O pedido de permissão precisa vir antes de qualquer espera, senão o iPhone recusa
  const p = await Notification.requestPermission();
  if (p !== 'granted') { Avisos.estado = p === 'denied' ? 'negado' : 'desligado'; return pintar(); }
  try {
    const pm = (await navigator.serviceWorker.ready).pushManager, op = { userVisibleOnly: true, applicationServerKey: bytes(Avisos.chave) };
    let s; try { s = await pm.subscribe(op); } catch { await (await pm.getSubscription())?.unsubscribe(); s = await pm.subscribe(op); }
    await cadastrarAparelho(s); lsSet('ic-avisos', Pac.id); Avisos.estado = 'ligado'; pintar(); toast('Avisos ligados neste celular.');
  } catch (e) { toast(semRede(e) ? motivo(e) : 'Não consegui ligar os avisos neste celular. Use a agenda.'); }
};
const soltarAparelho = async () => { try { const s = await (await navigator.serviceWorker?.getRegistration())?.pushManager?.getSubscription(); if (s) { await rpc('ic_desligar_avisos', { p_endereco: s.endpoint }); await s.unsubscribe(); } } catch {} lsSet('ic-avisos', null); };
ACOES.desligarAvisos = async () => { await soltarAparelho(); Avisos.estado = 'desligado'; pintar(); toast('Avisos desligados neste celular.'); };

const TELAS = {};
TELAS.proximas = p => {
  const [c, ...outras] = proximasDe(p.id), h = new Date().getHours(), oi = h < 5 || h >= 18 ? 'Boa noite' : h < 12 ? 'Bom dia' : 'Boa tarde';
  const cab = `<div class="w hd"><div><h1>${oi}, ${esc(primeiro(p.nome))}</h1><p class="soft">${fmt(hoje(), { weekday: 'long', day: 'numeric', month: 'long' }).replace(/^./, x => x.toUpperCase())}</p></div><button class="b t s" data-a="sair" aria-label="Sair da conta">Sair<i style="font-style:normal;margin-left:-4px">da conta</i></button></div>`;
  if (!c) return cab + `<div class="w ct"><div class="vz"><h2>Nenhuma consulta marcada</h2><p>Quando a clínica marcar, a data aparece aqui e o app começa a avisar um mês antes.</p>${linkZap('p')}</div>${Avisos.estado === 'ligado' ? '' : `<div style="margin-top:22px">${painelAvisos()}</div>`}</div>`;
  const cui = cuidadoDe(c);
  return cab + `<div class="w ct"><div class="px">${cartaoConsulta(c)}<div class="col">${cui ? `<section class="pan"><h3>Antes do procedimento</h3><p class="ftx">${esc(cui)}</p></section>` : ''}${painelAvisos(c)}<p class="row soft sm" style="flex-wrap:nowrap;align-items:flex-start;padding-inline:4px">${ic('map-pin')}<span>${CLINICA.endereco}</span></p></div></div>
  ${outras.length ? `<h2 style="margin:40px 0 14px">Depois dessa</h2><div>${outras.map(x => `<div class="ln">${blocoData(x.data)}<div><h3>${esc(cap(x.proc))}</h3><p class="soft">${semana(x.data)}${x.hora ? ', às ' + horaBr(x.hora) : ''}</p></div><div class="z">${etapa(x) ? `<span class="pill am">${ic('bell')}${tituloEtapa(x)}</span>` : ''}</div></div>`).join('')}</div>` : ''}</div>`;
};
TELAS.receitas = p => {
  const l = receitasDe(p.id);
  return `<div class="w hd"><div><h1>Minhas receitas</h1><p class="soft" style="max-width:62ch">A clínica envia e elas ficam guardadas aqui. Ninguém consegue alterar uma receita enviada.</p></div></div><div class="w ct">${l.length ? `<div class="rcs">${l.map(r => cartaoReceita(r)).join('')}</div>` : `<div class="vz"><h2>Nenhuma receita ainda</h2><p>Quando a ${CLINICA.medica} enviar uma receita, ela aparece aqui.</p></div>`}</div>`;
};
TELAS.ultimas = p => {
  const l = ultimasDe(p);
  return `<div class="w hd"><div><h1>Últimas consultas</h1></div></div><div class="w ct col" style="gap:22px"><p class="ama" style="width:fit-content">Esta lista começa em ${longa(deTs(desde(p)))}, o dia em que você criou sua conta. Consultas de antes não aparecem.</p>${l.length ? `<div>${l.map(c => `<div class="ln">${blocoData(c.data)}<div><h3>${esc(cap(c.proc))}</h3><p class="soft">${semana(c.data)}, ${longa(c.data)}</p></div></div>`).join('')}</div>` : `<div class="vz"><h2>Ainda não há consultas aqui</h2><p>Depois de cada consulta, a clínica confirma sua presença e ela entra nesta lista.</p></div>`}</div>`;
};
TELAS.noticias = () => {
  const l = noticiasTodas(), n = l.find(x => x.id === Pac.noticia);
  if (n) return `<div class="w"><article class="art"><div><button class="b t s" style="padding-inline:0" data-a="voltarNoticias">${ic('arrow-left')}Todas as notícias</button></div><h1>${esc(n.titulo)}</h1><p class="soft">${longa(deTs(n.ts))}</p>${foto(urlNoticia(n))}<p class="ftx">${esc(n.texto)}</p><div>${linkInsta()}</div></article></div>`;
  return `<div class="w nh"><h1>${ic('chevron-right')}Notícias</h1>${conviteInsta()}</div><div class="w ct">${l.length ? `<div class="nts">${l.map(x => cartaoNoticia(x)).join('')}</div>` : '<div class="vz"><h2>Nenhuma notícia ainda</h2><p>As novidades da clínica aparecem aqui.</p></div>'}</div>`;
};


const TelaDoApp = () => {
  if (Banco.estado === 'abrindo' || Banco.estado === 'fora') return estadoBanco();
  const p = eu();
  if (!p) return telaEntrar();
  const novas = receitasDe(p.id).filter(r => !r.vista).length, c = proximasDe(p.id)[0], e = c && etapa(c);
  return `<div class="pac in"><header class="top"><div class="w"><button class="brand" data-a="aba" data-v="proximas">Image Clinic</button><nav class="nav" aria-label="Seções">${Object.entries(ABAS).map(([k, [l, cu, i]]) => `<button id="ab-${k}" data-a="aba" data-v="${k}"${k === Pac.aba ? ' aria-current="page"' : ''}>${ic(i)}<span class="l">${l}</span><span class="c">${cu}</span>${k === 'receitas' && novas ? `<em>${novas}<span class="vh"> novas</span></em>` : ''}</button>`).join('')}</nav></div></header>${e && Pac.aba !== 'proximas' ? `<button class="fx ${e}" data-a="aba" data-v="proximas">${ic('bell-ring')}<span>${fraseHtml(c)}</span>${ic('chevron-right')}</button>` : ''}<main>${TELAS[Pac.aba](p)}</main>${rodape()}</div>`;
};

// ---------- Aviso de destaque: abre sozinho uma vez em cada etapa ----------
const chaveAviso = c => c.id + '/' + c.data + '/' + etapa(c);
JANELAS.aviso = ({ id }) => { const c = achar('consultas', id); if (!c) return ''; const cui = etapa(c) === 'mes' ? '' : cuidadoDe(c); return `${cartaoConsulta(c)}<div style="padding:0 clamp(22px,3vw,36px) 26px" class="col">${cui ? `<div><b>Antes do procedimento</b><p class="ftx">${esc(cui)}</p></div>` : ''}<button class="b" style="border-color:currentColor;color:inherit" data-a="entendi" data-id="${esc(c.id)}">Entendi</button></div>`; };
const depoisDePintar = () => {
  if (Banco.estado !== 'ok' || !Pac.id) return;
  const p = eu(), d = $('#dlg');
  if (!p) { sairDaConta('Sua conta foi desligada pela clínica. Peça um código novo.'); return; }
  if (d.open) {
    if (Janela.nome !== 'aviso') return;
    // A clínica pode cancelar ou mudar a consulta com o aviso aberto
    const c = proximasDe(p.id).find(x => x.id === Janela.arg.id && etapa(x));
    if (c) { const h = JANELAS.aviso(c); if (h !== Janela.html) abrir('aviso', { id: c.id }, 'av ' + etapa(c)); return; }
    fechar();
  }
  const c = proximasDe(p.id).find(x => etapa(x) && !Pac.vistos.has(chaveAviso(x)) && !x.avisosVistos?.[etapa(x)]);
  if (c) abrir('aviso', { id: c.id }, 'av ' + etapa(c));
};

// ---------- Entrar ----------
// Guarda por 1 hora em que passo a pessoa está: ela sai do app para ler o e-mail e volta
const guardarPasso = () => lsSet('ic-passo', Pac.passo ? JSON.stringify({ passo: Pac.passo, modo: Pac.modo, email: Pac.email, codigo: Pac.codigo, t: Date.now() }) : null);
const passo = p => { Pac.passo = p; guardarPasso(); pintar(); $('.lg input')?.focus({ preventScroll: true }); };
const lerCodigo = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const RUIM = 'Código não encontrado ou vencido. Confira com a clínica.';
const usarCodigo = c => rpc('ic_usar_codigo', { p_codigo: c, p_termo: CFG.termo });
const entrarNoApp = async () => {
  let q = await rpc('ic_quem_sou');
  if (q.equipe) { await sb.auth.signOut({ scope: 'local' }); passo(''); return erroLogin('Esta conta é da equipe. Use o app da clínica.'); }
  if (!q.paciente) {
    const c = Pac.codigo; Pac.codigo = '';
    if (!c || !await usarCodigo(c)) { passo('convite'); if (c) erroLogin(RUIM); return; }
    q = await rpc('ic_quem_sou');
  }
  Object.assign(Pac, { id: q.paciente, aba: 'proximas', passo: '', codigo: '' }); guardarPasso();
  if (await abrirDados()) { scrollTo(0, 0); verAvisos(); }
};
const comecar = async () => {
  try { const g = JSON.parse(lsGet('ic-passo')); if (g && Date.now() - g.t < 36e5) Object.assign(Pac, { passo: g.passo, modo: g.modo, email: g.email, codigo: g.codigo }); } catch {}
  const { data } = await sb.auth.getSession();
  if (!data.session) { Banco.estado = 'fechado'; if (Pac.passo === 'convite') Pac.passo = ''; return pintar(); }
  Banco.estado = 'abrindo'; pintar();
  try { await entrarNoApp(); if (Banco.estado === 'abrindo') { Banco.estado = 'fechado'; pintar(); } } catch (e) { Banco.estado = 'fora'; Banco.erro = motivo(e); pintar(); }
};
const sairDaConta = async aviso => { fecharDados(); fechar(); Object.assign(Pac, { id: '', modo: 'entrar', passo: '', codigo: '', noticia: '' }); Avisos.estado = ''; guardarPasso(); await sb.auth.signOut({ scope: 'local' }).catch(() => {}); pintar(); scrollTo(0, 0); if (aviso) toast(aviso); };
sb.auth.onAuthStateChange(ev => { if (ev === 'SIGNED_OUT' && Pac.id) setTimeout(() => sairDaConta('Sua entrada venceu. Entre de novo.'), 0); });
const mandarCodigo = async criar => {
  const { error } = await sb.auth.signInWithOtp({ email: Pac.email, options: { shouldCreateUser: criar } });
  // Não conta para ninguém se um e-mail é de paciente ou não
  if (error && !/signups? not allowed|user not found/i.test(error.message)) throw error;
};
Object.assign(ENVIOS, {
  criarConta: async f => {
    Pac.email = f.get('email').trim().toLowerCase(); Pac.codigo = lerCodigo(f.get('codigo'));
    if (Pac.codigo.length !== 9) return erroLogin('O código tem 3 letras e mais 6 letras ou números, como ANA-4T8KQ2.');
    if (CFG.email) { await mandarCodigo(true); return passo('email'); }
    // Só na versão de teste: entra sem conferir o e-mail
    const { data, error } = await sb.auth.signUp({ email: Pac.email, password: crypto.randomUUID() + crypto.randomUUID() });
    if (error && /already/i.test(error.message)) return erroLogin('Este e-mail já tem conta. Use outro.');
    if (error) throw error;
    if (!data.session) return erroLogin('No Supabase, desligue "Confirm email" para testar, ou configure o envio de e-mails.');
    await entrarNoApp();
  },
  entrar: async f => {
    if (!CFG.email) return erroLogin('Na versão de teste, a entrada por e-mail ainda está desligada. Peça um código novo à clínica e crie a conta de novo.');
    Pac.email = f.get('email').trim().toLowerCase(); Pac.codigo = ''; await mandarCodigo(false); passo('email');
  },
  codigoEmail: async f => {
    const { error } = await sb.auth.verifyOtp({ email: Pac.email, token: f.get('ot').replace(/\D/g, ''), type: 'email' });
    if (error) { if (semRede(error) || error.status === 429) throw error; return erroLogin('Código errado ou vencido. Confira ou peça outro.'); }
    await entrarNoApp();
  },
  convite: async f => { const c = lerCodigo(f.get('codigo')); if (!await usarCodigo(c)) return erroLogin(RUIM); await entrarNoApp(); },
});
Object.assign(ACOES, {
  modo: d => { Pac.modo = d.v; pintar(); $('.lg input')?.focus({ preventScroll: true }); },
  reenviar: async (d, b) => { b.disabled = true; try { await mandarCodigo(Pac.modo === 'criar'); toast('Outro código a caminho. Use o mais novo.'); } catch (e) { erroLogin(motivo(e)); } setTimeout(() => { b.disabled = false; }, 60000); },
  trocarEmail: () => passo(''),
  sair: async () => { await soltarAparelho(); sairDaConta(); },
  aba: d => { Pac.aba = d.v; Pac.noticia = ''; pintar(); scrollTo(0, 0); },
  confirmar: async d => { if (await mudar('consultas', d.id, { confirmou: Date.now(), remarcar: null }, () => rpc('ic_responder_consulta', { p_consulta: d.id, p_resposta: 'confirmar' }))) toast('Presença confirmada. A clínica já está vendo.'); },
  // Espera o WhatsApp abrir antes de redesenhar a tela
  remarcar: d => { setTimeout(() => mudar('consultas', d.id, { remarcar: Date.now(), confirmou: null }, () => rpc('ic_responder_consulta', { p_consulta: d.id, p_resposta: 'remarcar' })), 400); },
  entendi: d => { const c = achar('consultas', d.id); fechar(); if (!c) return; const e = etapa(c); Pac.vistos.add(chaveAviso(c)); if (e) mudar('consultas', c.id, { avisosVistos: { ...c.avisosVistos, [e]: Date.now() } }, () => rpc('ic_aviso_visto', { p_consulta: c.id, p_etapa: e })); },
  agenda: async d => { const c = achar('consultas', d.id); if (await baixar(`consulta-${c.data}.ics`, agendaIcs(c), 'text/calendar')) toast('Abra o arquivo no celular para pôr na agenda.'); },
  verReceita: d => { const r = achar('receitas', d.id); abrir('receita', { id: d.id }, 'larga'); if (r && !r.vista) mudar('receitas', d.id, { vista: Date.now() }, () => rpc('ic_receita_vista', { p_receita: d.id })); },
  lerNoticia: d => { Pac.noticia = d.id; pintar(); scrollTo(0, 0); },
  voltarNoticias: () => { Pac.noticia = ''; pintar(); scrollTo(0, 0); },
  fecharInsta: () => { Pac.instaFechado = Pac.id; lsSet(chaveInsta(), '1'); pintar(); },
  meusDados: async () => { try { await baixar('meus-dados-image-clinic.json', JSON.stringify(await rpc('ic_meus_dados'), null, 2), 'application/json'); } catch (e) { toast(motivo(e)); } },
  pedirApagar: () => abrir('certeza', { titulo: 'Apagar minha conta', texto: 'Seu e-mail e sua entrada saem do app agora, e isso não pode ser desfeito. As receitas e consultas continuam guardadas só na clínica, que pode ser obrigada por lei a manter o prontuário.', sim: 'Apagar minha conta', acao: 'apagarConta', id: '' }),
  apagarConta: async () => { try { await rpc('ic_apagar_conta'); lsSet('ic-avisos', null); await sairDaConta('Sua conta foi apagada.'); } catch (e) { fechar(); toast(motivo(e)); } },
});
