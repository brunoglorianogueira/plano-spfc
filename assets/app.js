/* Renderização das abas e do assistente Telê (respostas a partir do próprio plano) */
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
const regras = (t, a) => `<div class="track"><h3>${esc(t)}</h3><ol class="regras">${a.map(x => { const m = x.match(/^\*\*(.+?)\*\* ?(.*)$/); return `<li><b>${esc(m[1].replace(/\.$/, ""))}</b><p>${esc(m[2])}</p></li>`; }).join("")}</ol></div>`;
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

/* Simulação do canal: cenas desenhadas, sem escudo nem fotos de terceiros */
const CENAS = {
  jogo: `<rect width="320" height="180" fill="#15151A"/><path d="M0 74Q160 22 320 74V112Q160 66 0 112Z" fill="#A3132B"/><path d="M0 92Q160 44 320 92" fill="none" stroke="#fff" stroke-width="5"/><path d="M0 112Q160 66 320 112V180H0Z" fill="#2E7D46"/><path d="M0 140Q160 96 320 140L320 158Q160 114 0 158Z" fill="#37915A"/><ellipse cx="160" cy="134" rx="46" ry="15" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M34 70V18M286 70V18" stroke="#8A8A90" stroke-width="4"/><g fill="#FFF6D6"><rect x="16" y="8" width="36" height="13" rx="2"/><rect x="268" y="8" width="36" height="13" rx="2"/></g><path d="M18 21L0 92H70L50 21Z M270 21L250 92H320L302 21Z" fill="#FFF6D6" opacity=".13"/>`,
  gente: `<rect width="320" height="180" fill="#DDDDE0"/><rect y="122" width="320" height="58" fill="#2E7D46"/><path d="M0 138H320M0 158H320" stroke="#37915A" stroke-width="9"/><circle cx="222" cy="62" r="22" fill="#C68B62"/><path d="M198 56a24 22 0 0 1 48 0l12 4h-60z" fill="#A3132B"/><path d="M182 150c0-38 14-58 40-58s40 20 40 58z" fill="#161617"/><path d="M188 120h68" stroke="#fff" stroke-width="5"/><path d="M188 128h68" stroke="#A3132B" stroke-width="5"/><path d="M262 60L286 166" stroke="#7E4318" stroke-width="5"/><path d="M272 164h30l-4 8h-28z" fill="#54545A"/>`,
  cafe: `<rect width="320" height="180" fill="#7E4318"/><rect y="118" width="320" height="62" fill="#3B2212"/><circle cx="214" cy="62" r="19" fill="#C68B62"/><path d="M180 118c0-26 12-36 34-36s34 10 34 36z" fill="#161617"/><circle cx="276" cy="66" r="17" fill="#8A5A3C"/><path d="M246 118c0-22 10-34 30-34s30 12 30 34z" fill="#F5F5F6"/><path d="M196 128h30v12a12 12 0 0 1-12 12h-6a12 12 0 0 1-12-12z" fill="#fff"/><path d="M226 132h6a6 6 0 0 1 0 12h-6" fill="none" stroke="#fff" stroke-width="4"/><path d="M205 120q-5-7 0-13M216 120q-5-7 0-13" fill="none" stroke="#fff" stroke-width="2.5" opacity=".7"/><rect x="262" y="112" width="13" height="30" rx="6.5" fill="#DDDDE0"/><path d="M268 142v18" stroke="#DDDDE0" stroke-width="4"/>`,
  metas: `<rect width="320" height="180" fill="#A3132B"/><rect x="166" y="22" width="134" height="136" rx="10" fill="#fff"/><g fill="#DDDDE0"><rect x="206" y="42" width="78" height="10" rx="5"/><rect x="206" y="76" width="64" height="10" rx="5"/><rect x="206" y="110" width="72" height="10" rx="5"/></g><circle cx="188" cy="47" r="10" fill="#2E7D46"/><circle cx="188" cy="81" r="10" fill="#E0A100"/><circle cx="188" cy="115" r="10" fill="#A3132B"/><path d="M180 144h100" stroke="#161617" stroke-width="4" stroke-linecap="round"/>`
};
const cena = x => `<svg class="cena" viewBox="0 0 320 180" role="img" aria-label="Ilustração da série ${esc(x.n)}">${CENAS[x.k]}<rect x="12" y="12" width="${x.n.length * 8.2 + 20}" height="26" rx="13" fill="#fff"/><text x="22" y="30" font-family="Sora,sans-serif" font-weight="700" font-size="13.5" fill="#A3132B">${esc(x.n)}</text></svg>`;
const telaInsta = () => `<figure class="cel" aria-label="Simulação do perfil no Instagram"><div class="cel-in"><div class="ig-top"><b>brunodosaopaulo</b><span class="simu">Simulação</span></div>
  <div class="ig-p"><img src="fotos/bruno-canal.jpg" alt="Foto de Bruno Glória Nogueira"><div><b>${esc(CANAL.nome)}</b><small>Canal institucional</small></div></div>
  ${CANAL.bio.map(x => `<p>${esc(x)}</p>`).join("")}<div class="ig-b"><span>Seguir</span><span>Enviar pergunta</span></div>
  <div class="ig-h">${CANAL.series.map(x => `<div><i>${esc({jogo: "Jogo", gente: "Gente", cafe: "Café", metas: "Metas"}[x.k])}</i></div>`).join("")}</div>
  <div class="ig-g">${["jogo", "metas", "gente", "cafe", "jogo", "gente"].map((k, i) => `<svg viewBox="${k === "jogo" ? "75 0 170 180" : "150 0 170 180"}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${CENAS[k]}</svg>`).join("")}</div></div><figcaption>Instagram: vídeos curtos e perguntas da torcida</figcaption></figure>`;
