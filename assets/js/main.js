/* Viver Mulher · protótipo · interações */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const WHATS = '5561982112422';
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const toque = matchMedia('(hover: none)').matches;

  /* ---------- topo ---------- */
  const topo = $('#topo');
  const menuBtn = $('.topo__menu');
  const nav = $('.topo__nav');
  const aoRolar = () => topo.classList.toggle('rolou', scrollY > 30);
  addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();
  menuBtn.addEventListener('click', () => {
    const aberto = nav.classList.toggle('aberto');
    menuBtn.setAttribute('aria-expanded', aberto);
  });
  $$('a', nav).forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('aberto');
    menuBtn.setAttribute('aria-expanded', false);
  }));
  const linksMenu = $$('a', nav);
  const obsMenu = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    linksMenu.forEach(a => a.classList.toggle('ativo', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  linksMenu.map(a => $(a.getAttribute('href'))).filter(Boolean).forEach(s => obsMenu.observe(s));

  /* ---------- parallax suave da foto do hero ---------- */
  const heroImg = $('.hero__foto img');
  if (!reduz && heroImg) {
    let pedido = false;
    heroImg.addEventListener('animationend', () => { heroImg.style.animation = 'none'; heroImg.style.transform = 'none'; });
    addEventListener('scroll', () => {
      if (pedido) return; pedido = true;
      requestAnimationFrame(() => {
        const y = Math.min(scrollY, 900);
        if (heroImg.style.animation === 'none') heroImg.style.transform = `translateY(${y * 0.12}px)`;
        pedido = false;
      });
    }, { passive: true });
  }

  /* ---------- revelação discreta ao rolar ---------- */
  const alvosRv = $$('.sobre__texto, .fase, .cilindro, .passos__lista li, .pessoa, .servico, .convenios__listas, .duvidas__lista');
  alvosRv.forEach(el => el.classList.add('rv'));
  const obsRv = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visto'); obsRv.unobserve(e.target); }
  }), { threshold: .12 });
  alvosRv.forEach(el => obsRv.observe(el));

  /* ---------- contadores ---------- */
  const fmt = n => n.toLocaleString('pt-BR');
  const obsConta = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, fim = +el.dataset.fim, t0 = performance.now(), dur = reduz ? 1 : 1600;
    const passo = t => {
      const p = Math.min((t - t0) / dur, 1), v = Math.round(fim * (1 - Math.pow(1 - p, 3)));
      el.textContent = fmt(v);
      if (p < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
    obsConta.unobserve(el);
  }), { threshold: .6 });
  $$('.js-conta').forEach(el => obsConta.observe(el));

  /* ---------- fases da vida ---------- */
  const FASES = [
    {
      nome: 'Escapes e treino',
      titulo: 'Escapes de urina não precisam fazer parte da rotina',
      texto: 'Perder xixi ao tossir, rir, pular ou correr é comum, mas não é normal. Nem sempre é fraqueza: a forma como a musculatura contrai, relaxa e responde aos impactos também precisa ser avaliada.',
      sinais: ['Escape ao tossir ou espirrar', 'Perda de xixi na corrida', 'Vontade urgente de urinar', 'Segurar o xixi para não perder o ritmo', 'Bermuda molhada no treino'],
      tecnicas: ['Fortalecimento dos músculos de sustentação', 'Biofeedback para ver a contração na tela', 'Treino de coordenação com a respiração e o impacto', 'Orientações de hábitos para o dia a dia'],
      video: 'assets/video/educativa.mp4', poster: 'assets/img/poster-educativa.jpg',
      motivo: 'Escapes de urina'
    },
    {
      nome: 'Dor e endometriose',
      titulo: 'Dor pélvica tem tratamento, e você não precisa conviver com ela',
      texto: 'Com técnicas manuais e biofeedback atuamos na redução de tensões profundas e dores pélvicas, um suporte fundamental para quem convive com endometriose ou cólicas.',
      sinais: ['Cólicas fortes', 'Endometriose', 'Dor na relação', 'Vaginismo', 'Sensação de peso ou tensão na pelve'],
      tecnicas: ['Terapia manual para liberar tensões', 'Relaxamento do assoalho pélvico guiado', 'Acupuntura integrativa para dor e ansiedade', 'Autoconhecimento e saúde sexual'],
      video: 'assets/video/dores.mp4', poster: 'assets/img/poster-dores.jpg',
      motivo: 'Dor pélvica ou na relação'
    },
    {
      nome: 'Gestação',
      titulo: 'Na gestação, vai muito além de rebolar na bola',
      texto: 'Existe um universo de cuidado, preparo e consciência corporal por trás de cada atendimento. Preparamos a musculatura perineal para o nascimento, ajudando a reduzir o risco de lacerações e a facilitar a recuperação.',
      sinais: ['Dor lombar ou na pelve', 'Pouca mobilidade da pelve', 'Insegurança sobre o parto', 'Inchaço nas pernas', 'Escapes na gestação'],
      tecnicas: ['Respiração e relaxamento do assoalho pélvico', 'Alinhamento postural e mobilidade da pelve', 'Preparo para o parto', 'Drenagem linfática para o inchaço'],
      video: 'assets/video/gestante.mp4', poster: 'assets/img/poster-gestante.jpg',
      motivo: 'Gestação'
    },
    {
      nome: 'Pós-parto',
      titulo: 'Um pós-parto com recuperação de verdade',
      texto: 'Suporte especializado na reabilitação do pós-parto e de cirurgias pélvicas, auxiliando na cicatrização, na redução de aderências e na restauração da função muscular, com foco na diástase abdominal.',
      sinais: ['Diástase abdominal', 'Cicatriz de cesárea ou laceração', 'Escapes depois do parto', 'Dor na relação', 'Insegurança para voltar a treinar'],
      tecnicas: ['Reabilitação funcional da diástase', 'Liberação de cicatriz e aderências', 'Taping pós-parto para suporte abdominal', 'Retorno gradual às atividades'],
      video: 'assets/video/posparto.mp4', poster: 'assets/img/poster-posparto.jpg',
      motivo: 'Pós-parto ou diástase'
    },
    {
      nome: 'Menopausa',
      titulo: 'Menopausa com conforto e qualidade de vida',
      texto: 'Cuidamos do ressecamento, dos escapes e do desconforto íntimo que podem surgir nessa fase, com técnicas que melhoram a circulação e o tônus da região e orientações para o dia a dia.',
      sinais: ['Ressecamento íntimo', 'Desconforto na relação', 'Escapes de urina', 'Alterações do sono', 'Ansiedade'],
      tecnicas: ['Melhora da vascularização e do tônus da região', 'Fortalecimento do assoalho pélvico', 'Acupuntura para sono e ansiedade', 'Orientações para a rotina'],
      img: 'assets/img/menopausa.jpg',
      motivo: 'Menopausa'
    }
  ];
  const pontos = $$('.trilha__ponto');
  const fase = $('.fase');
  const vFase = $('.fase__video'), iFase = $('.fase__img');
  const btnFase = $('.js-form-fase');
  let faseAtual = -1;
  const mostraFase = (i, rolar) => {
    if (i === faseAtual) return;
    faseAtual = i;
    const f = FASES[i];
    pontos.forEach((p, k) => {
      p.classList.toggle('ativo', k === i);
      p.classList.toggle('feito', k < i);
      p.setAttribute('aria-selected', k === i);
    });
    $('.trilha__progresso').style.width = (i / (FASES.length - 1) * 100) + '%';
    $('.fase__titulo').textContent = f.titulo;
    $('.fase__texto').textContent = f.texto;
    $('.fase__lista').innerHTML = f.sinais.map(s => `<li>${s}</li>`).join('');
    $('.fase__tecnicas').innerHTML = f.tecnicas.map(s => `<li>${s}</li>`).join('');
    btnFase.dataset.motivo = f.motivo;
    btnFase.dataset.origem = 'Seção Para você: ' + f.nome;
    if (f.video) {
      iFase.hidden = true; vFase.hidden = false;
      vFase.poster = f.poster; vFase.src = f.video;
      vFase.play().catch(() => {});
    } else {
      vFase.pause(); vFase.hidden = true;
      iFase.src = f.img; iFase.alt = f.titulo; iFase.hidden = false;
    }
    fase.classList.remove('troca'); void fase.offsetWidth; fase.classList.add('troca');
    if (rolar) $('#fases').scrollIntoView({ behavior: reduz ? 'auto' : 'smooth' });
    const ponto = pontos[i];
    if (ponto.parentElement.scrollWidth > ponto.parentElement.clientWidth) {
      ponto.parentElement.scrollTo({ left: ponto.offsetLeft - ponto.parentElement.clientWidth / 2 + ponto.offsetWidth / 2, behavior: 'smooth' });
    }
  };
  pontos.forEach((p, i) => p.addEventListener('click', () => mostraFase(i)));
  $('.trilha').addEventListener('keydown', e => {
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    const n = (faseAtual + (e.key === 'ArrowRight' ? 1 : -1) + FASES.length) % FASES.length;
    mostraFase(n); pontos[n].focus();
  });
  $$('.queixa').forEach(q => q.addEventListener('click', e => {
    e.preventDefault(); mostraFase(+q.dataset.fase, true);
  }));
  mostraFase(0);

  /* ---------- respirar junto ---------- */
  const cil = $('.cilindro');
  const btnResp = $('.js-respirar'), rotResp = $('.js-respirar-rot');
  const fala = $('.js-fala'), faseResp = $('.js-fase-resp'), barra = $('.js-barra');
  let ciclo = null, ativo = false;
  const TEMPO = 4000;
  const etapa = inspira => {
    cil.classList.toggle('inspira', inspira);
    cil.classList.toggle('expira', !inspira);
    fala.textContent = inspira ? 'Inspire devagar… a pelve desce.' : 'Solte o ar… a pelve sobe.';
    faseResp.textContent = inspira ? 'Inspirando' : 'Soltando';
    barra.style.transition = 'none'; barra.style.width = inspira ? '0%' : '100%';
    void barra.offsetWidth;
    barra.style.transition = `width ${TEMPO}ms linear`; barra.style.width = inspira ? '100%' : '0%';
  };
  const para = () => {
    ativo = false; clearInterval(ciclo);
    cil.classList.remove('inspira', 'expira');
    rotResp.textContent = 'Respirar junto'; btnResp.setAttribute('aria-pressed', false);
    fala.textContent = 'Quando quiser, repita.'; faseResp.textContent = 'Repouso';
    barra.style.transition = 'width .6s'; barra.style.width = '0%';
  };
  btnResp.addEventListener('click', () => {
    if (ativo) return para();
    ativo = true; let insp = true, voltas = 0;
    rotResp.textContent = 'Pausar'; btnResp.setAttribute('aria-pressed', true);
    etapa(insp);
    ciclo = setInterval(() => {
      insp = !insp; if (insp) voltas++;
      if (voltas >= 4) return para();
      etapa(insp);
    }, TEMPO);
  });
  // demonstração automática uma vez quando a figura aparece
  const obsCil = new IntersectionObserver(es => {
    if (es[0].isIntersecting && !ativo && !reduz) {
      cil.classList.add('inspira');
      setTimeout(() => { if (!ativo) { cil.classList.remove('inspira'); } }, 4200);
      obsCil.disconnect();
    }
  }, { threshold: .6 });
  obsCil.observe(cil);

  /* ---------- serviços: vídeo ao passar o mouse / tocar ---------- */
  $$('.servico').forEach(card => {
    const v = $('video', card);
    const toca = () => {
      if (!v) return;
      if (!v.src) v.src = v.dataset.src;
      v.play().catch(() => {});
    };
    const pausa = () => v && v.pause();
    card.addEventListener('mouseenter', toca);
    card.addEventListener('mouseleave', pausa);
    card.addEventListener('focus', toca);
    card.addEventListener('blur', pausa);
    card.addEventListener('click', () => {
      if (!toque) return;
      const abre = !card.classList.contains('aberto');
      $$('.servico.aberto').forEach(c => { c.classList.remove('aberto'); const vv = $('video', c); vv && vv.pause(); });
      if (abre) { card.classList.add('aberto'); toca(); }
    });
  });
  // no toque, vídeos tocam quando o cartão entra na tela
  if (toque) {
    const obsServ = new IntersectionObserver(es => es.forEach(e => {
      const v = $('video', e.target); if (!v) return;
      if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause();
    }), { threshold: .6 });
    $$('.servico').forEach(c => obsServ.observe(c));
  }

  /* ---------- convênios ---------- */
  const PLANOS = {
    fisio: ['FASET', 'AFEB Brasal', 'ANAFE Saúde', 'Baden', 'Care Plus', 'CAEME-GO', 'CASEC (Codevasf)', 'CNTI', 'CONAB', 'Embratel/Telos', 'FASCAL', 'GDF Saúde', 'Gravia', 'Luminar Saúde (E-vida)', 'Notre Dame', 'Omint Saúde', 'PF Saúde', 'Plan Assiste (MPU)', 'PLAS/JMU (STM)', 'Pró-Saúde (Câmara dos Deputados)', 'Pró-Saúde (TJDFT)', 'Pró-Social (TRF)', 'Saúde Caixa', 'Serpro', 'SIS Senado', 'STF-Med (STF)', 'TRE Saúde', 'TRT Saúde', 'Unafisco (Sindifisco)'],
    acup: ['AFEB', 'BNDES', 'Bacen', 'CAPESESP', 'CONAB', 'Embratel/Telos', 'FUSEX', 'Luminar', 'Notre Dame', 'SAMP/AGMP', 'Saúde Caixa', 'SIS', 'Serpro', 'TJDFT', 'TRE', 'TRF', 'Unimed', 'VTRP']
  };
  const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const listas = { fisio: $('[data-lista="fisio"]'), acup: $('[data-lista="acup"]') };
  Object.entries(PLANOS).forEach(([k, arr]) => {
    listas[k].innerHTML = arr.map(p => `<li data-n="${norm(p)}">${p}</li>`).join('') + '<li class="particular">Particular</li>';
  });
  $('.js-n-fisio').textContent = `(${PLANOS.fisio.length})`;
  $('.js-n-acup').textContent = `(${PLANOS.acup.length})`;
  $$('.abas button').forEach(b => b.addEventListener('click', () => trocaAba(b.dataset.aba)));
  const trocaAba = aba => {
    $$('.abas button').forEach(x => { const on = x.dataset.aba === aba; x.classList.toggle('ativo', on); x.setAttribute('aria-selected', on); });
    Object.entries(listas).forEach(([k, ul]) => ul.hidden = k !== aba);
  };
  const procura = termo => {
    const t = norm(termo);
    const achados = { fisio: [], acup: [] };
    if (t.length >= 2) Object.entries(PLANOS).forEach(([k, arr]) => arr.forEach(p => { if (norm(p).includes(t)) achados[k].push(p); }));
    return achados;
  };
  const busca = $('#busca-plano'), res = $('.busca__res');
  busca.addEventListener('input', () => {
    const v = busca.value.trim();
    const a = procura(v);
    Object.entries(listas).forEach(([k, ul]) => {
      ul.classList.toggle('filtrando', v.length >= 2);
      $$('li[data-n]', ul).forEach(li => li.classList.toggle('achou', v.length >= 2 && a[k].includes(li.textContent)));
    });
    if (v.length < 2) { res.innerHTML = ''; return; }
    const f = a.fisio.length, c = a.acup.length;
    if (f || c) {
      const partes = [];
      if (f) partes.push(`<b>fisioterapia</b> (${a.fisio.join(', ')})`);
      if (c) partes.push(`<b>acupuntura</b> (${a.acup.join(', ')})`);
      res.innerHTML = `<div class="ok"><span>✓</span><span>Boa notícia: atendemos pelo seu plano em ${partes.join(' e ')}. <button type="button" class="js-form" data-origem="Busca de convênio" data-plano="${v.replace(/"/g, '')}">Agendar com meu convênio</button></span></div>`;
      if (!f && c) trocaAba('acup'); else trocaAba('fisio');
    } else {
      res.innerHTML = `<div class="nao"><span>💜</span><span>Não encontramos “${v.replace(/</g, '')}” na lista, mas você pode fazer o tratamento com <b>reembolso</b>: fornecemos todos os documentos. <button type="button" class="js-form" data-origem="Busca de convênio" data-pagamento="Quero entender o reembolso">Quero saber do reembolso</button></span></div>`;
    }
  });
  $('#lista-planos').innerHTML = [...new Set([...PLANOS.fisio, ...PLANOS.acup])].sort().map(p => `<option value="${p}">`).join('');

  /* ---------- modal de vídeo ---------- */
  const mv = $('.modal-video'), mvVideo = $('video', mv);
  const fechaVideo = () => { mvVideo.pause(); mvVideo.removeAttribute('src'); mvVideo.load(); mv.hidden = true; document.body.style.overflow = ''; };
  $$('.js-video').forEach(b => b.addEventListener('click', () => {
    mvVideo.src = b.dataset.src; mv.hidden = false; document.body.style.overflow = 'hidden';
    mvVideo.play().catch(() => {});
    $('.modal-video__fechar').focus();
  }));
  $('.modal-video__fechar').addEventListener('click', fechaVideo);
  mv.addEventListener('click', e => { if (e.target === mv) fechaVideo(); });

  /* ---------- formulário de qualificação ---------- */
  const fm = $('.form-modal'), form = $('.qf'), passos = $$('.qf__passo', form);
  const prog = $('.form-modal__prog i'), erro = $('.qf__erro');
  const bVoltar = $('.qf__voltar'), bAvancar = $('.qf__avancar');
  const fim = $('.qf__fim');
  let passo = 0, origem = '', ultimoFoco = null;

  // seleção de opções
  $$('.opcoes', form).forEach(grupo => {
    const multi = grupo.dataset.multi;
    $$('button', grupo).forEach(b => {
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', () => {
        if (!multi) $$('button', grupo).forEach(x => x.setAttribute('aria-pressed', 'false'));
        b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' && multi ? 'false' : 'true');
        erro.textContent = '';
        if (grupo.dataset.nome === 'pagamento') $('.qf__plano').hidden = b.textContent !== 'Convênio' || b.getAttribute('aria-pressed') !== 'true';
        // avança sozinho em perguntas de escolha única quando é a única pergunta do passo
        if (!multi && grupo.dataset.nome === 'tempo') setTimeout(avancar, 280);
      });
    });
  });
  const escolhidos = nome => $$(`[data-nome="${nome}"] button[aria-pressed="true"]`, form).map(b => b.textContent);
  const marca = (nome, texto) => {
    const b = $$(`[data-nome="${nome}"] button`, form).find(x => x.textContent === texto);
    if (b) { if (!$(`[data-nome="${nome}"]`, form).dataset.multi) $$(`[data-nome="${nome}"] button`, form).forEach(x => x.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', 'true'); }
  };

  // checagem do convênio dentro do formulário
  const inPlano = $('#qf-plano'), resPlano = $('.qf__plano-res');
  inPlano.addEventListener('input', () => {
    const v = inPlano.value.trim(); const a = procura(v);
    if (v.length < 2) { resPlano.textContent = ''; return; }
    const areas = [a.fisio.length && 'fisioterapia', a.acup.length && 'acupuntura'].filter(Boolean);
    resPlano.textContent = areas.length ? `✓ Atendemos esse plano em ${areas.join(' e ')}.` : 'Não está na nossa lista, mas emitimos os documentos para reembolso.';
  });

  const mostraPasso = i => {
    passo = i;
    passos.forEach((p, k) => p.classList.toggle('ativo', k === i));
    prog.style.width = ((i + 1) / passos.length * 100) + '%';
    bVoltar.classList.toggle('mostra', i > 0);
    bAvancar.innerHTML = i === passos.length - 1 ? 'Enviar respostas <svg><use href="#i-arrow"/></svg>' : 'Continuar <svg><use href="#i-arrow"/></svg>';
    erro.textContent = '';
  };
  const valida = () => {
    if (passo === 0 && !escolhidos('motivo').length) return 'Escolha pelo menos uma opção para continuar.';
    if (passo === 1 && !escolhidos('tempo').length) return 'Escolha uma opção para continuar.';
    if (passo === 2 && !escolhidos('formato').length) return 'Conte como prefere ser atendida.';
    if (passo === 2 && !escolhidos('pagamento').length) return 'Escolha uma forma de pagamento.';
    if (passo === 3) {
      if (!escolhidos('periodo').length) return 'Escolha o período que fica melhor.';
      if (form.nome.value.trim().length < 2) { form.nome.focus(); return 'Digite seu nome.'; }
      if (form.tel.value.replace(/\D/g, '').length < 10) { form.tel.focus(); return 'Digite um WhatsApp com DDD.'; }
    }
    return '';
  };
  function avancar() {
    const msg = valida();
    if (msg) { erro.textContent = msg; return; }
    if (passo < passos.length - 1) return mostraPasso(passo + 1);
    conclui();
  }
  bAvancar.addEventListener('click', avancar);
  bVoltar.addEventListener('click', () => passo > 0 && mostraPasso(passo - 1));
  form.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type !== 'search') { e.preventDefault(); avancar(); } });

  // máscara simples de telefone
  form.tel.addEventListener('input', () => {
    const d = form.tel.value.replace(/\D/g, '').slice(0, 11);
    form.tel.value = d.length > 6 ? `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}` : d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2)}` : d;
  });

  const conclui = () => {
    const nome = form.nome.value.trim().split(' ')[0];
    const pag = escolhidos('pagamento')[0];
    const plano = pag === 'Convênio' && inPlano.value.trim() ? ` (${inPlano.value.trim()})` : '';
    const msg = [
      `Olá! Sou ${form.nome.value.trim()} e vim pelo site da Viver Mulher.`,
      `Motivo: ${escolhidos('motivo').join(', ')}`,
      `Há quanto tempo: ${escolhidos('tempo')[0]}`,
      `Atendimento: ${escolhidos('formato')[0]}`,
      `Pagamento: ${pag}${plano}`,
      `Melhor período: ${escolhidos('periodo')[0]}`,
      `Meu WhatsApp: ${form.tel.value}`,
      'Gostaria de agendar minha avaliação.'
    ].join('\n');
    $('.js-wa').href = `https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`;
    $('.js-nome').textContent = nome;
    form.hidden = true; prog.style.width = '100%';
    fim.hidden = false;
    // reinicia a animação do check
    const chk = $('.check', fim); const novo = chk.cloneNode(true); chk.replaceWith(novo);
    $('.js-wa').focus();
  };
  const refaz = () => {
    form.reset();
    $$('.opcoes button', form).forEach(b => b.setAttribute('aria-pressed', 'false'));
    $('.qf__plano').hidden = true; resPlano.textContent = '';
    fim.hidden = true; form.hidden = false;
    mostraPasso(0);
  };
  $('.js-refazer').addEventListener('click', refaz);

  const abreForm = gatilho => {
    ultimoFoco = gatilho;
    if (!fim.hidden) refaz();
    origem = gatilho.dataset.origem || '';
    if (gatilho.dataset.motivo) marca('motivo', gatilho.dataset.motivo);
    if (gatilho.dataset.plano) { marca('pagamento', 'Convênio'); $('.qf__plano').hidden = false; inPlano.value = gatilho.dataset.plano; inPlano.dispatchEvent(new Event('input')); }
    if (gatilho.dataset.pagamento) marca('pagamento', gatilho.dataset.pagamento);
    fm.hidden = false; document.body.style.overflow = 'hidden';
    mostraPasso(passo);
    setTimeout(() => (passos[passo].querySelector('button') || bAvancar).focus(), 60);
  };
  const fechaForm = () => { fm.hidden = true; document.body.style.overflow = ''; ultimoFoco && ultimoFoco.focus(); };
  document.addEventListener('click', e => {
    const g = e.target.closest('.js-form');
    if (g) { e.preventDefault(); abreForm(g); }
  });
  $$('[data-fechar]', fm).forEach(b => b.addEventListener('click', fechaForm));
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!fm.hidden) fechaForm();
    if (!mv.hidden) fechaVideo();
  });
  // mantém o foco dentro do modal
  fm.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const foc = $$('button, a[href], input', fm).filter(el => el.offsetParent !== null && !el.disabled);
    const pri = foc[0], ult = foc[foc.length - 1];
    if (e.shiftKey && document.activeElement === pri) { e.preventDefault(); ult.focus(); }
    else if (!e.shiftKey && document.activeElement === ult) { e.preventDefault(); pri.focus(); }
  });
})();
