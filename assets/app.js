/* Renderização das abas do plano */
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
const plain = s => String(s).replace(/\*\*/g, "").replace(/ ?\[\d+\]/g, "");
const brl = v => "R$ " + v.toLocaleString("pt-BR", {minimumFractionDigits: 1, maximumFractionDigits: 1}) + " mi";
const lis = a => a.map(x => `<li>${md(x)}</li>`).join("");

/* ---------- Componentes ---------- */
function item(x, kind) {
  const cls = kind === "club" ? "it club" : kind === "sys" ? "it sys" : kind === "gap" ? "it gap" : "it";
  if (x.d) return `<div class="${cls}"><details><summary>${esc(x.t)}</summary><p>${esc(x.d)}</p></details></div>`;
  return `<div class="${cls}">${esc(x.t)}</div>`;
}
function blueprint(rows) {
  let h = `<div class="bp"><div class="ph"><small>Raias</small>Fases</div>`;
  PHASES.forEach((p, i) => { h += `<div class="ph"><small>${i + 1} · ${esc(p.s)}</small>${esc(p.n)}</div>`; });
  rows.forEach(r => {
    if (r.sep) { h += `<div class="sep">${esc(r.sep)}</div>`; return; }
    h += `<div class="lane">${esc(r.lane)}<small>${esc(r.sub || "")}</small></div>`;
    r.cells.forEach(c => { h += `<div class="cell">${c.map(x => item(x, r.kind)).join("")}</div>`; });
  });
  return h + `</div>`;
}
const legend = `<div class="legend"><span><i class="sw s0"></i>Ação do torcedor</span><span><i class="sw s1"></i>Área do clube</span><span><i class="sw s2"></i>Sistema ou canal</span><span><i class="sw s3"></i>Ponto de atenção ou indicador</span><span>Itens com + abrem detalhe</span></div>`;
const ctaBlock = txt => `<div class="cta"><p>${esc(txt)}</p><a class="btn cta-btn" href="${BOOK_URL}" target="_blank" rel="noopener">Agendar uma conversa com o Bruno</a></div>`;
const regras = (t, a, cl = "") => `<div class="track"><h3>${esc(t)}</h3><ol class="regras ${cl}">${a.map(x => { const m = x.match(/^\*\*(.+?)\*\* ?(.*)$/); return `<li><b>${esc(m[1].replace(/\.$/, ""))}</b><p>${esc(m[2])}</p></li>`; }).join("")}</ol></div>`;
const foto = f => `<figure class="photo${f.wide ? " wide" : ""}"><img src="${esc(f.src)}" alt="${esc(f.t)}" loading="lazy"${f.pos ? ` style="object-position:${esc(f.pos)}"` : ""}><figcaption><b>${esc(f.k)}</b>${esc(f.t)}</figcaption></figure>`;
const prioLabel = p => `<span class="prio p${p}">Prioridade ${p}</span>`;