const telaYT = () => `<figure class="yt" aria-label="Simulação do canal no YouTube"><div class="yt-in"><div class="yt-top"><img src="fotos/bruno-canal.jpg" alt=""><div><b>${esc(CANAL.nome)}</b><small>Prestação de contas e bastidores</small></div><span class="simu">Simulação</span></div>
  <div class="yt-g">${CANAL.series.map(x => `<div><div class="yt-t">${cena(x)}<i>${esc(x.m)}</i><u aria-hidden="true"></u></div><b>${esc(x.t)}</b></div>`).join("")}</div></div><figcaption>YouTube: conversas mais longas e o balanço do mês</figcaption></figure>`;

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
    <div class="track"><h2>Propostas da chapa "São Paulo de Volta"</h2><div class="chapa">
      <div class="chapa-h"><p>Concordo com estes três pilares, e este plano foi montado para ajudar a cumpri-los. <a href="${CHAPA_URL}" target="_blank" rel="noopener">Ver o programa completo</a></p></div>
      <div class="pillars">${PILARES.map(p => `<div class="pillar"><span class="k">${esc(p.k)}</span><h3>${esc(p.t)}</h3><p>${md(p.d)}</p><div class="op"><b>Como operações ajuda</b>${md(p.o)}</div></div>`).join("")}</div>
      <ol class="flow" aria-label="Do compromisso ao resultado">${CAMINHO.map(c => `<li><b>${esc(c.t)}</b><span>${esc(c.d)}</span></li>`).join("")}</ol>
    </div></div>
    <div class="ben" id="ben">
      <div class="ben-head"><div class="avatar" aria-hidden="true">T</div><div><h2>Pergunte ao Telê <button type="button" class="info-btn" data-info aria-label="Sobre o Telê" aria-expanded="false">i</button></h2><p class="ben-sub">Telê é o assistente deste plano. Ele conhece o diagnóstico, a jornada do torcedor, os núcleos do clube, as frentes de custos e receitas e o plano de 180 dias, e responde com base neles. Não tem acesso a dados internos do clube.</p></div></div>
      <div class="chips" id="faq"></div>
      <form class="ask" id="askForm">
        <label for="q" style="position:absolute;left:-9999px">Sua pergunta</label>
        <input id="q" autocomplete="off" placeholder="Escreva a sua pergunta. Ex.: como seria o primeiro mês?">
        <button class="btn" id="askBtn" type="submit">Enviar pergunta</button>
      </form>
      <div class="answer" id="ans" aria-live="polite"><span class="who">Telê</span>Escreva a sua pergunta ou escolha uma acima.</div>
      <p class="ben-status">Você pode chamar o Telê sempre que quiser, pelo botão com o nome dele no canto superior direito.</p>
    </div>
    <div class="cards">
      <a class="card" href="#diagnostico"><span class="k">Diagnóstico</span><h3>Onde o clube está</h3><p>Os números públicos de 2025 e 2026: receitas, dívida, público e o que exige atenção.</p></a>
      <a class="card" href="#jornada"><span class="k">Jornada do torcedor</span><h3>Do vínculo ao dia de jogo</h3><p>O que o torcedor vive, quem entrega cada etapa e onde a operação pode melhorar.</p></a>
      <a class="card" href="#operacao"><span class="k">Operação</span><h3>O clube como um grupo</h3><p>Sete núcleos com orçamento e P&amp;L próprios e um Centro de Serviços Compartilhados.</p></a>
      <a class="card" href="#custos"><span class="k">Custos e eficiência</span><h3>Gastar menos e melhor</h3><p>As alavancas de corte, na ordem certa, e as regras para não cortar o que gera receita.</p></a>
      <a class="card" href="#receitas"><span class="k">Receitas recorrentes</span><h3>Menos dependência da venda de atletas</h3><p>Naming rights, sócio-torcedor, experiências, lojas e dados.</p></a>
      <a class="card" href="#plano"><span class="k">Plano de 180 dias</span><h3>O que fazer e entregar</h3><p>Linha do tempo, ciclos de melhoria, metas com indicador e perguntas para a gestão.</p></a>
    </div>
    ${ctaBlock("Quer conversar sobre o plano?")}`,

  "diagnostico": () => `<div class="prose"><span class="eyebrow">Diagnóstico</span><h2>Onde o clube está, pelos números públicos</h2>
      <p class="lead">Os números de 2025 mostram receita recorde e superávit. Os de 2026 são mais duros: até setembro, a dívida voltou a crescer e o clube acumulou prejuízo, e as projeções para o fechamento do ano seguem na mesma direção. As fontes usam definições diferentes de dívida, receita e público, então tudo aqui precisa ser confirmado com os dados internos. O objetivo é saber de onde partir, e não avaliar o trabalho de quem já passou pelo clube.</p></div>
      <div class="kpis">${DIAG.kpis.map(k => `<div class="kpi"><span class="v">${esc(k.v)}</span><span class="l">${esc(k.l)}</span><span class="s">Fonte ${esc(k.s)}</span></div>`).join("")}</div>
      <div class="charts">
        ${cols("Dívida", "R$ milhões", DIAG.divida, "[1] [3]")}
        ${cols("Resultado", "R$ milhões: superávit ou prejuízo", DIAG.resultado, "[1] [3]")}
        ${cols("Público médio no estádio", "mil torcedores por jogo", DIAG.publico, "[9]")}
        ${cols("Sócios-torcedores", "mil sócios", DIAG.socios, "[6] [7]")}
      </div>
      <div class="mix"><h3>De onde veio a receita de 2025</h3>${hbars(DIAG.mix, DIAG.mixTotal)}
      <p class="note">Sobre uma receita operacional de R$ 1,073 bilhão. "Outras receitas" é a diferença até o total, e inclui premiações, clube social e demais fontes. Fonte [1]</p></div>
      <div class="reads">
        <div class="read bad"><h3>O que exige atenção</h3><ul>${lis(DIAG.ruim)}</ul></div>
        <div class="read good"><h3>O que joga a favor</h3><ul>${lis(DIAG.bom)}</ul></div>
        <div class="read open"><h3>O que está em aberto</h3><ul>${lis(DIAG.aberto)}</ul></div>
      </div>
      <div class="sources"><b>Fontes deste plano</b><ol>${DIAG.fontes.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join("")}</ol></div>`,

  "jornada": () => `
    <div class="prose"><span class="eyebrow">Jornada do torcedor</span><h2>O torcedor como cliente do clube</h2>
    <p class="lead">Este é um <strong>desenho ilustrativo</strong>. A jornada de verdade precisa ser construída com os times de marketing e comercial, principalmente, e com os outros que se fizerem necessários. A intenção aqui é mostrar o que é possível: prever quem está perto de cancelar, criar ações diferentes para trazer o torcedor para mais perto e faturar mais com produtos e experiências.</p></div>
    ${legend}<div class="scroll">${blueprint(JORNADA)}</div>
    <div class="track site"><h3>O site oficial, porta de entrada do torcedor</h3><p>${esc(SITE.intro)}</p>
    <div class="tbl-wrap inv"><table class="ptab"><thead><tr><th>O que se vê hoje</th><th>O que fazer</th><th>Quando</th></tr></thead><tbody>${SITE.itens.map(x => `<tr><td>${esc(x.a)}</td><td class="e2">${esc(x.b)}</td><td class="p">${esc(x.q)}</td></tr>`).join("")}</tbody></table></div>
    <p class="note">${esc(SITE.ref)}</p></div>`,

  "operacao": () => `<div class="prose"><span class="eyebrow">Operação</span><h2>O São Paulo como um grupo de negócios</h2>
    <p class="lead">Futebol, formação, estádio, varejo e clube social são negócios muito diferentes. A proposta é funcionar como uma <strong>holding com um Centro de Serviços Compartilhados (CSC)</strong>: cada núcleo tem líder, orçamento e P&amp;L próprios, como se fosse uma empresa independente, e o CSC presta serviços a todos. Assim dá para analisar cada núcleo em separado e entender o que pode melhorar.</p>
    <p>O programa da chapa já prevê isso para o clube social, com contas próprias e serviços compartilhados rateados por critérios claros. A ideia aqui é estender a mesma lógica aos outros núcleos, <strong>aos poucos e dentro da estrutura que já existe</strong>. O desenho dos núcleos mostra o destino, e não o primeiro passo.</p></div>
    <div class="track"><h3>A estrutura de gestão</h3><p>${esc(ESTRUTURA.intro)}</p>
    <div class="org"><div class="o-cons"><h4>Conselhos</h4><ul>${ESTRUTURA.conselhos.map(x => `<li>${esc(x)}</li>`).join("")}</ul><p>Orientam, aprovam e fiscalizam, conforme o Estatuto.</p></div>
      <div class="o-main"><div class="o-box"><b>Presidente</b><span>Direção e representação do clube</span></div><div class="o-box"><b>CEO</b><span>Gestão do dia a dia e integração das áreas</span></div>
      <div class="o-dir"><h4>Diretoria</h4><div class="o-exec"><div class="o-box"><b>Executivo de Futebol</b><span>${esc(ESTRUTURA.futebol)}</span></div><div class="o-box eu cobre"><em>A cadeira que proponho ocupar</em><b>Executivo de Operações</b><span>${esc(ESTRUTURA.operacoes)}</span></div></div>
      <p class="o-cap">Diretorias que já existem</p><div class="o-dirs">${ESTRUTURA.dirs.map(x => `<span>${esc(x.n)}</span>`).join("")}</div></div></div></div></div>
    <div class="track"><h3>Como operações trabalha com as diretorias que já existem</h3><div class="tbl-wrap"><table class="ptab"><thead><tr><th>Diretoria</th><th>Continua cuidando de</th><th>Como operações apoia</th></tr></thead><tbody>${ESTRUTURA.dirs.map(x => `<tr><td class="e">${esc(x.n)}</td><td>${esc(x.f)}</td><td>${esc(x.o)}</td></tr>`).join("")}</tbody></table></div>
    <p class="note">${esc(ESTRUTURA.nota)} <a href="${DIRETORIA_URL}" target="_blank" rel="noopener">Ver a diretoria no site do clube</a></p></div>
    ${regras("Organizar por dentro, aos poucos", ESTRUTURA.regras)}
    <div class="track"><h3>Os núcleos e o Centro de Serviços Compartilhados</h3>
    <div class="group"><div class="g-top"><b>São Paulo FC</b><span>Presidente, Conselhos e Diretoria: estratégia, metas do grupo e prestação de contas</span></div>
    <div class="g-nuc">${NUCLEOS.map(a => `<div><b>${esc(a.n)}</b><small>${esc(a.s)}</small></div>`).join("")}</div>
    <div class="g-base"><h3>Centro de Serviços Compartilhados</h3><p>Atende a todos os núcleos, com nível de serviço combinado e custo conhecido</p><div>${CENTRO.map(x => `<p><b>${esc(x.n)}</b>${esc(x.d)}</p>`).join("")}</div></div>
    <p class="g-pit"><b>ESG, Riscos e Compliance</b> atua em todo o grupo, de forma técnica e independente, conforme o <a href="${PIT_URL}" target="_blank" rel="noopener">Programa de Integridade Tricolor</a>.</p></div></div>
    <div class="track"><h3>Os núcleos, um a um</h3><p class="sm">A prioridade indica a ordem em que cada núcleo passa a ter P&amp;L próprio. A prioridade 1 entra nos primeiros 100 dias. Cotia está nela, ao lado do futebol masculino, porque o programa prevê a integração obrigatória entre os dois.</p>
    <div class="tbl-wrap"><table class="ptab nuc"><thead><tr><th>Núcleo</th><th>De onde vem a receita</th><th>Para onde vai o custo</th><th>A pergunta que o P&amp;L responde</th><th>O que medir</th></tr></thead><tbody>${NUCLEOS.map(a => `<tr><td class="e">${esc(a.n)}${prioLabel(a.p)}</td><td>${esc(a.rec)}</td><td>${esc(a.cus)}</td><td class="q">${esc(a.per)}</td><td>${esc(a.mede)}</td></tr>`).join("")}</tbody></table></div></div>
    <div class="track"><h3>O P&amp;L de cada núcleo</h3><p class="sm">P&amp;L é a demonstração de resultado: o que entra, o que sai e o que sobra. A estrutura é a mesma para todos, para que os núcleos possam ser comparados.</p>
    <div class="plbox"><div><b class="cap">Exemplo com números fictícios</b>${cascata()}</div><dl>${PL.map(x => `<div class="${x.k}"><dt>${esc(x.t)}</dt><dd>${esc(x.d)}</dd></div>`).join("")}</dl></div></div>
    ${regras("Quatro regras para o modelo funcionar", REGRAS_GRUPO)}
    <p class="note">Esta divisão é uma proposta inicial, feita sem acesso aos dados internos. No cenário real, ela pode ser diferente e incluir outras áreas estratégicas do clube. O clube também pode já ter parte dessa separação na contabilidade, que seria o ponto de partida, ou já ter tudo isso bem definido, sem precisar de nenhuma modificação.</p>
    <div class="track"><h3>Gestão de crise</h3><p>${esc(CRISE.intro)}</p>
    <div class="tbl-wrap crise"><ol>${CRISE.etapas.map(x => `<li><small>${esc(x.q)}</small><b>${esc(x.t)}</b><p>${esc(x.d)}</p></li>`).join("")}</ol></div>
    <div class="cinza"><h3>Quem participa do grupo</h3><dl class="papeis">${CRISE.papeis.map(x => `<div><dt>${esc(x.n)}</dt><dd>${esc(x.d)}</dd></div>`).join("")}</dl></div></div>
