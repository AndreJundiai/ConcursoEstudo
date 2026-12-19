/* ConcursoEstudo — app principal (sem dependências, roda offline). */
(function () {
  'use strict';

  // ================= Utilidades =================
  const $ = s => document.querySelector(s);
  const main = $('#main');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const LETRAS = ['A', 'B', 'C', 'D', 'E'];
  const DIA = 86400000;
  const hoje = () => new Date().toISOString().slice(0, 10);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pct = (a, t) => (t ? Math.round((100 * a) / t) : 0);
  const fmtTempo = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return (h ? h + ':' : '') + String(m).padStart(2, '0') + ':' + String(x).padStart(2, '0'); };
  const temaNome = id => (TEMAS.find(t => t.id === id) || { nome: id }).nome;

  // ================= Estado (localStorage) =================
  const KEY = 'concursoestudo_v1';
  const padrao = () => ({ q: {}, f: {}, dias: {}, sims: [], custom: [], pesos: {}, meta: 30, gen: {} });
  let S;
  try { S = Object.assign(padrao(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { S = padrao(); }
  let nuvem = null, timerNuvem = null, gravando = false, pendenteNuvem = false;
  const salvar = () => {
    S.salvoEm = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* armazenamento cheio/bloqueado */ }
    if (nuvem) { clearTimeout(timerNuvem); timerNuvem = setTimeout(gravarNuvem, 1500); }
  };
  async function gravarNuvem() {
    if (!nuvem) return;
    if (gravando) { pendenteNuvem = true; return; }
    gravando = true;
    try { await nuvem.set({ json: JSON.stringify(S), salvoEm: S.salvoEm || Date.now() }); statusNuvem('Progresso salvo na sua conta'); }
    catch (e) { statusNuvem('Salvo só neste navegador'); }
    gravando = false;
    if (pendenteNuvem) { pendenteNuvem = false; gravarNuvem(); }
  }
  function statusNuvem(t) { const el = document.getElementById('nuvem'); if (el) el.textContent = t; }
  // Conecta ao armazenamento da conta (quando a página roda como artefato no Claude).
  (async function conectarNuvem() {
    try {
      if (!window.claude || !window.claude.use) return;
      const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
      if (!db || !user) return;
      const id = await user.id();
      if (!id) return;
      const ref = db.doc('data/users/' + id + '/estado/progresso');
      const snap = await ref.get();
      if (snap.exists) {
        const d = snap.data();
        if ((d.salvoEm || 0) > (S.salvoEm || 0)) {
          S = Object.assign(padrao(), JSON.parse(d.json));
          try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ }
          nuvem = ref; statusNuvem('Progresso carregado da sua conta');
          if (!document.querySelector('.questao') && !document.querySelector('.flash')) ir(viewAtual);
          return;
        }
      } else if (snap.metadata && snap.metadata.fromCache) return; // sem resposta do servidor: não sobrescreve
      nuvem = ref;
      if ((S.salvoEm || 0) > ((snap.exists && snap.data().salvoEm) || 0)) gravarNuvem();
      else statusNuvem('Progresso salvo na sua conta');
    } catch (e) { /* fica só no navegador */ }
  })();

  // Questões reais de provas da Fuvest: normaliza para o formato interno (correta primeiro).
  const PROVA_REAL = (window.PROVAS_REAIS || [])[0];
  const REAIS = (window.QUESTOES_REAIS || []).map(q => {
    const ci = LETRAS.indexOf(q.c);
    return {
      id: `${PROVA_REAL.id}-q${String(q.n).padStart(2, '0')}`, tema: q.tema, dif: q.dif, enun: q.enun, cod: q.cod,
      alt: [q.alt[ci]].concat(q.alt.filter((_, i) => i !== ci)), exp: q.exp, ci, n: q.n, real: true,
      fonte: `Fuvest 2025 · Téc. Informática USP · Q${String(q.n).padStart(2, '0')}`
    };
  });
  const todasQuestoes = () => QUESTOES.concat(REAIS, S.custom || []);
  const questaoPorId = id => todasQuestoes().find(q => q.id === id);
  const peso = t => (S.pesos[t.id] ?? t.peso);

  // ================= Repetição espaçada (SM-2 simplificado) =================
  // nota: 0 = errei, 1 = difícil, 2 = bom, 3 = fácil
  function agendar(rec, nota) {
    rec.ef = rec.ef || 2.5; rec.iv = rec.iv || 0; rec.n = rec.n || 0;
    if (nota === 0) {
      rec.n = 0; rec.iv = 0; rec.ef = Math.max(1.3, rec.ef - 0.2);
      rec.due = Date.now() + 10 * 60 * 1000; // volta em 10 min
    } else {
      rec.n++;
      if (rec.n === 1) rec.iv = [0, 1, 1, 3][nota];
      else if (rec.n === 2) rec.iv = [0, 2, 4, 7][nota];
      else rec.iv = Math.round(rec.iv * rec.ef * [0, 0.6, 1, 1.3][nota]);
      rec.ef = Math.max(1.3, rec.ef + [0, -0.15, 0, 0.15][nota]);
      rec.due = Date.now() + rec.iv * DIA;
    }
    rec.last = Date.now();
    return rec;
  }

  function registrarQuestao(q, acertou, segundos, origem) {
    const d = S.dias[hoje()] || (S.dias[hoje()] = { a: 0, e: 0 });
    acertou ? d.a++ : d.e++;
    if (q.gerada) {
      const g = S.gen[q.tema] || (S.gen[q.tema] = { a: 0, e: 0 });
      acertou ? g.a++ : g.e++;
    } else {
      const r = S.q[q.id] || (S.q[q.id] = { a: 0, e: 0 });
      acertou ? r.a++ : r.e++;
      r.ult = acertou ? 1 : 0;
      // Acerto rápido (< 25 s) conta como "fácil"; no simulado não há pressa extra.
      const nota = !acertou ? 0 : (segundos < 25 && origem !== 'sim' ? 3 : 2);
      agendar(r, nota);
    }
    salvar();
  }

  function statsTema(temaId) {
    const qs = todasQuestoes().filter(q => q.tema === temaId);
    let a = 0, e = 0, vistas = 0;
    for (const q of qs) { const r = S.q[q.id]; if (r) { a += r.a; e += r.e; vistas++; } }
    const g = S.gen[temaId]; if (g) { a += g.a; e += g.e; }
    return { total: qs.length, vistas, a, e, acc: a + e ? a / (a + e) : null };
  }

  // Prioridade = peso do edital × fraqueza (acerto suavizado) × falta de cobertura.
  function prioridades() {
    return TEMAS.map(t => {
      const s = statsTema(t.id);
      const accSuave = (s.a + 1) / (s.a + s.e + 2);
      const cobertura = s.total ? s.vistas / s.total : 1;
      const p = peso(t) * (1 - accSuave + 0.15) * (1.2 - 0.5 * cobertura);
      let motivo;
      if (s.a + s.e === 0) motivo = 'ainda não estudado';
      else if (s.acc < 0.6) motivo = `acerto baixo (${pct(s.a, s.a + s.e)}%)`;
      else if (cobertura < 0.5) motivo = `só ${Math.round(cobertura * 100)}% das questões vistas`;
      else motivo = `manter: ${pct(s.a, s.a + s.e)}% de acerto`;
      return { t, s, p: peso(t) === 0 ? 0 : p, motivo };
    }).sort((x, y) => y.p - x.p);
  }

  function pendentes() {
    const agora = Date.now();
    const qs = Object.entries(S.q).filter(([id, r]) => r.due && r.due <= agora && questaoPorId(id)).map(([id]) => id);
    const fs = Object.entries(S.f).filter(([id, r]) => r.due && r.due <= agora && FLASHCARDS.find(c => c.id === id)).map(([id]) => id);
    return { qs, fs, total: qs.length + fs.length };
  }

  function sequenciaDias() {
    let n = 0; const d = new Date();
    if (!S.dias[hoje()]) d.setDate(d.getDate() - 1); // ainda não estudou hoje: conta até ontem
    for (;;) {
      const k = d.toISOString().slice(0, 10);
      const r = S.dias[k];
      if (r && r.a + r.e > 0) { n++; d.setDate(d.getDate() - 1); } else break;
    }
    return n;
  }

  function atualizarBadge() {
    const p = pendentes().total;
    $('#badge-rev').textContent = p ? p : '';
  }

  // ================= Diálogo (confirm/alert não funcionam em artefatos) =================
  function perguntar(texto, okTxt, aoConfirmar) {
    const fundo = document.createElement('div');
    fundo.className = 'modal-fundo';
    fundo.innerHTML = `<div class="modal card" role="dialog" aria-modal="true"><p>${esc(texto)}</p>
      <div class="acoes">${aoConfirmar ? `<button class="btn" data-m="ok">${esc(okTxt || 'Confirmar')}</button><button class="btn sec" data-m="nao">Cancelar</button>` : '<button class="btn" data-m="nao">OK</button>'}</div></div>`;
    const fechar = () => { fundo.remove(); document.removeEventListener('keydown', esc_, true); };
    const esc_ = e => { if (e.key === 'Escape') { e.stopPropagation(); fechar(); } };
    fundo.onclick = e => { const b = e.target.closest('[data-m]'); if (e.target === fundo || (b && b.dataset.m === 'nao')) fechar(); else if (b) { fechar(); aoConfirmar(); } };
    document.addEventListener('keydown', esc_, true);
    document.body.appendChild(fundo);
    fundo.querySelector('button').focus();
  }

  // ================= Navegação =================
  let viewAtual = 'painel';
  let limparView = null; // função de limpeza (timers) da view atual
  let teclas = null;     // handler de teclado da view atual

  function ir(view, opts) {
    if (limparView) { limparView(); limparView = null; }
    teclas = null;
    main.onclick = null; main.onchange = null;
    viewAtual = view;
    document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('ativo', b.dataset.view === view));
    (VIEWS[view] || VIEWS.painel)(opts || {});
    atualizarBadge();
    window.scrollTo(0, 0);
  }
  $('#nav').addEventListener('click', e => { const b = e.target.closest('button[data-view]'); if (b) ir(b.dataset.view); });

  document.addEventListener('keydown', e => {
    if (e.target.matches('input, textarea, select') || document.querySelector('.modal-fundo')) return;
    if (teclas) teclas(e);
  });

  // ================= Componente: questão =================
  // Prepara uma questão para exibição: embaralha alternativas e guarda a posição da correta.
  // ordemOriginal: questões reais mantêm as alternativas exatamente como na prova (A–E originais).
  function preparar(q, ordemOriginal) {
    const perm = ordemOriginal && q.real
      ? [0, 1, 2, 3, 4].map(i => (i === q.ci ? 0 : i < q.ci ? i + 1 : i))
      : shuffle([0, 1, 2, 3, 4].slice(0, q.alt.length));
    return { q, perm, correta: perm.indexOf(0) };
  }

  function htmlQuestao(p, cab, escolha, mostrarGabarito) {
    const q = p.q;
    const dif = ['', 'fácil', 'médio', 'difícil'][q.dif || 2];
    return `
      <div class="card questao">
        <div class="q-meta">${cab || ''}<span class="tag">${esc(temaNome(q.tema))}</span><span class="tag t-${q.dif || 2}">${dif}</span>${q.fonte ? `<span class="tag ${q.real ? 'real' : ''}">${q.real ? '★ ' : ''}${esc(q.fonte)}</span>` : ''}${q.gerada ? '<span class="tag">gerada</span>' : ''}</div>
        <p class="enun">${esc(q.enun)}</p>
        ${q.cod ? `<pre class="cod">${esc(q.cod)}</pre>` : ''}
        <ol class="alts">
          ${p.perm.map((orig, i) => {
            let cls = '';
            if (mostrarGabarito) { if (i === p.correta) cls = 'certa'; else if (i === escolha) cls = 'errada'; }
            else if (i === escolha) cls = 'marcada';
            return `<li><button class="alt ${cls}" data-alt="${i}" ${mostrarGabarito ? 'disabled' : ''}><b>${LETRAS[i]}</b><span>${esc(q.alt[orig])}</span></button></li>`;
          }).join('')}
        </ol>
        ${mostrarGabarito ? `<div class="explic ${escolha === p.correta ? 'ok' : 'nok'}">
            <strong>${escolha === p.correta ? '✔ Correto!' : escolha == null ? 'Sem resposta.' : '✘ Errado.'}</strong> Gabarito: <b>${LETRAS[p.correta]}</b>
            <p>${esc(q.exp || 'Sem explicação cadastrada.')}</p></div>` : ''}
      </div>`;
  }

  function teclaAlternativa(e) {
    const k = e.key.toUpperCase();
    let i = LETRAS.indexOf(k);
    if (i < 0 && /^[1-5]$/.test(k)) i = Number(k) - 1;
    return i;
  }

  // ================= VIEW: Painel =================
  function viewPainel() {
    const totalA = Object.values(S.dias).reduce((s, d) => s + d.a, 0);
    const totalE = Object.values(S.dias).reduce((s, d) => s + d.e, 0);
    const hojeD = S.dias[hoje()] || { a: 0, e: 0 };
    const feitasHoje = hojeD.a + hojeD.e;
    const pend = pendentes();
    const prio = prioridades();
    const top = prio.filter(x => x.p > 0).slice(0, 3);
    const ultimos = Array.from({ length: 14 }, (_, i) => { const d = new Date(Date.now() - (13 - i) * DIA); const k = d.toISOString().slice(0, 10); return { k, d: S.dias[k] || { a: 0, e: 0 } }; });
    const maxDia = Math.max(1, ...ultimos.map(x => x.d.a + x.d.e));

    main.innerHTML = `
      <section class="grade-stats">
        <div class="stat"><span>${totalA + totalE}</span><small>questões respondidas</small></div>
        <div class="stat"><span>${pct(totalA, totalA + totalE)}%</span><small>acerto geral</small></div>
        <div class="stat"><span>${sequenciaDias()} 🔥</span><small>dias seguidos</small></div>
        <div class="stat clicavel" data-ir="revisao"><span>${pend.total}</span><small>revisões pendentes</small></div>
      </section>

      <section class="card">
        <h2>Meta de hoje</h2>
        <div class="meta-linha">
          <div class="barra grande"><div style="width:${Math.min(100, pct(feitasHoje, S.meta))}%"></div></div>
          <span>${feitasHoje} / <input id="meta" type="number" min="5" max="500" value="${S.meta}"> questões</span>
        </div>
      </section>

      <section class="card destaque">
        <h2>Plano de hoje (gerado pelo seu desempenho)</h2>
        <ol class="plano">
          ${pend.total ? `<li><b>1º Revisão espaçada:</b> ${pend.qs.length} questões e ${pend.fs.length} flashcards vencidos. <button class="btn" data-ir="revisao">Revisar agora</button></li>` : '<li><b>Revisão:</b> nada vencido hoje. 👍</li>'}
          ${top.map(x => `<li><b>${esc(x.t.nome)}</b> — ${esc(x.motivo)}. <button class="btn" data-treinar="${x.t.id}">Treinar 10 questões</button> <button class="btn sec" data-resumo="${x.t.id}">Ler resumo</button></li>`).join('')}
          <li><b>Semanal:</b> faça 1 simulado cronometrado para treinar ritmo de prova. <button class="btn sec" data-ir="simulado">Simulado</button></li>
        </ol>
        <p class="dica">Método: revisão primeiro (consolida memória), depois os temas mais fracos e de maior peso, e por último o resumo para fechar lacunas. Errou? A questão volta automaticamente na revisão.</p>
      </section>

      ${PROVA_REAL ? (() => { const tot = PROVA_REAL.distribuicao.reduce((s, x) => s + x[1], 0); const mx = Math.max(...PROVA_REAL.distribuicao.map(x => x[1]));
        const sr = REAIS.reduce((o, q) => { const r = S.q[q.id]; if (r) { o.v++; o.a += r.ult ? 1 : 0; } return o; }, { v: 0, a: 0 });
        return `<section class="card">
        <h2>Raio-X da prova real: ${esc(PROVA_REAL.nome)}</h2>
        <p class="dica">Quantas das 60 questões objetivas caíram de cada assunto. Bancos de dados, programação e desenvolvimento web não foram cobrados nesse cargo.</p>
        <div class="raio">${PROVA_REAL.distribuicao.map(([nome, q]) => `<div class="raio-l"><span>${esc(nome)}</span><div class="raio-b"><div style="width:${(q / mx) * 100}%"></div></div><b>${q}</b><small>${pct(q, tot)}%</small></div>`).join('')}</div>
        <p>Questões reais no app: <b>${REAIS.length}</b> · já respondidas: <b>${sr.v}</b>${sr.v ? ` · acertou na última tentativa: <b>${pct(sr.a, sr.v)}%</b>` : ''}</p>
        <div class="acoes"><button class="btn" data-ir="simulado">Refazer a prova real</button> <button class="btn sec" data-reais="1">Treinar só questões reais</button></div>
      </section>`; })() : ''}

      <section class="card">
        <h2>Desempenho por tema</h2>
        <p class="dica">Ajuste o <b>peso</b> (0 a 3) de acordo com o edital do seu concurso — 0 tira o tema do plano.</p>
        <table class="tabela">
          <thead><tr><th>Tema</th><th>Peso</th><th>Vistas</th><th>Acerto</th><th></th></tr></thead>
          <tbody>
          ${TEMAS.map(t => { const s = statsTema(t.id); const acc = s.acc == null ? null : Math.round(s.acc * 100);
            return `<tr>
              <td>${esc(t.nome)}</td>
              <td><input class="peso" type="number" min="0" max="3" data-peso="${t.id}" value="${peso(t)}"></td>
              <td>${s.vistas}/${s.total}</td>
              <td><div class="barra"><div class="${acc == null ? '' : acc < 60 ? 'ruim' : acc < 80 ? 'medio' : 'bom'}" style="width:${acc || 0}%"></div></div> ${acc == null ? '—' : acc + '%'}</td>
              <td><button class="btn mini" data-treinar="${t.id}">Treinar</button></td></tr>`; }).join('')}
          </tbody>
        </table>
      </section>

      <section class="card">
        <h2>Últimos 14 dias</h2>
        <div class="grafico">
          ${ultimos.map(x => { const t = x.d.a + x.d.e; return `<div class="col" title="${x.k}: ${t} questões, ${pct(x.d.a, t)}% de acerto">
              <div class="pilha" style="height:${(t / maxDia) * 100}%"><div class="a" style="height:${pct(x.d.a, t)}%"></div></div>
              <small>${x.k.slice(8)}</small></div>`; }).join('')}
        </div>
        <p class="legenda"><span class="sw a"></span> acertos <span class="sw e"></span> erros</p>
      </section>

      ${S.sims.length ? `<section class="card"><h2>Simulados</h2><table class="tabela"><thead><tr><th>Data</th><th>Questões</th><th>Acerto</th><th>Tempo</th></tr></thead><tbody>
        ${S.sims.slice(-10).reverse().map(s => `<tr><td>${esc(s.data)}</td><td>${s.n}</td><td>${pct(s.a, s.n)}%</td><td>${fmtTempo(s.tempo)}</td></tr>`).join('')}
      </tbody></table></section>` : ''}
    `;

    main.onclick = e => {
      const t = e.target.closest('[data-treinar],[data-ir],[data-resumo],[data-reais]');
      if (!t) return;
      if (t.dataset.reais) ir('treino', { modo: 'reais' });
      else if (t.dataset.treinar) ir('treino', { tema: t.dataset.treinar, auto: true });
      else if (t.dataset.resumo) ir('resumos', { tema: t.dataset.resumo });
      else ir(t.dataset.ir);
    };
    main.onchange = e => {
      if (e.target.id === 'meta') { S.meta = Math.max(5, Number(e.target.value) || 30); salvar(); viewPainel(); }
      if (e.target.dataset.peso) { S.pesos[e.target.dataset.peso] = Math.min(3, Math.max(0, Number(e.target.value) || 0)); salvar(); viewPainel(); }
    };
  }

  // ================= VIEW: Treino =================
  function viewTreino(opts) {
    const temaSel = opts.tema || '';
    main.innerHTML = `
      <section class="card">
        <h2>Treinar</h2>
        <div class="form-linha">
          <label>Tema
            <select id="t-tema"><option value="">Todos os temas</option>
              ${TEMAS.map(t => `<option value="${t.id}" ${t.id === temaSel ? 'selected' : ''}>${esc(t.nome)} (${statsTema(t.id).total})</option>`).join('')}
            </select></label>
          <label>Modo
            <select id="t-modo">
              <option value="novas">Inéditas primeiro</option>
              <option value="aleatorio">Aleatório</option>
              <option value="erradas">Só as que errei</option>
              <option value="reais">★ Só questões reais da Fuvest (${REAIS.length})</option>
              <option value="dificeis">Só difíceis</option>
              ${Object.entries(GERADORES).map(([k, g]) => `<option value="gen:${k}">${esc(g.nome)}</option>`).join('')}
            </select></label>
          <label>Quantidade
            <select id="t-qtd"><option>5</option><option selected>10</option><option>20</option><option>40</option></select></label>
          <button class="btn" id="t-ir">Começar</button>
        </div>
        <p class="dica">Os modos "infinitos" geram exercícios novos de cálculo a cada vez — ideal para automatizar sub-redes, bases e chmod, que caem com frequência.</p>
      </section>
      <div id="t-area"></div>`;
    $('#t-ir').onclick = () => iniciar();
    if (opts.auto) iniciar();
    if (opts.modo) { $('#t-modo').value = opts.modo; iniciar(); }

    function montarFila(tema, modo, qtd) {
      if (modo.startsWith('gen:')) return { gerador: GERADORES[modo.slice(4)], qtd };
      let qs = todasQuestoes().filter(q => !tema || q.tema === tema);
      if (modo === 'erradas') qs = qs.filter(q => S.q[q.id] && S.q[q.id].e > 0).sort((a, b) => (S.q[b.id].e - S.q[b.id].a) - (S.q[a.id].e - S.q[a.id].a));
      else if (modo === 'reais') qs = shuffle(qs.filter(q => q.real));
      else if (modo === 'dificeis') qs = shuffle(qs.filter(q => (q.dif || 2) === 3));
      else if (modo === 'novas') qs = shuffle(qs.filter(q => !S.q[q.id])).concat(shuffle(qs.filter(q => S.q[q.id])).sort((a, b) => (S.q[a.id].ult ?? 0) - (S.q[b.id].ult ?? 0)));
      else qs = shuffle(qs);
      return { ids: qs.slice(0, qtd).map(q => q.id), qtd: Math.min(qtd, qs.length) };
    }

    function iniciar() {
      const tema = $('#t-tema').value, modo = $('#t-modo').value, qtd = Number($('#t-qtd').value);
      const fila = montarFila(tema, modo, qtd);
      if (!fila.qtd) { $('#t-area').innerHTML = `<div class="card vazio">Nenhuma questão para esse filtro. ${modo === 'erradas' ? 'Você ainda não errou questões deste tema — ótimo!' : ''}</div>`; return; }
      sessao(fila, $('#t-area'), () => viewTreino({ tema }));
    }
  }

  // Sessão genérica de perguntas com feedback imediato (usada em Treino e Revisão).
  function sessao(fila, area, aoFim, origem) {
    let i = 0, acertos = 0, atual = null, escolha = null, respondida = false, inicio = 0;
    const erradas = [];
    function proxima() {
      if (i >= fila.qtd) return fim();
      const q = fila.gerador ? fila.gerador.fn() : questaoPorId(fila.ids[i]);
      atual = preparar(q); escolha = null; respondida = false; inicio = Date.now();
      render();
    }
    function render() {
      area.innerHTML = `
        <div class="progresso"><div class="barra"><div style="width:${pct(i, fila.qtd)}%"></div></div><span>${i + 1} / ${fila.qtd} · ${acertos} acertos</span></div>
        ${htmlQuestao(atual, '', escolha, respondida)}
        ${respondida ? `<div class="acoes"><button class="btn" id="s-prox">${i + 1 >= fila.qtd ? 'Ver resultado' : 'Próxima'} ⏎</button></div>` : ''}`;
      const b = $('#s-prox'); if (b) b.focus();
    }
    function responder(k) {
      if (respondida || k < 0 || k >= atual.q.alt.length) return;
      escolha = k; respondida = true;
      const ok = k === atual.correta;
      if (ok) acertos++; else erradas.push(atual.q);
      registrarQuestao(atual.q, ok, (Date.now() - inicio) / 1000, origem);
      atualizarBadge();
      render();
    }
    function avancar() { if (respondida) { i++; proxima(); } }
    function fim() {
      teclas = null;
      area.innerHTML = `
        <div class="card resultado">
          <h2>Resultado: ${acertos} / ${fila.qtd} (${pct(acertos, fila.qtd)}%)</h2>
          <p>${pct(acertos, fila.qtd) >= 80 ? 'Excelente! Esse tema está ficando sólido.' : pct(acertos, fila.qtd) >= 60 ? 'Bom caminho. Revise as explicações das erradas.' : 'Vale ler o resumo do tema antes de tentar de novo.'}</p>
          ${erradas.length && !fila.gerador ? `<p>As ${erradas.length} questões erradas foram agendadas para revisão em 10 minutos.</p>` : ''}
          <div class="acoes"><button class="btn" id="s-de-novo">Nova sessão</button> <button class="btn sec" id="s-painel">Voltar ao painel</button></div>
        </div>`;
      $('#s-de-novo').onclick = aoFim;
      $('#s-painel').onclick = () => ir('painel');
    }
    area.onclick = e => {
      const a = e.target.closest('[data-alt]'); if (a) return responder(Number(a.dataset.alt));
      if (e.target.closest('#s-prox')) avancar();
    };
    teclas = e => {
      if (e.key === 'Enter' || (e.key === ' ' && respondida)) { e.preventDefault(); avancar(); return; }
      const k = teclaAlternativa(e); if (k >= 0) responder(k);
    };
    proxima();
  }

  // ================= VIEW: Revisão espaçada =================
  function viewRevisao() {
    const p = pendentes();
    if (!p.total) {
      const prox = Object.values(S.q).concat(Object.values(S.f)).filter(r => r.due).map(r => r.due).sort((a, b) => a - b)[0];
      main.innerHTML = `<div class="card vazio"><h2>Revisão em dia! 🎉</h2>
        <p>${prox ? `Próxima revisão: ${new Date(prox).toLocaleString('pt-BR')}.` : 'Responda questões ou flashcards para começar a alimentar a revisão espaçada.'}</p>
        <p class="dica">Cada item que você erra volta em 10 minutos; acertos voltam em 1, 3–7 dias e depois em intervalos crescentes. É isso que fixa o conteúdo a longo prazo.</p>
        <div class="acoes"><button class="btn" data-ir="treino">Treinar questões</button> <button class="btn sec" data-ir="cards">Flashcards</button></div></div>`;
      main.onclick = e => { const t = e.target.closest('[data-ir]'); if (t) ir(t.dataset.ir); };
      return;
    }
    main.innerHTML = `<section class="card"><h2>Revisão espaçada</h2><p>${p.qs.length} questões e ${p.fs.length} flashcards vencidos.</p>
      <div class="acoes">${p.qs.length ? `<button class="btn" id="r-q">Revisar questões (${p.qs.length})</button>` : ''} ${p.fs.length ? `<button class="btn" id="r-f">Revisar flashcards (${p.fs.length})</button>` : ''}</div></section>
      <div id="r-area"></div>`;
    main.onclick = null;
    const bq = $('#r-q'), bf = $('#r-f');
    if (bq) bq.onclick = () => { main.querySelector('section').remove(); sessao({ ids: shuffle(p.qs), qtd: p.qs.length }, $('#r-area'), () => ir('revisao'), 'rev'); };
    if (bf) bf.onclick = () => { main.querySelector('section').remove(); sessaoCards(shuffle(p.fs), $('#r-area'), () => ir('revisao')); };
  }

  // ================= Flashcards =================
  function sessaoCards(ids, area, aoFim) {
    let i = 0, virado = false;
    const contagem = [0, 0, 0, 0];
    function render() {
      if (i >= ids.length) {
        teclas = null;
        area.innerHTML = `<div class="card resultado"><h2>Fim dos cartões</h2>
          <p>Errei: ${contagem[0]} · Difícil: ${contagem[1]} · Bom: ${contagem[2]} · Fácil: ${contagem[3]}</p>
          <div class="acoes"><button class="btn" id="c-fim">Continuar</button></div></div>`;
        $('#c-fim').onclick = aoFim; return;
      }
      const c = FLASHCARDS.find(x => x.id === ids[i]);
      area.innerHTML = `
        <div class="progresso"><div class="barra"><div style="width:${pct(i, ids.length)}%"></div></div><span>${i + 1} / ${ids.length}</span></div>
        <div class="card flash ${virado ? 'virado' : ''}" id="c-card">
          <span class="tag">${esc(temaNome(c.tema))}</span>
          <p class="frente">${esc(c.f)}</p>
          ${virado ? `<hr><p class="verso">${esc(c.v)}</p>` : '<p class="dica">Tente lembrar a resposta antes de virar (Espaço).</p>'}
        </div>
        <div class="acoes">
          ${virado ? `
            <button class="btn nota n0" data-nota="0">1 · Errei</button>
            <button class="btn nota n1" data-nota="1">2 · Difícil</button>
            <button class="btn nota n2" data-nota="2">3 · Bom</button>
            <button class="btn nota n3" data-nota="3">4 · Fácil</button>` : '<button class="btn" id="c-virar">Virar cartão ␣</button>'}
        </div>`;
    }
    function notar(n) {
      const c = ids[i];
      agendar(S.f[c] || (S.f[c] = {}), n);
      contagem[n]++; salvar(); atualizarBadge();
      i++; virado = false; render();
    }
    area.onclick = e => {
      const n = e.target.closest('[data-nota]'); if (n) return notar(Number(n.dataset.nota));
      if (e.target.closest('#c-virar') || (e.target.closest('#c-card') && !virado)) { virado = true; render(); }
    };
    teclas = e => {
      if (i >= ids.length) return;
      if (!virado && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); virado = true; render(); }
      else if (virado && /^[1-4]$/.test(e.key)) notar(Number(e.key) - 1);
    };
    render();
  }

  function viewCards(opts) {
    const novos = t => FLASHCARDS.filter(c => (!t || c.tema === t) && !S.f[c.id]).length;
    main.innerHTML = `
      <section class="card">
        <h2>Flashcards</h2>
        <p class="dica">Memorize portas, siglas, fórmulas e definições. Cada cartão avaliado entra na revisão espaçada automaticamente.</p>
        <div class="form-linha">
          <label>Tema <select id="c-tema"><option value="">Todos</option>
            ${TEMAS.map(t => `<option value="${t.id}" ${opts.tema === t.id ? 'selected' : ''}>${esc(t.nome)}</option>`).join('')}</select></label>
          <label>Quais <select id="c-modo"><option value="novos">Novos primeiro</option><option value="todos">Todos (embaralhados)</option></select></label>
          <button class="btn" id="c-ir">Estudar 15 cartões</button>
        </div>
        <p id="c-info" class="dica"></p>
      </section>
      <div id="c-area"></div>`;
    const info = () => { $('#c-info').textContent = `${novos($('#c-tema').value)} cartões ainda não estudados neste filtro.`; };
    $('#c-tema').onchange = info; info();
    $('#c-ir').onclick = () => {
      const t = $('#c-tema').value;
      let lista = FLASHCARDS.filter(c => !t || c.tema === t);
      lista = $('#c-modo').value === 'novos' ? shuffle(lista.filter(c => !S.f[c.id])).concat(shuffle(lista.filter(c => S.f[c.id]))) : shuffle(lista);
      sessaoCards(lista.slice(0, 15).map(c => c.id), $('#c-area'), () => viewCards({ tema: t }));
    };
  }

  // ================= VIEW: Simulado =================
  function viewSimulado() {
    main.innerHTML = `
      <section class="card">
        <h2>Simulado cronometrado</h2>
        <p>Simula condições de prova: sem gabarito durante a resolução, tempo limitado e questões distribuídas pelos pesos dos temas. No fim, você recebe o relatório por tema e as erradas vão para a revisão.</p>
        <div class="form-linha">
          <label>Questões <select id="sm-n"><option>10</option><option selected>20</option><option>40</option><option>60</option></select></label>
          <label>Minutos por questão <select id="sm-t"><option>2</option><option selected>3</option><option>4</option></select></label>
          <button class="btn" id="sm-ir">Iniciar simulado</button>
        </div>
        <p class="dica">A prova real de 2025 teve 4 horas para 60 objetivas e 1 dissertativa (cerca de 3 min por objetiva, com folga para a dissertativa).</p>
      </section>
      ${PROVA_REAL ? `<section class="card destaque">
        <h2>★ Refazer a prova real: ${esc(PROVA_REAL.nome)}</h2>
        <p>${REAIS.length} questões oficiais, na ordem e com as alternativas exatamente como na prova, corrigidas pelo gabarito oficial da Fuvest. Tempo: ${Math.round(REAIS.length * 3)} minutos (3 min por questão).</p>
        <p class="dica">Ficaram de fora as questões que dependem de imagens ou de textos longos de terceiros; resolva-as no <a href="${esc(PROVA_REAL.url)}" target="_blank" rel="noopener">PDF oficial da prova</a>.</p>
        <div class="acoes"><button class="btn" id="sm-real">Iniciar prova real</button></div>
      </section>
      <section class="card">
        <h2>Questão dissertativa da prova 2025</h2>
        <pre class="cod texto">${esc(PROVA_REAL.dissertativa.enun)}</pre>
        <textarea id="sm-diss" rows="8" placeholder="Escreva sua resposta aqui (fica salva neste navegador) e só depois compare com a resposta esperada."></textarea>
        <details class="gabarito-diss"><summary>Ver resposta esperada e critérios oficiais</summary><pre class="cod texto">${esc(PROVA_REAL.dissertativa.resposta)}</pre></details>
      </section>` : ''}`;
    $('#sm-ir').onclick = () => iniciarSimulado(Number($('#sm-n').value), Number($('#sm-t').value));
    const br = $('#sm-real'); if (br) br.onclick = () => iniciarSimulado(REAIS.length, 3, REAIS.slice().sort((a, b) => a.n - b.n));
    const ds = $('#sm-diss');
    if (ds) { ds.value = S.diss || ''; ds.oninput = () => { S.diss = ds.value; salvar(); }; }
  }

  function sortearPorPeso(n) {
    const porTema = {};
    for (const q of shuffle(todasQuestoes())) (porTema[q.tema] = porTema[q.tema] || []).push(q);
    const temas = TEMAS.filter(t => peso(t) > 0 && porTema[t.id]);
    const somaP = temas.reduce((s, t) => s + peso(t), 0) || 1;
    const escolhidas = [];
    for (const t of temas) escolhidas.push(...porTema[t.id].splice(0, Math.round((n * peso(t)) / somaP)));
    const resto = shuffle(temas.flatMap(t => porTema[t.id]));
    while (escolhidas.length < n && resto.length) escolhidas.push(resto.pop());
    return shuffle(escolhidas.slice(0, n));
  }

  function iniciarSimulado(n, minPorQ, fixas) {
    const qs = fixas ? fixas.map(q => preparar(q, true)) : sortearPorPeso(n).map(q => preparar(q));
    const resp = new Array(qs.length).fill(null);
    const dur = qs.length * minPorQ * 60;
    const inicio = Date.now();
    let i = 0, encerrado = false;
    const timer = setInterval(tick, 1000);
    limparView = () => clearInterval(timer);

    function restante() { return dur - (Date.now() - inicio) / 1000; }
    function tick() {
      const el = $('#sm-relogio'); if (!el) return;
      const r = restante();
      el.textContent = fmtTempo(r);
      el.classList.toggle('alerta', r < 300);
      if (r <= 0) encerrar();
    }
    function render() {
      main.innerHTML = `
        <div class="sim-topo card">
          <span>Simulado · ${resp.filter(x => x != null).length}/${qs.length} respondidas</span>
          <span class="relogio" id="sm-relogio">${fmtTempo(restante())}</span>
          <button class="btn sec" id="sm-fim">Entregar</button>
        </div>
        <div class="sim-grade">${qs.map((_, k) => `<button class="${k === i ? 'atual' : ''} ${resp[k] != null ? 'feita' : ''}" data-ir-q="${k}">${k + 1}</button>`).join('')}</div>
        ${htmlQuestao(qs[i], `<span class="tag">Questão ${i + 1}</span>`, resp[i], false)}
        <div class="acoes"><button class="btn sec" id="sm-ant" ${i === 0 ? 'disabled' : ''}>← Anterior</button> <button class="btn" id="sm-prox">${i === qs.length - 1 ? 'Revisar grade' : 'Próxima →'}</button></div>`;
    }
    function encerrar() {
      if (encerrado) return; encerrado = true;
      clearInterval(timer); limparView = null; teclas = null;
      const tempo = Math.min(dur, (Date.now() - inicio) / 1000);
      let a = 0; const porTema = {};
      qs.forEach((p, k) => {
        const ok = resp[k] === p.correta; if (ok) a++;
        const t = porTema[p.q.tema] || (porTema[p.q.tema] = { a: 0, n: 0 }); t.n++; if (ok) t.a++;
        if (resp[k] != null) registrarQuestao(p.q, ok, 999, 'sim');
      });
      S.sims.push({ data: new Date().toLocaleString('pt-BR') + (fixas ? ' · prova real 2025' : ''), n: qs.length, a, tempo });
      salvar();
      main.innerHTML = `
        <section class="card resultado">
          <h2>Resultado: ${a}/${qs.length} (${pct(a, qs.length)}%) em ${fmtTempo(tempo)}</h2>
          <table class="tabela"><thead><tr><th>Tema</th><th>Acertos</th><th>%</th></tr></thead><tbody>
            ${Object.entries(porTema).sort((x, y) => x[1].a / x[1].n - y[1].a / y[1].n).map(([t, v]) => `<tr><td>${esc(temaNome(t))}</td><td>${v.a}/${v.n}</td><td>${pct(v.a, v.n)}%</td></tr>`).join('')}
          </tbody></table>
          <p class="dica">Temas no topo da tabela são os mais fracos neste simulado — priorize-os. Questões em branco não entram na estatística.</p>
          <div class="acoes"><button class="btn" id="sm-novo">Novo simulado</button> <button class="btn sec" id="sm-painel">Painel</button></div>
        </section>
        <h2 class="sub">Correção comentada</h2>
        ${qs.map((p, k) => htmlQuestao(p, `<span class="tag">Questão ${k + 1}</span>`, resp[k], true)).join('')}`;
      main.onclick = e => { if (e.target.id === 'sm-novo') viewSimulado(); if (e.target.id === 'sm-painel') ir('painel'); };
      atualizarBadge();
    }
    main.onclick = e => {
      if (encerrado) return;
      const a = e.target.closest('[data-alt]'); if (a) { resp[i] = Number(a.dataset.alt); render(); return; }
      const g = e.target.closest('[data-ir-q]'); if (g) { i = Number(g.dataset.irQ); render(); return; }
      if (e.target.id === 'sm-ant' && i > 0) { i--; render(); }
      if (e.target.id === 'sm-prox') { if (i < qs.length - 1) { i++; render(); } else window.scrollTo(0, 0); }
      if (e.target.id === 'sm-fim') {
        const branco = resp.filter(x => x == null).length;
        perguntar(branco ? `Há ${branco} questões em branco. Entregar mesmo assim?` : 'Entregar o simulado?', 'Entregar', encerrar);
      }
    };
    teclas = e => {
      if (encerrado) return;
      if (e.key === 'ArrowRight' || e.key === 'Enter') { if (i < qs.length - 1) { i++; render(); } return; }
      if (e.key === 'ArrowLeft') { if (i > 0) { i--; render(); } return; }
      const k = teclaAlternativa(e); if (k >= 0 && k < qs[i].q.alt.length) { resp[i] = k; render(); }
    };
    render();
  }

  // ================= VIEW: Resumos =================
  function viewResumos(opts) {
    const t = opts.tema || TEMAS[0].id;
    main.innerHTML = `
      <div class="resumos">
        <aside class="card lista-temas">${TEMAS.map(x => `<button class="${x.id === t ? 'ativo' : ''}" data-tema="${x.id}">${esc(x.nome)}</button>`).join('')}</aside>
        <article class="card resumo">
          <h2>${esc(temaNome(t))}</h2>
          ${RESUMOS[t] || '<p>Sem resumo.</p>'}
          <div class="acoes"><button class="btn" data-treinar="${t}">Treinar este tema</button> <button class="btn sec" data-cards="${t}">Flashcards do tema</button></div>
        </article>
      </div>`;
    main.onclick = e => {
      const b = e.target.closest('[data-tema]'); if (b) return viewResumos({ tema: b.dataset.tema });
      const tr = e.target.closest('[data-treinar]'); if (tr) return ir('treino', { tema: tr.dataset.treinar, auto: true });
      const c = e.target.closest('[data-cards]'); if (c) return ir('cards', { tema: c.dataset.cards });
    };
  }

  // ================= VIEW: Caderno de erros =================
  function viewErros() {
    const lista = todasQuestoes().filter(q => S.q[q.id] && S.q[q.id].e > 0)
      .sort((a, b) => (S.q[b.id].e / (S.q[b.id].a + S.q[b.id].e)) - (S.q[a.id].e / (S.q[a.id].a + S.q[a.id].e)));
    if (!lista.length) { main.innerHTML = '<div class="card vazio"><h2>Caderno de erros vazio</h2><p>As questões que você errar aparecem aqui, ordenadas pelas que mais te derrubam.</p></div>'; main.onclick = null; return; }
    main.innerHTML = `
      <section class="card"><h2>Caderno de erros (${lista.length})</h2>
        <p class="dica">Releia a explicação e escreva com suas palavras por que errou — essa é a forma mais rápida de não repetir o erro.</p>
        <div class="acoes"><button class="btn" id="e-treinar">Refazer as erradas</button></div></section>
      ${lista.map(q => { const r = S.q[q.id]; return `
        <details class="card erro">
          <summary><span class="tag">${esc(temaNome(q.tema))}</span> <span class="tag t-3">${r.e} erro(s) / ${r.a} acerto(s)</span> ${esc(q.enun.slice(0, 140))}${q.enun.length > 140 ? '…' : ''}</summary>
          ${q.cod ? `<pre class="cod">${esc(q.cod)}</pre>` : ''}
          <p><b>Resposta:</b> ${esc(q.alt[0])}</p>
          <p class="explic ok">${esc(q.exp || '')}</p>
        </details>`; }).join('')}`;
    main.onclick = e => { if (e.target.id === 'e-treinar') ir('treino', { modo: 'erradas' }); };
  }

  // ================= VIEW: Dados (importar/exportar) =================
  const EXEMPLO = [{
    id: 'fuvest-2023-tecinfo-q21', tema: 'redes', dif: 2, fonte: 'Fuvest 2023 — Técnico de Informática',
    enun: 'Enunciado copiado da prova...', alternativas: ['texto A', 'texto B', 'texto C', 'texto D', 'texto E'],
    correta: 'C', exp: 'Explicação (opcional)'
  }];

  function normalizar(q, k) {
    const alts = q.alternativas || q.alt;
    if (!q.enun || !Array.isArray(alts) || alts.length < 2) throw new Error(`Questão ${k + 1}: precisa de "enun" e de "alternativas" (lista).`);
    let c = q.correta ?? 0;
    if (typeof c === 'string') c = LETRAS.indexOf(c.trim().toUpperCase());
    if (!(c >= 0 && c < alts.length)) throw new Error(`Questão ${k + 1}: "correta" inválida (use A–E ou índice 0–4).`);
    const alt = [alts[c]].concat(alts.filter((_, i) => i !== c)).map(String);
    const tema = TEMAS.some(t => t.id === q.tema) ? q.tema : 'prog';
    return { id: String(q.id || 'imp-' + Date.now() + '-' + k), tema, dif: [1, 2, 3].includes(q.dif) ? q.dif : 2, enun: String(q.enun), cod: q.cod ? String(q.cod) : undefined, alt: alt.slice(0, 5), exp: String(q.exp || ''), fonte: q.fonte ? String(q.fonte) : undefined };
  }

  async function baixar(nome, obj) {
    const texto = JSON.stringify(obj, null, 2);
    try {
      const dl = window.claude && window.claude.use ? await window.claude.use('downloads') : null;
      if (dl) { await dl.save({ filename: nome, data: texto }); return; }
    } catch (e) { /* recusado: tenta copiar */ }
    if (window.claude) {
      try { await navigator.clipboard.writeText(texto); perguntar('Backup copiado para a área de transferência. Cole em um arquivo .json para guardar.'); }
      catch (e) { perguntar('Não foi possível salvar nem copiar o backup neste ambiente.'); }
      return;
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' }));
    a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function viewDados() {
    main.innerHTML = `
      <section class="card">
        <h2>Importar questões de provas anteriores</h2>
        <p>A Fuvest publica provas e gabaritos dos concursos no seu site (seção de concursos). Transcreva as questões para o formato abaixo (JSON) e cole aqui — elas passam a fazer parte do treino, dos simulados e da revisão espaçada.</p>
        <p class="dica">Temas válidos: ${TEMAS.map(t => `<code>${t.id}</code>`).join(' ')}. "correta" aceita letra (A–E) ou índice (0–4).</p>
        <pre class="cod">${esc(JSON.stringify(EXEMPLO, null, 2))}</pre>
        <textarea id="d-json" rows="8" placeholder="Cole aqui uma lista JSON de questões"></textarea>
        <div class="acoes"><button class="btn" id="d-imp">Importar</button> <label class="btn sec">Abrir arquivo .json<input type="file" id="d-arq" accept=".json,application/json" hidden></label></div>
        <p id="d-msg"></p>
        <p>Questões importadas: <b>${S.custom.length}</b> ${S.custom.length ? '<button class="btn mini sec" id="d-limpa-imp">Remover importadas</button>' : ''}</p>
      </section>
      <section class="card">
        <h2>Backup do progresso</h2>
        <p>O progresso fica salvo só neste navegador. Exporte para não perder ou para continuar em outro dispositivo.</p>
        <div class="acoes"><button class="btn" id="d-exp">Exportar progresso</button> <label class="btn sec">Restaurar backup<input type="file" id="d-rest" accept=".json,application/json" hidden></label> <button class="btn perigo" id="d-reset">Apagar tudo</button></div>
      </section>`;
    const msg = (t, ok) => { const m = $('#d-msg'); m.textContent = t; m.className = ok ? 'msg-ok' : 'msg-erro'; };
    const importar = texto => {
      try {
        let lista = JSON.parse(texto); if (!Array.isArray(lista)) lista = [lista];
        const novas = lista.map(normalizar);
        const ids = new Set(novas.map(q => q.id));
        S.custom = S.custom.filter(q => !ids.has(q.id)).concat(novas);
        salvar(); viewDados(); msg(`${novas.length} questão(ões) importada(s).`, true);
      } catch (err) { msg('Erro: ' + err.message, false); }
    };
    const lerArquivo = (input, cb) => { const f = input.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => cb(r.result); r.readAsText(f); };
    $('#d-imp').onclick = () => importar($('#d-json').value);
    $('#d-arq').onchange = e => lerArquivo(e.target, importar);
    const li = $('#d-limpa-imp'); if (li) li.onclick = () => { perguntar('Remover todas as questões importadas?', 'Remover', () => { S.custom = []; salvar(); viewDados(); }); };
    $('#d-exp').onclick = () => baixar(`concursoestudo-backup-${hoje()}.json`, S);
    $('#d-rest').onchange = e => lerArquivo(e.target, txt => {
      try { const o = JSON.parse(txt); if (typeof o !== 'object' || !o.q) throw new Error('arquivo não parece um backup'); S = Object.assign(padrao(), o); salvar(); ir('painel'); }
      catch (err) { perguntar('Não foi possível restaurar: ' + err.message); }
    });
    $('#d-reset').onclick = () => perguntar('Apagar TODO o progresso, flashcards e questões importadas? Isso não pode ser desfeito.', 'Apagar tudo', () => { S = padrao(); salvar(); ir('painel'); });
  }

  const VIEWS = { painel: viewPainel, treino: viewTreino, revisao: viewRevisao, simulado: viewSimulado, cards: viewCards, resumos: viewResumos, erros: viewErros, dados: viewDados };

  // ================= Pomodoro =================
  (function pomodoro() {
    const FASES = { foco: 25 * 60, pausa: 5 * 60 };
    let fase = 'foco', resto = FASES.foco, rodando = null;
    const tEl = $('#pomo-tempo'), fEl = $('#pomo-fase'), bEl = $('#pomo-btn');
    const desenhar = () => { tEl.textContent = fmtTempo(resto); fEl.textContent = fase === 'foco' ? 'Foco' : 'Pausa'; bEl.textContent = rodando ? '❚❚' : '▶'; document.title = rodando ? `${fmtTempo(resto)} · ConcursoEstudo` : 'ConcursoEstudo — TI Fuvest'; };
    const bip = () => { try { const c = new (window.AudioContext || window.webkitAudioContext)(); const o = c.createOscillator(); o.frequency.value = 880; o.connect(c.destination); o.start(); o.stop(c.currentTime + 0.4); } catch (e) { /* sem áudio */ } };
    bEl.onclick = () => {
      if (rodando) { clearInterval(rodando); rodando = null; }
      else rodando = setInterval(() => { resto--; if (resto <= 0) { bip(); fase = fase === 'foco' ? 'pausa' : 'foco'; resto = FASES[fase]; } desenhar(); }, 1000);
      desenhar();
    };
    $('#pomo-reset').onclick = () => { clearInterval(rodando); rodando = null; fase = 'foco'; resto = FASES.foco; desenhar(); };
    desenhar();
  })();

  ir('painel');
})();