/* Colunas verticais: aceita valores negativos, com a linha do zero no lugar certo */
function cols(titulo, sub, rows, fonte) {
  const max = Math.max(0, ...rows.map(r => r.v)), min = Math.min(0, ...rows.map(r => r.v)), span = max - min;
  const H = 130, zero = max / span * H;
  const c = rows.map(r => {
    const h = Math.max(3, Math.abs(r.v) / span * H), top = r.v >= 0 ? zero - h : zero;
    return `<div class="col${r.hl ? " hl" : ""}"><div class="plot" style="height:${H + 44}px"><span class="cv" style="top:${r.v >= 0 ? top : top + h + 22}px">${esc(r.t)}</span><i style="top:${top + 22}px;height:${h}px" class="${r.v < 0 ? "neg" : ""}"></i><u style="top:${zero + 22}px"></u></div><span class="cl">${esc(r.l)}</span></div>`;
  }).join("");
  const alt = titulo + ", " + sub + ": " + rows.map(r => r.l + " " + r.t).join("; ");
  return `<figure class="chart"><figcaption><b>${esc(titulo)}</b><span>${esc(sub)}</span></figcaption><div class="cols" role="img" aria-label="${esc(alt)}">${c}</div><small>Fonte ${esc(fonte)}</small></figure>`;
}
function hbars(rows, tot) {
  const max = Math.max(...rows.map(r => r.v));
  return `<div class="hbars">${rows.map(r => `<div class="hb${r.hl ? " hl" : ""}${r.soft ? " soft" : ""}"><span>${esc(r.n)}</span><div><i style="width:${(r.v / max * 100).toFixed(1)}%"></i></div><b>${brl(r.v)}<small>${Math.round(r.v / tot * 100)}%</small></b></div>`).join("")}</div>`;
}
/* Cascata do P&L, com números fictícios */
function cascata() {
  let acc = 0;
  return `<div class="casc" role="img" aria-label="${esc("Exemplo fictício: " + PL.map(x => x.t + " " + x.v).join("; "))}">${PL.map(x => {
    let lo, hi;
    if (x.k === "tot") { lo = 0; hi = x.v; acc = x.v; } else { lo = Math.min(acc, acc + x.v); hi = Math.max(acc, acc + x.v); acc += x.v; }
    return `<div class="cs ${x.k}"><div class="csp"><b style="bottom:calc(${hi}% + 4px)">${x.k === "pos" ? "+" : ""}${String(x.v).replace("-", "−")}</b><i style="bottom:${lo}%;height:${hi - lo}%"></i></div><span>${esc(x.t)}</span></div>`;
  }).join("")}</div>`;
}
function gantt() {
  const p = v => (v / 180 * 100).toFixed(1) + "%";
  const marks = [0, 30, 100, 180];
  return `<div class="scroll"><div class="gantt"><div class="gr gh"><span></span><div>${marks.map(m => `<em style="left:${p(m)}">${m === 0 ? "Dia 0" : m}</em>`).join("")}</div></div>${CUSTOS.alavancas.map((a, i) => `<div class="gr"><span>${i + 1}. ${esc(a.n)}</span><div>${marks.slice(1, 3).map(m => `<u style="left:${p(m)}"></u>`).join("")}<i style="left:${p(a.i)};width:${p(a.f - a.i)}" title="${esc(a.n + ": " + a.q.toLowerCase())}">${esc(a.q)}</i></div></div>`).join("")}</div></div>`;
}
function linha() {
  const p = v => v / 180 * 100;
  const lim = [[0, 30], [30, 100], [100, 180]];
  return `<div class="scroll dark"><div class="tl"><div class="tl-bar">${PLANO.fases.map((f, i) => `<div style="width:${p(lim[i][1] - lim[i][0])}%"><b>${esc(f.w)}</b><span>${esc(f.n)}</span></div>`).join("")}</div>${PLANO.marcos.map(m => `<div class="tl-m${m.up ? " up" : ""}${m.d > 170 ? " end" : m.d < 10 ? " ini" : ""}" style="left:${p(m.d)}%"><i></i><b>${esc(m.t)}</b><span>${esc(m.s)}</span></div>`).join("")}</div></div>`;
}
function fase(f, i) {
  const ul = (a, l) => a ? `<ul>${a.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : `<span class="vz" aria-label="Sem atividade prevista nesta fase">–</span>`;
  const th = x => `<th scope="col" class="${f.foco.includes(x.k) ? "fc" : ""}"><span>${x.k}</span>${esc(x.n)}</th>`;
  return `<article class="fase"><header><span>${esc(f.w)}</span><h3>${esc(f.n)}</h3><button type="button" class="exp" data-fase="${i}" aria-expanded="${!i}" aria-controls="fase${i}" aria-label="${i ? "Expandir" : "Recolher"}: ${esc(f.w)}"><b>${i ? "Expandir" : "Recolher"}</b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><p><b>Objetivo:</b> ${esc(f.obj)}</p></header>
    <div class="fb" id="fase${i}"${i ? " hidden" : ""}><p class="fnota">${esc(f.nota)}</p><table class="ft"><colgroup>${f.cols.map(w => `<col style="width:${w}%">`).join("")}</colgroup>
      <thead><tr><th scope="col">Núcleo</th>${PLANO.pdca.map(th).join("")}<th scope="col">Metas</th></tr></thead>
      <tbody>${f.nucs.map(n => `<tr><th scope="row">${esc(n.n)}<small>${esc(n.s)}</small></th>${PLANO.pdca.map(x => `<td class="${n[x.k] ? "" : "vazia"}"><h4 class="${f.foco.includes(x.k) ? "fc" : ""}"><span>${x.k}</span>${esc(x.n)}</h4>${ul(n[x.k])}</td>`).join("")}<td class="mt"><h4>Metas</h4><dl>${n.kr.map(k => `<div><dt>${esc(k.i)}</dt><dd>${esc(k.m)}</dd><dd class="pt">Partida: ${esc(lc1(k.b))}</dd></div>`).join("")}</dl></td></tr>`).join("")}</tbody></table></div></article>`;
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-fase]"); if (!b) return;
  const i = +b.dataset.fase, open = b.getAttribute("aria-expanded") !== "true", t = open ? "Recolher" : "Expandir";
  $("#fase" + i).hidden = !open;
  b.setAttribute("aria-expanded", open);
  b.setAttribute("aria-label", t + ": " + PLANO.fases[i].w);
  $("b", b).textContent = t;
});
const krs = f => f.nucs.flatMap(n => n.kr).filter(k => k.x);
const RODA = `<svg class="roda" viewBox="0 0 240 240" role="img" aria-label="Ciclo PDCA: planejar, fazer, checar e agir, em repetição">
  <g fill="none" stroke-width="46"><path d="M124 42a78 78 0 0 1 74 74" stroke="#fff"/><path d="M198 124a78 78 0 0 1-74 74" stroke="#A3132B"/><path d="M116 198a78 78 0 0 1-74-74" stroke="#fff"/><path d="M42 116a78 78 0 0 1 74-74" stroke="#A3132B"/></g>
  <g font-family="Sora,sans-serif" font-weight="700" font-size="28" text-anchor="middle"><text x="176" y="75" fill="#A3132B">P</text><text x="176" y="185" fill="#fff">D</text><text x="65" y="185" fill="#A3132B">C</text><text x="65" y="75" fill="#fff">A</text></g>
  <path d="M97 120a23 23 0 1 1 8 17" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M103 148l1-12 12 2" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/* Simulação do canal: fotos reais do Morumbi, sem fotos de terceiros */
const ROT = {jogo: "Jogo", gente: "Gente", bora: "Ingressos", loja: "Loja", cafe: "Café"};
const ytId = u => (String(u).match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/) || [])[1];
function rodaCrise() {
  const rot = {"Presidente e Vice": ["Presidente", "e Vice"], "Comunicação": ["Comuni-", "cação"], "Jurídico": ["Jurídico"], "ESG, Riscos e Compliance": ["ESG e", "Compliance"], "Operações": ["Operações"], "Área envolvida": ["Área", "envolvida"]};
  const ord = ["Presidente e Vice", "Comunicação", "Jurídico", "Área envolvida", "ESG, Riscos e Compliance", "Operações"];
  const cx = 210, cy = 210, R = 145;
  const pos = ord.map((n, i) => { const a = (-90 + i * 60) * Math.PI / 180; return {n, x: cx + R * Math.cos(a), y: cy + R * Math.sin(a)}; });
  const txt = (l, x, y, cor, tam) => l.map((t, j) => `<text x="${x}" y="${y + (j - (l.length - 1) / 2) * (tam + 3) + tam / 3}" fill="${cor}" font-size="${tam}" text-anchor="middle">${esc(t)}</text>`).join("");
  return `<svg class="roda-svg" viewBox="0 0 420 410" role="img" aria-label="O Comitê de Gestão de Crise no centro, coordenado por ESG, Riscos e Compliance, com Jurídico, Comunicação, Operações e a área envolvida ao redor. Presidente e Vice ficam fora do círculo, e o Presidente decide nos casos graves.">
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#C4C4C9" stroke-width="2" stroke-dasharray="4 6"/>
    ${pos.map(p => `<line x1="${cx}" y1="${cy}" x2="${p.x}" y2="${p.y}" stroke="#8A8A90" stroke-width="2" ${p.n === "Presidente e Vice" ? 'stroke-dasharray="6 5"' : ""}/>`).join("")}
    <g font-family="Sora,sans-serif" font-weight="700">
    <circle cx="${cx}" cy="${cy}" r="74" fill="#A3132B"/>${txt(["Comitê", "de Crise"], cx, cy - 8, "#fff", 17)}<text x="${cx}" y="${cy + 30}" fill="#FFE1E5" font-size="11.5" font-weight="600" text-anchor="middle">reunião mensal</text>
    ${pos.map(p => `<circle cx="${p.x}" cy="${p.y}" r="47" fill="${p.n === "Presidente e Vice" ? "url(#ouro)" : "#1A1A1C"}" stroke="#fff" stroke-width="${p.n === "Presidente e Vice" ? 3 : 0}"/>${txt(rot[p.n], p.x, p.y, "#fff", 12.5)}`).join("")}
    </g><defs><linearGradient id="ouro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#83511B"/><stop offset="1" stop-color="#AD7631"/></linearGradient></defs></svg>`;
}
const cena = x => `<div class="cena"><img src="fotos/canal/${x.f}" alt="" loading="lazy"><span>${esc(x.n)}</span></div>`;
const telaInsta = () => `<figure class="cel" aria-label="Simulação do perfil no Instagram"><div class="cel-in"><div class="ig-top"><b>brunodosaopaulo</b><span class="simu">Simulação</span></div>
  <div class="ig-p"><img src="fotos/bruno-canal.jpg" alt="Bruno com a camisa do São Paulo no Morumbi"><div><b>${esc(CANAL.nome)}</b><small>Bastidores do São Paulo</small></div></div>
  ${CANAL.bio.map(x => `<p>${esc(x)}</p>`).join("")}<div class="ig-b"><span>Seguir</span><span>Mensagem</span></div>
  <div class="ig-h">${CANAL.series.map(x => `<div><img src="fotos/canal/${x.f}" alt=""><i>${esc(ROT[x.k])}</i></div>`).join("")}</div>
  <div class="ig-g">${["g-bruno", "g-torcida", "g-camisa", "g-estadio", "g-tunel", "g-campo"].map(f => `<img src="fotos/canal/${f}.jpg" alt="" loading="lazy">`).join("")}</div></div><figcaption>Instagram: vídeos curtos, convites para o jogo e achados da loja</figcaption></figure>`;
const telaYT = () => `<figure class="yt" aria-label="Simulação do canal no YouTube"><div class="yt-in"><div class="yt-top"><img src="fotos/bruno-canal.jpg" alt=""><div><b>${esc(CANAL.nome)}</b><small>Bastidores do São Paulo</small></div><span class="simu">Simulação</span></div>
  <div class="yt-g">${CANAL.series.filter(x => x.k !== "loja").map(x => `<div><div class="yt-t">${cena(x)}<i>${esc(x.m)}</i><u aria-hidden="true"></u></div><b>${esc(x.t)}</b></div>`).join("")}</div></div><figcaption>YouTube: bastidores e conversas mais longas</figcaption></figure>`;

/* ---------- Abas ---------- */
const VIEWS = {
  "inicio": () => `
    <div class="hero">
      <span class="kick1">Bruno Glória Nogueira · dezembro de 2026</span>
      <h1><span class="l">Time forte em campo começa</span> <span class="l">com um clube bem administrado</span></h1>
      <p class="sub">O São Paulo que a gente quer ver no gramado inicia fora dele</p>
      <p class="lead">Este plano mostra como uma liderança de operações pode ajudar a nova gestão a cumprir o que o programa promete: reorganizar as finanças, profissionalizar a administração e prestar contas. Ele olha o clube de forma integrada: parte do contrato com o fornecedor, passa pelas experiências e pelos eventos realizados, e chega à jornada do torcedor dentro e fora do estádio.</p>
    </div>
    <div class="track"><h2>Pilares deste plano</h2><div class="bases">${BASES.map(b => `<div class="cobre"><h3>${esc(b.t)}</h3><p>${md(b.d)}</p></div>`).join("")}</div></div>
    <div class="track"><h2>Propostas do programa da nova gestão</h2><div class="chapa">
      <div class="chapa-h"><p>Concordo com estes três pilares, e este plano foi montado para ajudar a cumpri-los. <a href="${CHAPA_URL}" target="_blank" rel="noopener">Ver o programa completo</a></p></div>
      <div class="pillars">${PILARES.map(p => `<div class="pillar"><span class="k">${esc(p.k)}</span><h3>${esc(p.t)}</h3><p>${md(p.d)}</p><div class="op"><b>Como operações ajuda</b>${md(p.o)}</div></div>`).join("")}</div>
      <ol class="flow" aria-label="Do compromisso ao resultado">${CAMINHO.map(c => `<li><b>${esc(c.t)}</b><span>${esc(c.d)}</span></li>`).join("")}</ol>
    </div></div>
    <div class="track legado"><h2>O que já funciona, e quem construiu</h2><p>${md(LEGADO.intro)}</p><div class="depois">${LEGADO.itens.map(x => `<div><b>${esc(x.t)}</b><p>${esc(x.d)}</p></div>`).join("")}</div></div>
    <div class="cards">
      <a class="card" href="#diagnostico"><span class="k">Diagnóstico</span><h3>Onde o clube está</h3><p>Os números públicos de 2025 e 2026: receitas, dívida, público e o que exige atenção.</p></a>
      <a class="card" href="#operacao"><span class="k">Operação</span><h3>O clube como um grupo</h3><p>A estrutura de gestão, os núcleos com P&amp;L próprio e o Comitê de Gestão de Crise.</p></a>
      <a class="card" href="#custos"><span class="k">Custos e eficiência</span><h3>Gastar menos e melhor</h3><p>As alavancas de corte, na ordem certa, e as regras para não cortar o que gera receita.</p></a>
      <a class="card" href="#receitas"><span class="k">Receitas recorrentes</span><h3>Menos dependência da venda de atletas</h3><p>Naming rights, sócio-torcedor, experiências, lojas e dados.</p></a>
      <a class="card" href="#plano"><span class="k">Plano de 180 dias</span><h3>O que fazer e entregar</h3><p>Linha do tempo, ciclos de melhoria, metas com indicador e perguntas para a gestão.</p></a>
      <a class="card" href="#jornada"><span class="k">Torcedores</span><h3>Do vínculo ao dia de jogo</h3><p>O que o torcedor vive, quem entrega cada etapa e onde a operação pode melhorar.</p></a>
      <a class="card" href="#transparencia"><span class="k">Transparência</span><h3>Mostrar o trabalho</h3><p>A prestação de contas oficial e um canal que aproxima o torcedor dos bastidores.</p></a>
      <a class="card" href="#porque"><span class="k">Por que eu</span><h3>Quem propõe o plano</h3><p>A trajetória, a formação e o motivo de querer trabalhar pelo São Paulo.</p></a>
    </div>
    <div class="track faq"><h2>Perguntas frequentes</h2>${FAQ.map(([q, r]) => `<details><summary>${esc(q)}</summary><p>${esc(r)}</p></details>`).join("")}</div>
    ${ctaBlock("Quer conversar sobre o plano?")}`,

  "diagnostico": () => `<div class="prose"><span class="eyebrow">Diagnóstico</span><h2>Onde o clube está, pelos números públicos</h2>
      <p class="lead">Os números de 2025 mostram receita recorde e superávit. Os de 2026 são mais duros: até setembro, a dívida voltou a crescer e o clube acumulou prejuízo, e as projeções para o fechamento do ano seguem na mesma direção. As fontes usam definições diferentes de dívida, receita e público, então tudo aqui precisa ser confirmado com os dados internos. O objetivo é saber de onde partir, e não avaliar o trabalho de quem já passou pelo clube.</p></div>
      <p class="aviso-num">${esc(AVISO_NUM)}</p>
      <div class="kpis">${DIAG.kpis.map(k => `<div class="kpi"><span class="v">${esc(k.v)}</span><span class="l">${esc(k.l)}</span><span class="s">Fonte ${esc(k.s)}</span></div>`).join("")}</div>
      <div class="charts">
        ${cols("Dívida", "R$ milhões", DIAG.divida, "[1] [3]")}
        ${cols("Resultado", "R$ milhões: superávit ou prejuízo", DIAG.resultado, "[1] [3]")}
        ${cols("Público médio no estádio", "mil torcedores por jogo", DIAG.publico, "[9]")}
        ${cols("Sócios-torcedores", "mil sócios", DIAG.socios, "[6] [7]")}
      </div>
      <div class="reads">
        <div class="read open"><h3>O que está em aberto</h3><ul>${lis(DIAG.aberto)}</ul></div>
        <div class="read bad"><h3>O que exige atenção</h3><ul>${lis(DIAG.ruim)}</ul></div>
        <div class="read good"><h3>O que joga a favor</h3><ul>${lis(DIAG.bom)}</ul></div>
      </div>
      <div class="sources"><b>Fontes deste plano</b><ol>${DIAG.fontes.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join("")}</ol></div>`,

  "jornada": () => `
    <div class="prose"><span class="eyebrow">Torcedores</span><h2>O torcedor como cliente do clube</h2>
    <p class="lead">Este é um <strong>desenho ilustrativo</strong>. A jornada de verdade precisa ser construída com os times de marketing e comercial, principalmente, e com os outros que se fizerem necessários. A intenção aqui é mostrar o que é possível: prever quem está perto de cancelar, criar ações diferentes para trazer o torcedor para mais perto e faturar mais com produtos e experiências.</p></div>
    ${legend}<div class="scroll">${blueprint(JORNADA)}</div>
    <p class="lgpd">${esc(LGPD_TXT)}</p>
    <div class="track"><h3>Preço, acesso e inclusão</h3><div class="depois">${INCLUSAO.map(x => `<div><b>${esc(x.t)}</b><p>${esc(x.d)}</p></div>`).join("")}</div><p class="note">Pontos a validar com Marketing, Comercial e Infraestrutura, a partir do que o clube já faz.</p></div>
    <div class="track site"><h3>O site oficial, porta de entrada do torcedor</h3><p>${esc(SITE.intro)}</p>
    <div class="tbl-wrap verm"><table class="ptab"><thead><tr><th>O que se vê hoje</th><th>O que fazer</th><th>Quando</th></tr></thead><tbody>${SITE.itens.map(x => `<tr><td>${esc(x.a)}</td><td class="e2">${esc(x.b)}</td><td class="p">${esc(x.q)}</td></tr>`).join("")}</tbody></table></div>
    <p class="note">${esc(SITE.ref)}</p></div>`,

  "operacao": () => `<div class="prose"><span class="eyebrow">Operação</span><h2>O São Paulo como um grupo de negócios</h2>
    <p class="lead">Futebol, formação, estádio, varejo e clube social são negócios muito diferentes. A proposta é funcionar como uma <strong>holding com um Centro de Serviços Compartilhados (CSC)</strong>: cada núcleo tem líder, orçamento e P&amp;L próprios, como se fosse uma empresa independente, e o CSC presta serviços a todos. Assim dá para analisar cada núcleo em separado e entender o que pode melhorar.</p>
    <p>O programa da nova gestão já prevê isso para o clube social, com contas próprias e serviços compartilhados rateados por critérios claros. A ideia aqui é estender a mesma lógica aos outros núcleos, <strong>aos poucos e dentro da estrutura que já existe</strong>. O desenho dos núcleos mostra o destino, e não o primeiro passo.</p></div>
    <div class="track"><h3>A estrutura de gestão</h3><p>${esc(ESTRUTURA.intro)}</p>
    <div class="org"><div class="o-cons"><h4>Conselhos</h4><ul>${ESTRUTURA.conselhos.map(x => `<li>${esc(x).replace(/^Conselho /, "Conselho<br>")}</li>`).join("")}</ul><p>Orientam, aprovam e fiscalizam, conforme o Estatuto.</p></div>
      <div class="o-main"><div class="o-box"><b>Presidente e Vice-Presidente</b><span>Direção e representação do clube, com as diretorias respondendo diretamente ao Presidente</span></div>
      <div class="o-dir"><h4>Diretoria</h4><div class="o-exec"><div class="o-box"><em class="vaga">Cadeira vaga hoje</em><b>Diretor Esportivo</b><span>${esc(ESTRUTURA.futebol)}</span></div><div class="o-box eu cobre"><em>Uma ideia: a cadeira que proponho criar</em><b>Diretor de Operações</b><span>${esc(ESTRUTURA.operacoes)}</span></div></div>
      <p class="o-cap">Diretorias que já existem</p><div class="o-dirs">${ESTRUTURA.dirs.map(x => `<span><b>${esc(x.n)}</b></span>`).join("")}</div></div></div></div>
    <p class="o-fonte">Diretorias conforme o <a href="${DIRETORIA_URL}" target="_blank" rel="noopener">site oficial do São Paulo</a>, onde estão os responsáveis por cada uma, consultado em 5 de dezembro de 2026.</p></div>
    <div class="track"><h3>Diretor de Operações não é um CEO</h3><div class="naoceo">${ESTRUTURA.naoCeo.map(x => `<p>${md(x)}</p>`).join("")}</div></div>
    <div class="track"><h3>Como seria a integração da área de operações com as demais</h3><div class="tbl-wrap"><table class="ptab"><thead><tr><th>Diretoria</th><th>Continua cuidando de</th><th>Como seria a integração com Operações</th></tr></thead><tbody>${[ESTRUTURA.esporte, ...ESTRUTURA.dirs].map(x => `<tr><td class="e">${esc(x.n)}</td><td>${esc(x.f)}</td><td>${esc(x.o)}</td></tr>`).join("")}</tbody></table></div>
    <p class="note">${esc(ESTRUTURA.nota)}</p></div>
    <div class="track"><h3>Quem decide o quê: uma proposta de alçadas</h3><div class="tbl-wrap"><table class="ptab alc"><thead><tr><th>Tema</th><th>Diretoria de Operações</th><th>Presidente</th><th>Conselhos</th></tr></thead><tbody>${ESTRUTURA.alcadas.map(x => `<tr><td class="e">${esc(x.t)}</td><td>${esc(x.o)}</td><td>${esc(x.p)}</td><td>${esc(x.c)}</td></tr>`).join("")}</tbody></table></div>
    <p class="note">${esc(ESTRUTURA.alcadasNota)}</p></div>
    ${regras("Organizar por dentro, aos poucos", ESTRUTURA.regras, "ouro")}
    <div class="track"><h3>Os núcleos e o Centro de Serviços Compartilhados</h3>
    <div class="group"><div class="g-top"><b>São Paulo FC</b><span>Presidente, Conselhos e Diretoria: estratégia, metas do grupo e prestação de contas</span></div>
    <div class="g-nuc">${NUCLEOS.map(a => `<div><b>${esc(a.n)}</b><small>${esc(a.s)}</small></div>`).join("")}</div>
    <div class="g-base"><h3>Centro de Serviços Compartilhados</h3><p>Atende a todos os núcleos, com nível de serviço combinado e custo conhecido</p>
    <div class="csc-dirs">${CENTRO.map(x => `<div><b>${esc(x.n)}</b>${esc(x.d)}</div>`).join("")}</div>
    <div class="csc-op cobre"><h4>Diretoria de Operações <span>proposta</span></h4><div>${CENTRO_OP.map(x => `<div><b>${esc(x.n)}</b>${esc(x.d)}</div>`).join("")}</div></div>
    <div class="csc-ent"><h4>Áreas a entender no desenho interno</h4><div>${A_ENTENDER.map(x => `<div><b>${esc(x.n)}</b>${esc(x.d)}</div>`).join("")}</div></div>
    <div class="csc-nota">${CENTRO_NOTA.map(x => `<p>${md(x)}</p>`).join("")}</div></div>
    <p class="g-pit"><b>ESG, Riscos e Compliance</b> atua em todo o grupo, de forma técnica e independente, conforme o <a href="${PIT_URL}" target="_blank" rel="noopener">Programa de Integridade Tricolor</a>.</p></div></div>
    <div class="track"><h3>Os núcleos, um a um</h3><p class="sm">A prioridade indica a ordem em que cada núcleo passa a ter P&amp;L próprio. A prioridade 1 entra nos primeiros 100 dias. Cotia está nela, ao lado do futebol masculino, porque o programa prevê a integração obrigatória entre os dois.</p>
    <div class="tbl-wrap"><table class="ptab nuc"><thead><tr><th>Núcleo</th><th>De onde vem a receita</th><th>Para onde vai o custo</th><th>A pergunta que o P&amp;L responde</th><th>O que medir</th></tr></thead><tbody>${NUCLEOS.map(a => `<tr><td class="e">${esc(a.n)}${prioLabel(a.p)}</td><td>${esc(a.rec)}</td><td>${esc(a.cus)}</td><td class="q">${esc(a.per)}</td><td>${esc(a.mede)}</td></tr>`).join("")}</tbody></table></div></div>
    <div class="track"><h3>O P&amp;L de cada núcleo</h3><p class="sm">P&amp;L é a demonstração de resultado: o que entra, o que sai e o que sobra. A estrutura é a mesma para todos, para que os núcleos possam ser comparados.</p>
    <div class="plbox"><div><b class="cap">Exemplo com números fictícios</b>${cascata()}</div><dl>${PL.map(x => `<div class="${x.k}"><dt>${esc(x.t)}</dt><dd>${esc(x.d)}</dd></div>`).join("")}</dl></div></div>
    ${regras("Quatro regras para o modelo funcionar", REGRAS_GRUPO)}
    <p class="note">Esta divisão é uma proposta inicial, feita sem acesso aos dados internos. No cenário real, ela pode ser diferente e incluir outras áreas estratégicas do clube. O clube também pode já ter parte dessa separação na contabilidade, que seria o ponto de partida, ou já ter tudo isso bem definido, sem precisar de nenhuma modificação.</p>
    <div class="track"><h3>Comitê de Gestão de Crise</h3><div class="crise-box"><p>${esc(CRISE.intro)}</p>
    <ol class="flow f5" aria-label="As etapas do comitê">${CRISE.etapas.map(x => `<li><small>${esc(x.q)}</small><b>${esc(x.t)}</b><span>${esc(x.d)}</span></li>`).join("")}</ol>
    <h4>Quem participa do comitê</h4><div class="roda-c">${rodaCrise()}<dl>${CRISE.papeis.map(x => `<div${x.n === "Presidente e Vice" ? ' class="pres"' : ""}><dt>${esc(x.n)}</dt><dd>${esc(x.d)}</dd></div>`).join("")}</dl></div></div></div>
`,

  "custos": () => `
    <div class="prose"><span class="eyebrow">Custos e eficiência</span><h2>Gastar menos e gastar melhor</h2>
    <p class="lead">${esc(CUSTOS.intro)}</p></div>
    <p class="aviso-num">${esc(AVISO_NUM)}</p>
    <div class="track"><h3>As alavancas ao longo dos 180 dias</h3>${gantt()}</div>
    <div class="tbl-wrap"><table class="ptab"><thead><tr><th>#</th><th>Alavanca</th><th>O que fazer</th><th>Como medir</th><th>Quando</th></tr></thead><tbody>${CUSTOS.alavancas.map((a, i) => `<tr><td class="n">${i + 1}</td><td class="e">${esc(a.n)}</td><td>${esc(a.o)}</td><td>${esc(a.m)}</td><td class="p">${esc(a.q)}</td></tr>`).join("")}</tbody></table></div>
    ${regras("Quatro regras para cortar sem perder", CUSTOS.regras)}
    <div class="track"><h3>Já fiz isso antes</h3><div class="why cobre"><p>${md(CUSTOS.prova)}</p></div></div>`,

  "receitas": () => `
    <div class="prose"><span class="eyebrow">Receitas recorrentes</span><h2>Vender atletas por estratégia, e não por necessidade</h2>
    <p class="lead">${esc(RECEITAS.intro)}</p></div>
    <div class="mix"><h3>De onde veio a receita de 2025</h3>${hbars(DIAG.mix, DIAG.mixTotal)}
    <p class="note">Sobre uma receita operacional de R$ 1,073 bilhão. "Outras receitas" é a diferença até o total (estimativa), e inclui premiações, clube social e demais fontes. Percentuais calculados a partir do balanço divulgado. Fonte [1], na lista do Diagnóstico.</p><p class="aviso-num">${esc(AVISO_NUM)}</p></div>
    <div class="track frentes"><h3>Frentes de operações</h3><div class="areas">${RECEITAS.frentes.map(f => `<article class="area${f.tag ? " top" : ""}">${f.tag ? `<span class="tag">${esc(f.tag)}</span>` : ""}<h3>${esc(f.n)}</h3><p>${esc(f.d)}</p><div class="g"><b>Por que importa</b>${esc(f.c)}</div></article>`).join("")}</div></div>
    <div class="track"><h3>Cenário atual</h3><div class="duo">
      <div class="mix"><h3>O que já cresceu entre 2024 e 2025</h3><div class="pares">${RECEITAS.evolucao.map(e => `<div><b>${esc(e.n)}</b>${[["2024", e.a], ["2025", e.b]].map(([y, v], i) => `<div class="hb${i ? " hl" : " soft"}"><span>${y}</span><div><i style="width:${(v / 118.9 * 100).toFixed(1)}%"></i></div><b>${brl(v)}</b></div>`).join("")}</div>`).join("")}</div><p class="sm">${md(RECEITAS.shows)}</p></div>
      <div class="sim"><h3>E se o sócio-torcedor crescer?</h3><p class="sm">Arraste para ver a receita anual estimada.</p>
        <label for="simR"><b id="simN"></b> sócios</label><input type="range" id="simR" min="30000" max="150000" step="1000" value="60000">
        <output id="simV" for="simR"></output><p class="sm" id="simD"></p>
        <p class="sm fine">Conta simples: número de sócios vezes R$ ${RECEITAS.simRec.toLocaleString("pt-BR")} por ano, a média estimada com dados públicos. Não é projeção: a receita por sócio muda conforme os planos.</p></div>
    </div>
    </div>
    <div class="track"><h3>Como medir</h3><div class="medir ouro">${RECEITAS.meta.map(x => `<p>${md(x)}</p>`).join("")}</div></div>`,

  "plano": () => `
    <div class="prose"><span class="eyebrow">Plano de 180 dias</span><h2 class="um">Escopo da liderança de operações e plano para os primeiros 180 dias</h2>
    <p class="note">${esc(PLANO.premissa)}</p></div>
    <div class="track"><h3>Missão</h3><div class="why"><p>${esc(PLANO.missao)}</p></div></div>
    <div class="track"><h3>Responsabilidades</h3><div class="rgrid" role="list">${PLANO.resp.map((r, i) => `<div role="listitem"><span>${i + 1}</span><b>${esc(r.t)}</b><p>${esc(r.d)}</p></div>`).join("")}</div></div>
    <div class="track"><h3>O que fica fora do escopo</h3><div class="cinza"><p>${esc(PLANO.fora)}</p></div></div>
    <div class="track"><h3>A linha do tempo</h3>${linha()}</div>
    <div class="track"><h3>Metodologia a ser utilizada</h3><div class="ciclo">${RODA}<div><h3>Como cada fase funciona: o ciclo PDCA</h3><p>Em vez de grandes projetos que só mostram resultado no fim, cada frente é quebrada em etapas menores, fáceis de executar, avaliar e aprimorar. Um ciclo alimenta o seguinte.</p><dl>${PLANO.pdca.map(x => `<div><dt>${esc(x.n)} - <i lang="en">${x.en}</i> (${x.k})</dt><dd>${esc(x.d)}</dd></div>`).join("")}</dl></div></div></div>
    <div class="track fases"><h3>Do dia 0 ao dia 180</h3><p class="note">${esc(PLANO.pesoTxt)}</p>
      <p class="dica">Clique em <b>Expandir</b> para ver todas as ações e metas de cada núcleo, e em <b>Recolher</b> para fechar a tabela. Nas tabelas, as etapas do PDCA com mais peso em cada fase aparecem em vermelho.</p>
      ${PLANO.fases.map(fase).join("")}</div>
    <div class="track"><h3>Depois dos 180 dias</h3><div class="depois">${PLANO.depois.map(d => `<div><b>${esc(d.t)}</b><p>${esc(d.d)}</p></div>`).join("")}</div></div>
    <div class="qbox cobre"><h3>Perguntas que este plano precisa responder com a nova gestão</h3><ol class="qlist">${PLANO.perguntas.map(q => `<li>${esc(q)}</li>`).join("")}</ol></div>`,

  "transparencia": () => `
    <div class="prose"><span class="eyebrow">Transparência</span><h2>Mostrar o trabalho faz parte do trabalho</h2><p class="lead">${esc(CANAL.intro)}</p></div>
    <div class="track"><h3>O que vai para cada lugar</h3><div class="ritmo">${CANAL.ritmo.map(x => `<div><small>${esc(x.q)}</small><b>${esc(x.t)}</b><p>${esc(x.d)}</p></div>`).join("")}</div></div>
    <div class="track"><h3>Um exemplo de canal: "${esc(CANAL.nome)}"</h3><p><strong>O nome e o rosto são só um exemplo.</strong> O canal pode ser conduzido por outra pessoa do clube, com outro nome. A intenção é ter uma voz oficial que mostre os bastidores do trabalho no clube, o dia a dia não só do futebol, e não criar uma marca pessoal. Cada vídeo passa pela Comunicação antes de ir ao ar, e o canal não serve para defender a gestão. A conta seria do clube, criada e administrada com Comunicação e Marketing, no Instagram e no YouTube. As telas abaixo são uma <strong>simulação</strong>, feita com fotos ilustrativas: o canal ainda não existe.</p>
    <div class="canal">${telaInsta()}${telaYT()}</div><p class="credito">Fotos: Morumbi, acervo do autor; estádio lotado (Josip Ivanković), camisas (Md Salman), túnel, gramado e estúdio, Unsplash (licença gratuita), sem relação com o São Paulo.</p></div>
    <div class="track"><h3>As cinco séries</h3><div class="series">${CANAL.series.map(x => `<article>${cena(x)}<div><h4>${esc(x.n)}</h4><p>${esc(x.d)}</p></div></article>`).join("")}</div></div>
    ${regras("Cinco regras para o canal", CANAL.regras)}
    <div class="duo2"><div class="track"><h3>Começar com um teste</h3><div class="cinza"><p>${esc(CANAL.piloto)}</p></div></div><div class="track"><h3>O que medir</h3><div class="cinza"><ul>${CANAL.medir.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div></div></div>`,

  "porque": () => `
    <div class="prose"><span class="eyebrow">Por que eu</span><h2>Um executivo de operações, um torcedor desde criança</h2><p class="lead">${esc(PORQUE.apres)}</p></div>
    ${PORQUE.video ? (ytId(PORQUE.video) ? `<div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/${ytId(PORQUE.video)}?rel=0" title="Vídeo de apresentação do Bruno" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>` : `<video class="vid" controls playsinline preload="metadata" src="${esc(PORQUE.video)}"></video>`) : ""}
    <div class="prof"><div class="pcard"><h3>O profissional</h3><p>${esc(PORQUE.profissional)}</p><p><a href="${PORQUE.portfolio}" target="_blank" rel="noopener">Conheça a minha trajetória completa →</a></p></div>
    <dl>${PORQUE.fatos.map(f => `<div><dt><small>${esc(f.u)}</small>${esc(f.v)}</dt><dd>${esc(f.t)}</dd></div>`).join("")}</dl></div>
    <div class="assoc"><h3>Mais de dez anos em diretorias de associações</h3><p>${esc(PORQUE.assocIntro)}</p><div>${PORQUE.assoc.map(x => `<article><b>${esc(x.n)}</b><span>${esc(x.c)} · ${esc(x.q)}</span><p>${esc(x.d)}</p></article>`).join("")}</div></div>
    <div class="track"><h3>Compromisso com a formação no futebol</h3><p>${esc(FORMACAO.intro)}</p>
    <ol class="trilha">${FORMACAO.trilha.map(x => `<li><small>${esc(x.q)}</small><b><a href="${x.u}" target="_blank" rel="noopener">${esc(x.n)}</a></b><span>${esc(x.c)}</span><p>${esc(x.d)}</p></li>`).join("")}</ol></div>
    <div class="track"><h3>Pontos do curso que valorizo e que já trago da minha experiência profissional e acadêmica</h3><p class="sm">${esc(FORMACAO.mapaIntro)}</p>
    <div class="tbl-wrap"><table class="ptab"><thead><tr><th>Tema do curso</th><th>Onde aparece neste plano</th><th>O que o curso acrescenta</th></tr></thead><tbody>${FORMACAO.mapa.map(x => `<tr><td class="e">${esc(x.m)}</td><td><a href="#${x.h}">${esc(x.p)}</a></td><td>${esc(x.a)}</td></tr>`).join("")}</tbody></table></div>
    <p class="note">Temas resumidos a partir do programa público do curso, consultado em 4 de dezembro de 2026. A ordem da trilha depende das turmas abertas e da rotina do clube. Não tenho vínculo com a CBF Academy.</p></div>
    <div class="photos">${PORQUE.fotos.filter(f => !f.wide).map(foto).join("")}</div>
    <div class="torc-g">${PORQUE.fotos.filter(f => f.wide).map(foto).join("")}<div class="torc"><h3>O torcedor</h3><p>${esc(PORQUE.torcedor)}</p></div></div>
    <div class="cinza selecao"><p>${esc(PORQUE.selecao)}</p></div>
    <p class="frase">${esc(PORQUE.missao)}</p>
    ${ctaBlock("Gostaria muito de fazer parte desta nova fase. Vamos conversar?")}`
};
function setupSim() {
  const r = $("#simR"), f = n => n.toLocaleString("pt-BR");
  const up = () => {
    const n = +r.value, d = n - RECEITAS.simBase, mi = v => (v * RECEITAS.simRec / 1e6).toLocaleString("pt-BR", {maximumFractionDigits: 0});
    $("#simN").textContent = f(n);
    $("#simV").textContent = "R$ " + mi(n) + " milhões por ano";
    $("#simD").textContent = (d >= 0 ? "São R$ " + mi(d) + " milhões a mais" : "São R$ " + mi(-d) + " milhões a menos") + " do que com os " + f(RECEITAS.simBase) + " sócios de dezembro de 2026.";
  };
  r.oninput = up; up();
}

/* ---------- Navegação ---------- */
let current = null;
function route() {
  let h = (location.hash || "").replace("#", "");
  if (!VIEWS[h]) h = "inicio";
  if (h === current) return;
  current = h;
  $("#main").innerHTML = `<section class="view">${VIEWS[h]()}</section>`;
  closeMenu();
  document.querySelectorAll("#tabs a").forEach(a => a.setAttribute("aria-current", a.getAttribute("href") === "#" + h ? "page" : "false"));
  if (h === "receitas") setupSim();
  window.scrollTo({top: 0});
}
window.addEventListener("hashchange", route);
function closeMenu() { const t = $("#tabs"), b = $("#menuBtn"); t.classList.remove("open"); b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-label", "Abrir menu"); }
$("#menuBtn").addEventListener("click", () => { const t = $("#tabs"), b = $("#menuBtn"); const open = !t.classList.contains("open"); t.classList.toggle("open", open); b.setAttribute("aria-expanded", String(open)); b.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu"); });
$("#tabs").addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });
document.body.insertAdjacentHTML("beforeend", `<a class="wa" href="${WA_URL}" target="_blank" rel="noopener" aria-label="Conversar com o Bruno no WhatsApp"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2z"/></svg><span>Falar com o Bruno</span></a>`);

const lc1 = t => /^([A-Z]{2}|P&L|Cotia|Morumbi|Ticketmaster)/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });

route();