`,

  "custos": () => `
    <div class="prose"><span class="eyebrow">Custos e eficiência</span><h2>Gastar menos e gastar melhor</h2>
    <p class="lead">${esc(CUSTOS.intro)}</p></div>
    <div class="track"><h3>As alavancas ao longo dos 180 dias</h3>${gantt()}</div>
    <div class="tbl-wrap"><table class="ptab"><thead><tr><th>#</th><th>Alavanca</th><th>O que fazer</th><th>Como medir</th><th>Quando</th></tr></thead><tbody>${CUSTOS.alavancas.map((a, i) => `<tr><td class="n">${i + 1}</td><td class="e">${esc(a.n)}</td><td>${esc(a.o)}</td><td>${esc(a.m)}</td><td class="p">${esc(a.q)}</td></tr>`).join("")}</tbody></table></div>
    ${regras("Quatro regras para cortar sem perder", CUSTOS.regras)}
    <div class="track"><h3>Já fiz isso antes</h3><div class="why cobre"><p>${md(CUSTOS.prova)}</p></div></div>`,

  "receitas": () => `
    <div class="prose"><span class="eyebrow">Receitas recorrentes</span><h2>Vender atletas por estratégia, e não por necessidade</h2>
    <p class="lead">${esc(RECEITAS.intro)}</p></div>
    <div class="track frentes"><h3>Frentes de operações</h3><div class="areas">${RECEITAS.frentes.map(f => `<article class="area${f.tag ? " top" : ""}">${f.tag ? `<span class="tag">${esc(f.tag)}</span>` : ""}<h3>${esc(f.n)}</h3><p>${esc(f.d)}</p><div class="g"><b>Por que importa</b>${esc(f.c)}</div></article>`).join("")}</div></div>
    <div class="track"><h3>Cenário atual</h3><div class="duo">
      <div class="mix"><h3>O que já cresceu entre 2024 e 2025</h3><div class="pares">${RECEITAS.evolucao.map(e => `<div><b>${esc(e.n)}</b>${[["2024", e.a], ["2025", e.b]].map(([y, v], i) => `<div class="hb${i ? " hl" : " soft"}"><span>${y}</span><div><i style="width:${(v / 118.9 * 100).toFixed(1)}%"></i></div><b>${brl(v)}</b></div>`).join("")}</div>`).join("")}</div><p class="sm">${md(RECEITAS.shows)}</p></div>
      <div class="sim"><h3>E se o sócio-torcedor crescer?</h3><p class="sm">Arraste para ver a receita anual estimada.</p>
        <label for="simR"><b id="simN"></b> sócios</label><input type="range" id="simR" min="30000" max="150000" step="1000" value="60000">
        <output id="simV" for="simR"></output><p class="sm" id="simD"></p>
        <p class="sm fine">Conta simples: número de sócios vezes R$ ${RECEITAS.simRec.toLocaleString("pt-BR")} por ano, a média estimada com dados públicos. Não é projeção: a receita por sócio muda conforme os planos.</p></div>
    </div>
    </div>
    <div class="track"><h3>Como medir</h3><div class="medir">${RECEITAS.meta.map(x => `<p>${md(x)}</p>`).join("")}</div></div>`,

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
    <div class="track"><h3>O ritmo da prestação de contas</h3><div class="ritmo">${CANAL.ritmo.map(x => `<div><small>${esc(x.q)}</small><b>${esc(x.t)}</b><p>${esc(x.d)}</p></div>`).join("")}</div></div>
    <div class="track"><h3>O canal "${esc(CANAL.nome)}"</h3><p>O nome é provisório. Seria um canal institucional no Instagram e no YouTube, criado com Comunicação e Marketing. As telas abaixo são uma <strong>simulação</strong>: o canal ainda não existe.</p>
    <div class="canal">${telaInsta()}${telaYT()}</div></div>
    <div class="track"><h3>As quatro séries</h3><div class="series">${CANAL.series.map(x => `<article>${cena(x)}<div><h4>${esc(x.n)}</h4><p>${esc(x.d)}</p></div></article>`).join("")}</div></div>
    ${regras("Quatro regras para o canal", CANAL.regras)}
    <div class="duo2"><div class="track"><h3>Começar com um teste</h3><div class="cinza"><p>${esc(CANAL.piloto)}</p></div></div><div class="track"><h3>O que medir</h3><div class="cinza"><ul>${CANAL.medir.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div></div></div>`,

  "porque": () => `
    <div class="prose"><span class="eyebrow">Por que eu</span><h2>Um executivo de operações, um torcedor desde criança</h2></div>
    ${PORQUE.video ? `<video class="vid" controls playsinline preload="metadata" src="${esc(PORQUE.video)}"></video>` : ""}
    <div class="prof"><div class="pcard"><h3>O profissional</h3><p>${esc(PORQUE.profissional)}</p><p><a href="${PORQUE.portfolio}" target="_blank" rel="noopener">Conheça a minha trajetória completa →</a></p></div>
    <dl>${PORQUE.fatos.map(f => `<div><dt><small>${esc(f.u)}</small>${esc(f.v)}</dt><dd>${esc(f.t)}</dd></div>`).join("")}</dl></div>
    <div class="assoc"><h3>Mais de dez anos em diretorias de associações</h3><p>${esc(PORQUE.assocIntro)}</p><div>${PORQUE.assoc.map(x => `<article><b>${esc(x.n)}</b><span>${esc(x.c)} · ${esc(x.q)}</span><p>${esc(x.d)}</p></article>`).join("")}</div></div>
    <div class="track"><h3>Compromisso com a formação no futebol</h3><p>${esc(FORMACAO.intro)}</p>
    <ol class="trilha">${FORMACAO.trilha.map(x => `<li><small>${esc(x.q)}</small><b><a href="${x.u}" target="_blank" rel="noopener">${esc(x.n)}</a></b><span>${esc(x.c)}</span><p>${esc(x.d)}</p></li>`).join("")}</ol></div>
    <div class="track"><h3>O que um gestor de clube estuda, e onde isso está neste plano</h3><p class="sm">${esc(FORMACAO.mapaIntro)}</p>
    <div class="tbl-wrap"><table class="ptab"><thead><tr><th>Tema do curso</th><th>Onde aparece neste plano</th><th>O que quero aprofundar</th></tr></thead><tbody>${FORMACAO.mapa.map(x => `<tr><td class="e">${esc(x.m)}</td><td><a href="#${x.h}">${esc(x.p)}</a></td><td>${esc(x.a)}</td></tr>`).join("")}</tbody></table></div>
    <p class="note">Temas resumidos a partir do programa público do curso, consultado em 4 de dezembro de 2026. A ordem da trilha depende das turmas abertas e da rotina do clube. Não tenho vínculo com a CBF Academy.</p></div>
    <div class="photos">${PORQUE.fotos.filter(f => !f.wide).map(foto).join("")}</div>
    <div class="torc-g">${PORQUE.fotos.filter(f => f.wide).map(foto).join("")}<div class="torc"><h3>O torcedor</h3><p>${esc(PORQUE.torcedor)}</p></div></div>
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
  if (h === "inicio") setupBen();
  if (h === "receitas") setupSim();
  window.scrollTo({top: 0});
}
window.addEventListener("hashchange", route);
function closeMenu() { const t = $("#tabs"), b = $("#menuBtn"); t.classList.remove("open"); b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-label", "Abrir menu"); }
$("#menuBtn").addEventListener("click", () => { const t = $("#tabs"), b = $("#menuBtn"); const open = !t.classList.contains("open"); t.classList.toggle("open", open); b.setAttribute("aria-expanded", String(open)); b.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu"); });
$("#tabs").addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });
document.body.insertAdjacentHTML("beforeend", `<a class="wa" href="${WA_URL}" target="_blank" rel="noopener" aria-label="Conversar com o Bruno no WhatsApp"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2z"/></svg><span>Falar com o Bruno</span></a>`);

/* ---------- Telê: respostas a partir do plano ---------- */
const STOP = new Set("a o e é de da do das dos em no na nos nas um uma uns umas para por com sem que qual quais quem como onde quando porque se ser ter tem mais menos muito pouco ao aos à às os as isso esse essa este esta isto ele ela eles elas seu sua seus suas meu minha ou já também sobre entre até depois antes vai vão fica ficam pode podem deve devem há foi são está estão queria quero gostaria saber conhecer entender explicar explica explique fale falar conte contar poderia voce voces tele bom boa dia tarde noite tudo bem ola oi obrigado obrigada favor acontece funciona faria fazer feito".split(" "));
const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const toks = s => norm(s).split(/[^a-z0-9]+/).filter(w => w.length > 2 && !STOP.has(w)).map(w => w.length > 5 ? w.slice(0, -1) : w);
const lc1 = t => /^([A-Z]{2}|P&L|Cotia|Morumbi|Ticketmaster)/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1);

const nucTxt = (f, n) => f.w + ", " + n.n + ". " + PLANO.pdca.filter(x => n[x.k]).map(x => x.n + ": " + n[x.k].map(lc1).join("; ") + ".").join(" ") + " Metas: " + n.kr.map(k => lc1(k.i) + " (" + lc1(k.m) + ")").join("; ") + ".";
const NUC_RE = [["Centro de Serviços Compartilhados (CSC)", /\bcsc\b|servicos compartilhados/], ["Diretoria", /diretoria/], ["Futebol Feminino e Demais Modalidades", /feminino|modalidades/], ["Futebol Profissional Masculino", /masculino|futebol profissional|barra funda/], ["Cotia", /cotia|\bbase\b/], ["Morumbi", /morumbi|estadio/], ["Marca, Sócio-Torcedor e Mídia", /\bmarca\b|socio|midia/], ["Lojas SAO", /\blojas?\b/], ["Clube Social", /clube social/]];
function nucFase(q) {
  const m = NUC_RE.find(x => x[1].test(q)); if (!m) return "";
  const i = /(\b30\b|primeiro mes|primeira fase|primeiros dias)/.test(q) ? 0 : /(\b100\b|segunda fase)/.test(q) ? 1 : /(\b180\b|terceira fase|ultima fase)/.test(q) ? 2 : -1;
  if (i < 0 && !/(\bfases?\b|\bmetas?\b)/.test(q)) return "";
  const fs = PLANO.fases.filter((f, k) => (i < 0 || k === i) && f.nucs.some(n => n.n === m[0]));
  if (!fs.length) return "O núcleo " + m[0] + " ainda não tem ações próprias nessa fase. " + PLANO.fases[i].nota;
  return fs.map(f => { const n = f.nucs.find(n => n.n === m[0]); return i < 0 ? f.w + ", " + n.n + ". Metas: " + n.kr.map(k => lc1(k.i) + " (" + lc1(k.m) + ")").join("; ") + "." : nucTxt(f, n); }).join("\n\n") + "\n\nA tabela completa está na seção \"Plano de 180 dias\".";
}

let CHUNKS = null;
function buildChunks() {
  const c = [];
  FAQ.forEach(([q, a]) => c.push({t: a, k: q + " " + a, w: 1.1, sec: "Início"}));
  PILARES.forEach(p => c.push({sec: "Início", t: p.t + ": " + plain(p.d) + " Como operações ajuda: " + lc1(plain(p.o)), k: p.t + " pilar programa proposta chapa " + plain(p.d) + " " + plain(p.o)}));
  BASES.forEach(b => c.push({sec: "Início", t: plain(b.d), k: b.t + " " + plain(b.d)}));
  c.push({sec: "Jornada do torcedor", t: "Sobre o site oficial, os pontos que o Bruno trataria primeiro: " + SITE.itens.map(x => lc1(x.b) + " (" + lc1(x.q) + ")").join("; ") + ".", k: "site página internet portal link calendário anúncio propaganda comunicação digital " + SITE.itens.map(x => x.a + " " + x.b).join(" ")});
  c.push({sec: "Diagnóstico", t: "Os principais números públicos: " + DIAG.kpis.map(k => k.v + " " + k.l).join("; ") + ".", k: "diagnóstico números balanço dívida receita caixa pessoal " + DIAG.kpis.map(k => k.v + " " + k.l).join(" ")});
  c.push({sec: "Diagnóstico", t: "O que exige atenção: " + DIAG.ruim.map(plain).join(" "), k: "preocupa problema risco " + DIAG.ruim.map(plain).join(" ")});
  c.push({sec: "Diagnóstico", t: "O que joga a favor: " + DIAG.bom.map(plain).join(" "), k: "favor positivo bom " + DIAG.bom.map(plain).join(" ")});
  c.push({sec: "Diagnóstico", t: "O que está em aberto: " + DIAG.aberto.map(plain).join(" "), k: "aberto indefinido " + DIAG.aberto.map(plain).join(" ")});
  JORNADA.filter(r => !r.sep).forEach(r => {
    const body = r.cells.map((cl, i) => cl.length ? PHASES[i].n + ": " + cl.map(x => x.t.toLowerCase() + (x.d ? " (" + x.d + ")" : "")).join(", ") : "").filter(Boolean).join("; ");
    c.push({sec: "Jornada do torcedor", t: "Na jornada do torcedor, " + r.lane.toLowerCase() + ": " + body + ".", k: "jornada torcedor " + r.lane + " " + body});
  });
  NUCLEOS.forEach(a => c.push({sec: "Operação", t: a.n + ". De onde vem a receita: " + lc1(a.rec) + " Para onde vai o custo: " + lc1(a.cus) + " A pergunta que o P&L responde: " + a.per + " O que medir: " + lc1(a.mede), k: a.n + " " + a.n + " " + a.n + " núcleo " + a.s + " " + a.rec + " " + a.cus + " " + a.mede}));
  c.push({sec: "Operação", t: "O Centro de Serviços Compartilhados (CSC) atende a todos os núcleos: " + CENTRO.map(x => x.n + " (" + lc1(x.d).replace(/\.$/, "") + ")").join("; ") + ".", k: "centro serviços compartilhados csc holding corporativo finanças jurídico compliance pessoas rh tecnologia " + CENTRO.map(x => x.d).join(" ")});
  CUSTOS.alavancas.forEach(a => c.push({sec: "Custos e eficiência", t: a.n + " (" + lc1(a.q) + "): " + a.o + " Como medir: " + lc1(a.m) + ".", k: "custo corte economia " + a.n + " " + a.o}));
  c.push({sec: "Custos e eficiência", t: "As regras para cortar sem perder: " + CUSTOS.regras.map(plain).join(" "), k: "regras cortar proteger receita base comparação " + CUSTOS.regras.map(plain).join(" ")});
  RECEITAS.frentes.forEach(f => c.push({sec: "Receitas recorrentes", t: f.n + ": " + f.d + " " + plain(f.c), k: "receita " + f.n + " " + f.n + " " + f.d + " " + f.c}));
  c.push({sec: "Plano de 180 dias", t: PLANO.missao, k: "missão objetivo cargo papel " + PLANO.missao});
  c.push({sec: "Plano de 180 dias", t: PLANO.premissa, k: "premissa dia zero posse janeiro " + PLANO.premissa});
  c.push({sec: "Plano de 180 dias", t: PLANO.fora, k: "fora escopo futebol cfo limite reporte " + PLANO.fora});
  PLANO.resp.forEach(r => c.push({sec: "Plano de 180 dias", t: r.t + ": " + r.d, k: r.t + " " + r.t + " responsabilidade " + r.d}));
  PLANO.fases.forEach(f => {
    c.push({sec: "Plano de 180 dias", t: f.w + ", " + f.n.toLowerCase() + ". " + f.obj + " Metas principais: " + krs(f).map(k => lc1(k.i) + " (" + k.m + ")").join("; ") + ".", k: f.w + " " + f.n + " fase dias mês " + f.obj + " " + krs(f).map(k => k.i).join(" ")});
    f.nucs.forEach(n => c.push({sec: "Plano de 180 dias", t: nucTxt(f, n), k: f.w + " fase " + n.n + " " + nucTxt(f, n)}));
  });
  c.push({sec: "Plano de 180 dias", t: "Depois dos 180 dias: " + PLANO.depois.map(d => d.t + ". " + d.d).join(" "), k: "depois seguinte futuro próximo 2028 " + PLANO.depois.map(d => d.t + " " + d.d).join(" ")});
  c.push({sec: "Plano de 180 dias", t: "Cada fase segue o ciclo PDCA: " + PLANO.pdca.map(x => lc1(x.n) + " (" + lc1(x.d).replace(/\.$/, "") + ")").join(", ") + ".", k: "pdca ciclo método melhoria contínua planejar fazer checar agir"});
  c.push({sec: "Por que eu", t: PORQUE.profissional, k: "bruno experiência trajetória quem " + PORQUE.profissional});
  c.push({sec: "Por que eu", t: PORQUE.assocIntro + " " + PORQUE.assoc.map(x => x.n + " (" + lc1(x.c) + ", " + x.q + "): " + lc1(x.d)).join(" "), k: "associação diretoria associações cdl agm poder público conselho estatuto política " + PORQUE.assocIntro});
  c.push({sec: "Por que eu", t: PORQUE.torcedor, k: "torcedor paixão são-paulino família " + PORQUE.torcedor});
  CRISE.etapas.forEach(x => c.push({sec: "Operação", t: "Na gestão de crise, " + lc1(x.t) + " (" + lc1(x.q) + "): " + lc1(x.d), k: "crise imprensa " + x.t + " " + x.d}));
  ESTRUTURA.dirs.forEach(x => c.push({sec: "Operação", t: "Diretoria de " + x.n + ": continua cuidando de " + lc1(x.f) + " Operações apoia com " + lc1(x.o), k: "diretoria diretor " + x.n + " " + x.f + " " + x.o}));
  CANAL.series.forEach(x => c.push({sec: "Transparência", t: "Série \"" + x.n + "\": " + x.d, k: "canal série vídeo " + x.n + " " + x.d}));
  const df = {};
  c.forEach(x => { x.s = toks(x.k); new Set(x.s).forEach(w => df[w] = (df[w] || 0) + 1); });
  c.forEach(x => { x.tf = {}; x.s.forEach(w => x.tf[w] = (x.tf[w] || 0) + 1); });
  CHUNKS = {c, df, n: c.length};
}
const DRAFT = "Vale lembrar que este plano é uma proposta pessoal do Bruno, feita a partir de informações públicas. Ele não é um documento do clube nem da chapa, e precisa ser ajustado com os dados internos e com as prioridades da nova gestão.";
let draftSaid = false;
const draftOnce = () => { if (draftSaid) return ""; draftSaid = true; return "\n\n" + DRAFT; };
const faqA = k => FAQ.find(([q]) => norm(q).includes(k))[1];
function socialPart(q) {
  const n = norm(q).trim(); let g = "";
  const greet = /\b(ola|oi|bom dia|boa tarde|boa noite|e ai|salve)\b/.test(n);
  const how = /(tudo bem|tudo bom|como vai|td bem|beleza)/.test(n);
  const thanks = /(obrigad|valeu|agradec)/.test(n);
  const bye = /(tchau|ate mais|ate logo)\b/.test(n);
  if (greet && how) g = "Olá! Tudo bem comigo, obrigado por perguntar. E com você?";
  else if (how) g = "Tudo bem comigo, obrigado por perguntar. E com você?";
  else if (greet) g = "Olá! Que bom ter você por aqui.";
  if (thanks) g = (g ? g + " " : "") + "Eu que agradeço o interesse!";
  if (bye) g = (g ? g + " " : "") + "Até mais! Se surgir outra dúvida, é só me chamar pelo botão Telê no alto da tela.";
  const rest = n.replace(/\b(ola|oi|bom dia|boa tarde|boa noite|e ai|salve)\b[,!. ]*/g, "").replace(/\btele\b[,!. ]*/, "").replace(/(tudo bem|tudo bom|como vai|td bem)[?,!. ]*/, "").replace(/(obrigad[oa]|valeu)[!. ]*/, "").replace(/(tchau|ate mais|ate logo)[!. ]*/, "").trim();
  return {g, rest, only: toks(rest).length === 0};
}
const INTENTS = [
  {re: /(gestao de crise|comite de crise|\bcrises?\b|escandalo)/, a: () => CRISE.intro + "\n\nAs etapas são: " + CRISE.etapas.map(x => lc1(x.t) + " (" + lc1(x.q) + ")").join(", ") + ". O detalhe está na seção \"Operação\"."},
  {re: /(\bcbf\b|\bcursos?\b|formacao no futebol|experiencia (no|com|em) futebol)/, nd: true, a: () => "Nas palavras do Bruno: \"" + FORMACAO.intro + "\"\n\nA trilha prevista: " + FORMACAO.trilha.map(x => x.n + " (" + lc1(x.q) + ")").join("; ") + ". O detalhe está na seção \"Por que eu\"."},
  {re: /(transparen|prestacao de contas|prestar contas|instagram|youtube|influenc|bruno do sao paulo|\bcanal\b)/, a: () => CANAL.intro + "\n\nO canal \"" + CANAL.nome + "\", com nome provisório, teria quatro séries: " + CANAL.series.map(x => x.n).join("; ") + ". " + plain(CANAL.regras[0]) + " As simulações estão na seção \"Transparência\"."},
  {re: /(organograma|\bceo\b|executivo de operacoes|hierarquia|estrutura (de gestao|do clube|ideal)|mudar (toda )?a estrutura|quem (o bruno )?responde|diretorias)/, a: () => ESTRUTURA.intro + "\n\nE a mudança é gradual: " + lc1(plain(ESTRUTURA.regras[0])) + " " + plain(ESTRUTURA.regras[1]) + " O desenho está na seção \"Operação\"."},
  {re: /(associac|\bcdl\b|\bagm\b|gato mineiro|poder publico|experiencia politica)/, nd: true, a: () => "Nas palavras do Bruno: \"" + PORQUE.assocIntro + "\"\n\n" + PORQUE.assoc.map(x => "• " + x.n + ", " + lc1(x.c) + ", " + x.q + ": " + lc1(x.d)).join("\n") + "\n\nO detalhe está na seção \"Por que eu\"."},
  {re: /(ja foi feito|ja foi construido|ja existe|ja funciona|quem (ja )?passou|desprez|trabalho anterior)/, nd: true, a: () => faqA("ja foi feito")},
  {re: /(salari|remunera|pretensao|quanto (ele|o bruno) (ganha|quer|cobra)|beneficios do cargo)/, nd: true, a: () => "Remuneração e condições não fazem parte deste plano. É um assunto para conversar diretamente com o Bruno, pelo botão de WhatsApp no canto inferior da tela."},
  {re: /(eleic|politic|oposicao|conselheiro|chapa adversaria|casares|massis|gestao anterior|gestoes anteriores|culpa|impeachment)/, nd: true, a: () => "Este plano não entra em disputas políticas nem avalia gestões anteriores. Ele trata de como a operação do clube pode ajudar a nova gestão a cumprir o programa: reorganizar as finanças, profissionalizar a administração e prestar contas. A seção \"Diagnóstico\" traz apenas os números públicos, com as fontes."},
  {re: /(diretor de futebol|contratar jogador|elenco|tecnico|treinador|escalac|reforco|qual jogador|vender (o )?jogador)/, nd: true, a: () => faqA("futebol")},
  {re: /(nucleo|grupo|p&l|\bdre\b|budget|empresas? independente|holding|\bcsc\b|servicos compartilhados|rateio|unidades? de negocio)/, a: () => faqA("como um grupo") + "\n\nOs núcleos propostos são: " + NUCLEOS.map(x => x.n).join("; ") + ". Um Centro de Serviços Compartilhados atende a todos. O detalhe está na seção \"Operação\"."},
  {re: /(\bpit\b|integridade|compliance|armelin|etica|conflito de interesse)/, a: () => faqA("pit")},
  {re: /(\bsite\b|portal|pagina do clube|calendario do clube|spfcplay)/, a: () => "O Bruno consultou o site oficial em dezembro de 2026, e estes são os pontos em que ele vê mais espaço para evoluir.\n\n" + SITE.itens.map(x => "• " + x.a + ". O que fazer: " + lc1(x.b) + " (" + lc1(x.q) + ").").join("\n") + "\n\nO quadro completo está na seção \"Jornada do torcedor\"."},
  {re: /(\bsaf\b|sociedade anonima|investidor|vender o clube)/, a: () => faqA("saf")},
  {re: /(contrato|auditoria|auditar)/, a: () => faqA("contratos") + "\n\nO banco de dados de contratos aparece nas seções \"Custos e eficiência\" e \"Plano de 180 dias\"."},
  {re: /(15|20) ?%|corte|cortar|reduzir custo|reducao de custo|economi|despesa/, a: () => faqA("cortar custos") + "\n\n" + CUSTOS.prova.replace(/\*\*/g, "")},
  {re: /(socio|socio-torcedor|socio torcedor|ticketmaster|feng|plano de socio)/, a: () => faqA("socio-torcedor") + " As ações estão nas seções \"Jornada do torcedor\" e \"Receitas recorrentes\"."},
  {re: /(naming|nome do estadio|mondelez)/, a: () => { const f = RECEITAS.frentes[0]; return f.n + ": " + f.d + " " + plain(f.c) + "\n\nDetalhes na seção \"Receitas recorrentes\"."; }},
  {re: /(estadio|morumbi|show|evento|gramado|live nation|experiencias|visita|tour)/, a: () => { const f = RECEITAS.frentes[2]; return f.n + ": " + f.d + " " + plain(f.c) + "\n\n" + plain(RECEITAS.shows) + " Detalhes na seção \"Receitas recorrentes\"."; }},
  {re: /(primeira semana|primeiro mes|primeiros 30|primeiros dias|ao chegar|comeco)/, a: () => { const f = PLANO.fases[0]; return faqA("primeira semana") + "\n\nNos " + lc1(f.w) + ", as metas principais são: " + krs(f).map(k => lc1(k.i) + " (" + k.m + ")").join("; ") + ". Detalhes na seção \"Plano de 180 dias\"."; }},
  {re: /(pdca|melhoria continua|ciclo)/, a: () => "Cada fase segue o ciclo PDCA, em etapas pequenas: " + PLANO.pdca.map(x => lc1(x.n) + " (" + lc1(x.d).replace(/\.$/, "") + ")").join(", ") + ". O detalhe está na seção \"Plano de 180 dias\"."},
  {re: /\b100 dias|cem dias/, a: () => "Até o dia 100, que é o prazo das auditorias no programa da chapa, o plano tem duas fases.\n\n" + PLANO.fases.slice(0, 2).map(f => f.w + ", " + f.n.toLowerCase() + ". Metas principais: " + krs(f).map(k => lc1(k.i) + " (" + k.m + ")").join("; ") + ".").join("\n\n") + "\n\nO detalhe está na seção \"Plano de 180 dias\"."},
  {re: /(180 dias|90 dias|plano por fase|fases do plano|cronograma|metas do plano|quais as metas)/, a: () => "O plano tem três fases. " + PLANO.fases.map(f => f.w + ", " + f.n.toLowerCase() + ", com este objetivo: " + lc1(f.obj)).join(" ") + "\n\nO detalhe está na seção \"Plano de 180 dias\"."},
  {re: /(cargo|funcao|papel|escopo|responsabilidad|o que (ele|o bruno) faria|vaga)/, a: () => "A missão proposta é esta: " + PLANO.missao + "\n\nSão " + PLANO.resp.length + " frentes: " + PLANO.resp.map(r => lc1(r.t)).join("; ") + ". " + PLANO.fora + " Detalhes na seção \"Plano de 180 dias\"."},
  {re: /(quem e o bruno|quem e voce|quem escreveu|quem fez|autor|por que o bruno|por que ele|experiencia (do bruno|dele|profissional)|trajetoria|curriculo)/, nd: true, a: () => "Este plano foi escrito pelo Bruno Glória Nogueira. Nas palavras dele: \"" + PORQUE.profissional + "\"\n\nE como torcedor: \"" + PORQUE.torcedor + "\"\n\nA trajetória completa está em brunoglorianogueira.github.io, e a seção \"Por que eu\" tem as fotos de torcedor."},
  {re: /(torce|torcedor desde|paixao|sao-paulino|sao paulino|familia)/, nd: true, a: () => "Nas palavras do Bruno: \"" + PORQUE.torcedor + "\" As fotos estão na seção \"Por que eu\"."},
  {re: /divida/, a: () => "A dívida era de " + DIAG.divida.map(x => "R$ " + x.t + " milhões (" + lc1(x.l) + ")").join(", ") + ". As fontes usam definições diferentes de dívida, então o valor precisa ser confirmado com os dados internos. A renegociação fica com a área financeira; operações ajuda com contratos revistos e orçamento por núcleo. As fontes estão na seção \"Diagnóstico\"."},
  {re: /(receita|balanco|numeros|financ|caixa)/, a: () => "Pelos números públicos: " + DIAG.kpis.slice(0, 5).map(k => k.v + " " + k.l).join("; ") + ". As fontes e a composição da receita estão na seção \"Diagnóstico\"."},
  {re: /(o que e (este|esse) plano|sobre o plano|o que tem (aqui|nesta pagina)|o que posso perguntar|o que voce sabe)/, nd: true, a: () => "Esta página reúne uma proposta do Bruno para a área de operações do São Paulo nos primeiros 180 dias da nova gestão. São oito seções: \"Diagnóstico\", \"Jornada do torcedor\", \"Operação\", \"Custos e eficiência\", \"Receitas recorrentes\", \"Plano de 180 dias\", \"Transparência\" e \"Por que eu\". Pode me perguntar sobre qualquer uma delas."}
];
function answer(q) {
  if (!CHUNKS) buildChunks();
  const sp = socialPart(q);
  const pre = sp.g ? sp.g + "\n\n" : "";
  if (sp.only) return (sp.g || "Olá!") + (/agradeco|Ate mais/i.test(norm(sp.g)) ? "" : " Em que posso ajudar? Pode perguntar sobre o diagnóstico, a jornada do torcedor, os núcleos do clube, custos, receitas ou o plano de 180 dias.");
  const nq = norm(sp.rest || q);
  const nf = nucFase(nq); if (nf) return pre + nf + draftOnce();
  const it = INTENTS.find(i => i.re.test(nq));
  if (it) return pre + it.a() + (it.nd ? "" : draftOnce());
  const qs = [...new Set(toks(sp.rest || q))];
  const sc = CHUNKS.c.map(x => { let s = 0; qs.forEach(w => { if (x.tf[w]) s += Math.log(1 + CHUNKS.n / CHUNKS.df[w]) * (1 + Math.log(x.tf[w])); }); return {x, s: s * (x.w || 1) / Math.sqrt(1 + x.s.length / 40)}; }).sort((a, b) => b.s - a.s);
  const WEAK = new Set(toks("bruno plano clube sao paulo spfc time gestao presidente area"));
  const strong = qs.filter(w => !WEAK.has(w));
  if (!strong.length || !sc[0].s || strong.filter(w => sc[0].x.tf[w]).length * 2 < strong.length) return pre + "Essa pergunta vai além do que está escrito neste plano, então prefiro não arriscar uma resposta. Posso falar sobre o diagnóstico, a jornada do torcedor, os núcleos do clube, custos, receitas ou o plano de 180 dias. Para o resto, o melhor é conversar direto com o Bruno, pelo WhatsApp no canto inferior da tela.";
  let out = "Pelo que está no plano: " + sc[0].x.t;
  const secs = [sc[0].x.sec];
  if (sc[1] && sc[1].s > sc[0].s * 0.85 && sc[1].x !== sc[0].x) { out += "\n\n" + sc[1].x.t; secs.push(sc[1].x.sec); }
  const us = [...new Set(secs.filter(Boolean))];
  if (us.length) out += "\n\nVocê encontra mais detalhes na seção " + us.map(x => "\"" + x + "\"").join(" e ") + ".";
  return pre + out + draftOnce();
}
function setupBen() {
  const faq = $("#faq"), ans = $("#ans"), form = $("#askForm");
  faq.innerHTML = FAQ.map(([q], i) => `<button class="chip" type="button" data-i="${i}">${esc(q)}</button>`).join("");
  faq.onclick = e => { const b = e.target.closest("button[data-i]"); if (!b) return; const [q, a] = FAQ[+b.dataset.i]; ans.innerHTML = `<span class="who">Telê · ${esc(q)}</span>${esc(a)}`; };
  form.onsubmit = e => { e.preventDefault(); const q = $("#q").value.trim(); if (!q) { $("#q").focus(); return; } ans.innerHTML = `<span class="who">Telê · ${esc(q)}</span>${esc(answer(q))}`; };
}

/* Janela "por que um assistente" */
const INFO_TXT = "O nome é uma homenagem de torcedor a Telê Santana; o assistente não fala em nome dele nem reproduz opiniões dele. Esta página é estática, hospedada no GitHub, e não chama nenhum serviço de IA. Um agente de IA de verdade, aberto a qualquer visitante, exigiria uma chave paga e um servidor para guardá-la em segredo, com custo por uso e o risco de a IA responder algo fora do que está escrito. Por isso o Telê é um assistente: ele responde apenas com base no conteúdo deste plano, e quando a pergunta vai além disso, ele diz com franqueza.";
let infoEl = null, infoBtn = null;
function closeInfo() { if (infoEl) { infoEl.remove(); infoEl = null; } if (infoBtn) { infoBtn.setAttribute("aria-expanded", "false"); infoBtn = null; } }
document.addEventListener("click", e => {
  const b = e.target.closest("[data-info]");
  if (b) {
    e.preventDefault(); e.stopPropagation(); const same = b === infoBtn; closeInfo(); if (same) return;
    infoBtn = b; b.setAttribute("aria-expanded", "true");
    infoEl = document.createElement("div"); infoEl.className = "info-pop"; infoEl.setAttribute("role", "dialog");
    infoEl.innerHTML = '<button type="button" class="x" aria-label="Fechar">×</button><b>Por que o Telê é um assistente, e não um agente de IA?</b>' + esc(INFO_TXT);
    document.body.appendChild(infoEl);
    const r = b.getBoundingClientRect(), w = infoEl.offsetWidth, h = infoEl.offsetHeight;
    infoEl.style.left = Math.min(Math.max(16, r.left - 20), window.innerWidth - w - 16) + "px";
    let top = r.bottom + 8; if (top + h > window.innerHeight - 16) top = Math.max(16, r.top - h - 8);
    infoEl.style.top = top + "px";
    infoEl.querySelector(".x").onclick = closeInfo; return;
  }
  if (infoEl && !infoEl.contains(e.target)) closeInfo();
});
window.addEventListener("scroll", closeInfo, {passive: true});

/* Chat flutuante */
const chat = {el: null};
function addMsg(text, who) { const m = document.createElement("div"); m.className = "msg " + who; m.textContent = text; const body = $("#chatBody"); body.appendChild(m); body.scrollTop = body.scrollHeight; }
function buildChat() {
  document.body.insertAdjacentHTML("beforeend", `<div class="chat" id="chat" role="dialog" aria-label="Conversa com o Telê" hidden>
    <div class="chat-head"><span class="avatar" aria-hidden="true">T</span><div><b>Telê <button type="button" class="info-btn" data-info aria-label="Sobre o Telê" aria-expanded="false">i</button></b><small>Assistente deste plano</small></div><button type="button" id="chatClose" aria-label="Fechar conversa">×</button></div>
    <div class="chat-body" id="chatBody"><div class="msg bot">Olá, eu sou o Telê, o assistente desta proposta. Respondo com base no diagnóstico, na jornada do torcedor, nos núcleos do clube e no plano de 180 dias. Escreva a sua pergunta ou escolha uma abaixo.</div><div class="chat-chips" id="chatChips"></div></div>
    <form class="chat-form" id="chatForm"><label for="chatInput" style="position:absolute;left:-9999px">Sua pergunta</label><input id="chatInput" autocomplete="off" placeholder="Escreva a sua pergunta"><button class="btn" type="submit">Enviar pergunta</button></form>
    <p class="chat-note">Você pode chamar o Telê sempre que quiser, pelo botão no alto da tela.</p>
  </div>`);
  chat.el = $("#chat");
  $("#chatChips").innerHTML = FAQ.map(([q], i) => `<button class="chip" type="button" data-i="${i}">${esc(q)}</button>`).join("");
  $("#chatChips").onclick = e => { const b = e.target.closest("button[data-i]"); if (!b) return; const [q, a] = FAQ[+b.dataset.i]; addMsg(q, "me"); addMsg(a, "bot"); };
  $("#chatClose").onclick = closeChat;
  $("#chatForm").onsubmit = e => { e.preventDefault(); const inp = $("#chatInput"), q = inp.value.trim(); if (!q) { inp.focus(); return; } inp.value = ""; addMsg(q, "me"); addMsg(answer(q), "bot"); };
}
function openChat() { if (!chat.el) buildChat(); chat.el.hidden = false; document.body.classList.add("chat-open"); $("#benBtn").setAttribute("aria-expanded", "true"); closeMenu(); setTimeout(() => { const i = $("#chatInput"); if (i) i.focus(); }, 50); }
function closeChat() { if (!chat.el) return; chat.el.hidden = true; document.body.classList.remove("chat-open"); $("#benBtn").setAttribute("aria-expanded", "false"); }
$("#benBtn").addEventListener("click", () => { chat.el && !chat.el.hidden ? closeChat() : openChat(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeChat(); closeInfo(); closeMenu(); } });

route();
