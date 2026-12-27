/* ==========================================================================
   UM ABRAÇO QUENTINHO — Personalização, corações e interatividade
   --------------------------------------------------------------------------
   Podes personalizar nomes, elogios, mensagens do abraço e a nota final
   diretamente neste ficheiro, sem precisares de mexer no HTML ou no CSS.
   ========================================================================== */

/* ✨ 1. PERSONALIZA AQUI OS NOMES */
const CONFIG = {
  // Nome (ou alcunha carinhosa) dela:
  nomeDela: "meu bem",

  // O teu nome (ou assinatura na nota final):
  meuNome: "Quem te quer muito bem",

  // Texto que aparece depois de ela aceitar o abraço na carta final:
  mensagemFinal:
    "Abraço apertado aceite e guardado com muito amor. Estou sempre a uma mensagem de distância. ♡",
};

/* ✨ 2. PERSONALIZA AQUI OS BILHETES DE PALAVRAS BOAS (secção dos cartões) */
const BILHETES_CARINHO = [
  {
    tom: "peach",
    titulo: "Não tens de correr",
    texto:
      "Ninguém te exige pressa para voltares a sorrir como antes. Descansa o coração o tempo que for preciso.",
  },
  {
    tom: "lavender",
    titulo: "És muito querida",
    texto:
      "A forma como te preocupas com os outros e os pequenos detalhes que reparas tornam-te uma pessoa verdadeiramente rara.",
  },
  {
    tom: "cream",
    titulo: "Mais forte do que julgas",
    texto:
      "Olha para tudo o que já atravessaste e superaste. Mesmo quando te sentes frágil, há em ti uma coragem enorme.",
  },
  {
    tom: "lavender",
    titulo: "O teu sorriso ilumina",
    texto:
      "Quando sorris de verdade, parece que tudo à volta fica logo mais leve. Tenho a certeza de que esse sorriso vai voltar.",
  },
  {
    tom: "peach",
    titulo: "Não és um peso",
    texto:
      "Nunca, em momento algum, estás a incomodar por precisares de apoio, de um desabafo ou de um abraço em silêncio.",
  },
  {
    tom: "cream",
    titulo: "Faz diferença estares aqui",
    texto:
      "O mundo é genuinamente mais bonito, mais doce e mais interessante simplesmente porque tu fazes parte dele.",
  },
];

/* ✨ 3. PERSONALIZA AQUI AS MENSAGENS DO BOTÃO "ABRE QUANDO PRECISARES DE UM ABRAÇO" */
const MENSAGENS_ABRACO = [
  { categoria: "lembrete gentil", texto: "Já bebeste água hoje? Vai dar um golinho agora, por mim." },
  { categoria: "elogio sincero", texto: "O teu sorriso ilumina tudo à volta — mesmo quando tu não reparas." },
  { categoria: "abraço em palavras", texto: "És muito mais forte do que pensas, e também mereces descansar." },
  { categoria: "estou aqui", texto: "Estou aqui para ti sempre que precisares — para falar ou só para ficar em silêncio." },
  { categoria: "lembrete gentil", texto: "Larga os ombros um bocadinho. Não precisas de carregar o mundo inteiro hoje." },
  { categoria: "elogio sincero", texto: "A tua doçura deixa uma marca boa em quem tem a sorte de se cruzar contigo." },
  { categoria: "só porque sim", texto: "Se pudesse, passava aí agora só para te dar um abraço daqueles bem longos." },
  { categoria: "abraço em palavras", texto: "Está tudo bem em não estar bem hoje. O teu valor não diminui nos dias tristes." },
  { categoria: "lembrete gentil", texto: "Já comeste alguma coisa quentinha hoje? O teu corpo também merece carinho." },
  { categoria: "elogio sincero", texto: "Admiro mesmo a forma bonita como sentes e te importas com as pessoas." },
  { categoria: "esperança suave", texto: "Nenhuma nuvem fica parada no céu para sempre. Aos poucos, a luz volta a entrar." },
  { categoria: "abraço em palavras", texto: "Não te compares com ninguém nos teus dias difíceis. Estás a fazer o teu melhor." },
  { categoria: "estou aqui", texto: "Se te apetecer desabafar sem filtros, eu prometo ouvir sem julgar." },
  { categoria: "elogio sincero", texto: "Tens uma presença que acalma o coração só de saber que existes." },
  { categoria: "lembrete gentil", texto: "Faz uma pequena pausa do ecrã daqui a pouco e olha para o céu ou para uma janela." },
  { categoria: "só porque sim", texto: "Lembrete rápido: alguém está muito orgulhoso de ti, exatamente como és hoje." },
  { categoria: "abraço em palavras", texto: "Permite-te ser gentil contigo própria, tal como és com quem amas." },
  { categoria: "esperança suave", texto: "Ainda vais viver tantos dias bonitos e risadas boas que nem imaginas agora." },
  { categoria: "elogio sincero", texto: "O teu jeitinho único de ver as coisas faz toda a diferença." },
  { categoria: "lembrete gentil", texto: "Um passinho pequeno de cada vez já conta muito. Hoje não precisas de correr." },
  { categoria: "estou aqui", texto: "Mesmo de longe, o meu carinho está sempre pertinho de ti." },
  { categoria: "só porque sim", texto: "Mereces descanso, paz na cabeça e mil motivos leves para sorrir." },
  { categoria: "abraço em palavras", texto: "Não precisas de ser forte o tempo inteiro. Podes simplesmente descansar um bocadinho." },
  { categoria: "elogio sincero", texto: "Gosto tanto de ti e da luz bonita que trazes sem sequer tentares." },
];

/* ✨ 4. Sussurros que aparecem quando ela toca no coração grande do início */
const SUSSURROS_CORACAO = [
  "mais um abraço só para ti ♡",
  "lembra-te: és muito especial",
  "um bocadinho de carinho extra",
  "vai ficar tudo bem, devagarinho",
  "tens um lugar gigante no meu coração",
];

/* Paleta delicada dos corações animados */
const CORES_CORACOES = [
  "#E596A1",
  "#D47481",
  "#F0B7AA",
  "#CBB7E3",
  "#E8A6B8",
  "#B95A69",
];

const HEART_SVG =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.1C10.9 20.1 2.5 13.1 2.5 7.9 2.5 4.8 4.9 2.5 7.9 2.5c1.7 0 3.2.8 4.1 2.1.9-1.3 2.4-2.1 4.1-2.1 3 0 5.4 2.3 5.4 5.4 0 5.2-8.4 12.2-9.5 13.2z"/></svg>';

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

/* --------------------------------------------------------------------------
   Aplicar nomes personalizados no HTML
   -------------------------------------------------------------------------- */
function aplicarNomes() {
  document.querySelectorAll("[data-nome-dela]").forEach((el) => {
    el.textContent = CONFIG.nomeDela;
  });
  document.querySelectorAll("[data-meu-nome]").forEach((el) => {
    el.textContent = CONFIG.meuNome;
  });
}

/* --------------------------------------------------------------------------
   Corações a flutuar suavemente no fundo da página
   -------------------------------------------------------------------------- */
function iniciarCoracoesDeFundo() {
  if (prefersReducedMotion) return;

  const container = document.getElementById("floating-hearts");
  if (!container) return;

  const criarCoracao = (comAtrasoInicial = false) => {
    const el = document.createElement("span");
    el.className = "bg-heart";
    el.innerHTML = HEART_SVG;

    const tamanho = 12 + Math.random() * 20;
    const duracao = 13 + Math.random() * 11;
    const left = Math.random() * 98;
    const drift = (Math.random() - 0.5) * 90;
    const maxOpacity = (0.24 + Math.random() * 0.24).toFixed(2);
    const cor = CORES_CORACOES[Math.floor(Math.random() * CORES_CORACOES.length)];

    el.style.width = `${tamanho}px`;
    el.style.height = `${tamanho}px`;
    el.style.left = `${left}%`;
    el.style.color = cor;
    el.style.animationDuration = `${duracao}s`;
    el.style.setProperty("--drift", `${drift}px`);
    el.style.setProperty("--max-opacity", maxOpacity);
    el.style.setProperty("--rot-start", `${-16 + Math.random() * 32}deg`);
    el.style.setProperty("--rot-mid", `${-18 + Math.random() * 36}deg`);
    el.style.setProperty("--rot-end", `${-20 + Math.random() * 40}deg`);

    if (comAtrasoInicial) {
      el.style.animationDelay = `${-Math.random() * duracao}s`;
    }

    container.appendChild(el);
    window.setTimeout(() => el.remove(), (duracao + 1) * 1000);
  };

  // Começar já com alguns corações espalhados suavemente pelo ecrã
  const quantidadeInicial = window.innerWidth < 600 ? 10 : 16;
  for (let i = 0; i < quantidadeInicial; i++) {
    criarCoracao(true);
  }

  // Continuar a libertar novos corações com leveza
  const intervalo = window.innerWidth < 600 ? 1700 : 1200;
  window.setInterval(() => {
    if (document.hidden) return;
    criarCoracao(false);
  }, intervalo);
}

/* --------------------------------------------------------------------------
   Efeito de corações a aparecer e subir quando se clica nos botões
   -------------------------------------------------------------------------- */
function soltarCoracoes(x, y, quantidade = 16, chuvaAmpla = false) {
  if (prefersReducedMotion) return;

  const layer = document.getElementById("burst-layer");
  if (!layer) return;

  for (let i = 0; i < quantidade; i++) {
    const heart = document.createElement("span");
    heart.className = "burst-heart";
    heart.innerHTML = HEART_SVG;

    const size = 12 + Math.random() * (chuvaAmpla ? 20 : 14);
    const dur = 1.05 + Math.random() * 0.9;
    const spreadX = chuvaAmpla ? 340 : 160;
    const offsetX = chuvaAmpla ? (Math.random() - 0.5) * 200 : (Math.random() - 0.5) * 28;
    const dx = (Math.random() - 0.5) * spreadX;
    const dy = -(90 + Math.random() * (chuvaAmpla ? 280 : 185));
    const rot = -36 + Math.random() * 72;
    const endScale = 0.8 + Math.random() * 0.6;
    const color = CORES_CORACOES[Math.floor(Math.random() * CORES_CORACOES.length)];

    heart.style.setProperty("--start-x", `${x + offsetX}px`);
    heart.style.setProperty("--start-y", `${y}px`);
    heart.style.setProperty("--dx", `${dx}px`);
    heart.style.setProperty("--dy", `${dy}px`);
    heart.style.setProperty("--size", `${size}px`);
    heart.style.setProperty("--dur", `${dur}s`);
    heart.style.setProperty("--rot", `${rot}deg`);
    heart.style.setProperty("--end-scale", `${endScale}`);
    heart.style.setProperty("--heart-color", color);
    heart.style.animationDelay = `${Math.random() * 0.16}s`;

    layer.appendChild(heart);
    window.setTimeout(() => heart.remove(), (dur + 0.35) * 1000);
  }
}

function soltarCoracoesDoElemento(el, quantidade = 16, chuvaAmpla = false) {
  const rect = el.getBoundingClientRect();
  soltarCoracoes(rect.left + rect.width / 2, rect.top + rect.height / 2, quantidade, chuvaAmpla);
}

/* --------------------------------------------------------------------------
   Coração principal do início (clicável!)
   -------------------------------------------------------------------------- */
function iniciarCoracaoPrincipal() {
  const btn = document.getElementById("hero-heart-btn");
  const whisper = document.getElementById("hero-heart-whisper");
  if (!btn || !whisper) return;

  let indice = 0;
  btn.addEventListener("click", () => {
    soltarCoracoesDoElemento(btn, 14, false);
    whisper.textContent = SUSSURROS_CORACAO[indice % SUSSURROS_CORACAO.length];
    indice += 1;
  });

  const ctaAbraco = document.getElementById("cta-abraco");
  if (ctaAbraco) {
    ctaAbraco.addEventListener("click", () => {
      soltarCoracoesDoElemento(ctaAbraco, 10, false);
    });
  }
}

/* --------------------------------------------------------------------------
   Renderizar e tornar interativos os bilhetes de carinho
   -------------------------------------------------------------------------- */
function iniciarBilhetes() {
  const grid = document.getElementById("notes-grid");
  const status = document.getElementById("saved-notes-status");
  if (!grid || !status) return;

  const guardados = new Set();

  BILHETES_CARINHO.forEach((bilhete, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "note-card reveal";
    card.dataset.tone = bilhete.tom;
    card.setAttribute("aria-pressed", "false");
    card.style.transitionDelay = `${Math.min(index * 70, 350)}ms`;

    const num = String(index + 1).padStart(2, "0");

    card.innerHTML = `
      <div>
        <div class="note-top">
          <span class="note-num">bilhete ${num}</span>
          ${HEART_SVG.replace("<svg ", '<svg class="note-heart" ')}
        </div>
        <h3 class="note-title">${bilhete.titulo}</h3>
        <p class="note-text">${bilhete.texto}</p>
      </div>
      <span class="note-footer">toca para guardar no coração</span>
    `;

    card.addEventListener("click", () => {
      const jaGuardado = guardados.has(index);
      const footer = card.querySelector(".note-footer");

      if (jaGuardado) {
        guardados.delete(index);
        card.classList.remove("is-saved");
        card.setAttribute("aria-pressed", "false");
        if (footer) footer.textContent = "toca para guardar no coração";
      } else {
        guardados.add(index);
        card.classList.add("is-saved");
        card.setAttribute("aria-pressed", "true");
        if (footer) footer.textContent = "guardado no coração ♥";
        soltarCoracoesDoElemento(card, 8, false);
      }

      if (guardados.size === 0) {
        status.textContent = "";
      } else if (guardados.size === 1) {
        status.textContent = "Guardaste 1 bilhete bem pertinho do coração ♡";
      } else if (guardados.size === BILHETES_CARINHO.length) {
        status.textContent = "Guardaste todos os bilhetes! Que o teu dia fique mais leve ♡";
      } else {
        status.textContent = `Já guardaste ${guardados.size} bilhetes no coração ♡`;
      }
    });

    grid.appendChild(card);
  });
}

/* --------------------------------------------------------------------------
   Botão "Abre quando precisares de um abraço" (baralho sem repetições seguidas)
   -------------------------------------------------------------------------- */
function iniciarBotaoAbraco() {
  const btn = document.getElementById("hug-btn");
  const box = document.getElementById("hug-message-box");
  const messageEl = document.getElementById("hug-message");
  const categoryEl = document.getElementById("hug-category");
  const counterEl = document.getElementById("hug-counter");
  const envelope = document.getElementById("hug-envelope");

  if (!btn || !box || !messageEl || !categoryEl || !counterEl) return;

  let baralho = [];
  let ultimaMensagem = "";
  let totalAbracos = 0;

  const embaralhar = () => {
    baralho = [...MENSAGENS_ABRACO];
    for (let i = baralho.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [baralho[i], baralho[j]] = [baralho[j], baralho[i]];
    }
    // Evitar repetir a mesma frase logo após recomeçar o baralho
    if (baralho.length > 1 && baralho[baralho.length - 1].texto === ultimaMensagem) {
      [baralho[baralho.length - 1], baralho[0]] = [
        baralho[0],
        baralho[baralho.length - 1],
      ];
    }
  };

  const proximaMensagem = () => {
    if (baralho.length === 0) embaralhar();
    const item = baralho.pop();
    ultimaMensagem = item.texto;
    return item;
  };

  btn.addEventListener("click", () => {
    const escolhida = proximaMensagem();
    totalAbracos += 1;

    soltarCoracoesDoElemento(btn, 24, true);

    if (envelope) {
      envelope.classList.remove("is-popping");
      void envelope.offsetWidth;
      envelope.classList.add("is-popping");
      window.setTimeout(() => envelope.classList.remove("is-popping"), 520);
    }

    box.classList.add("is-switching");
    window.setTimeout(() => {
      categoryEl.textContent = escolhida.categoria;
      messageEl.textContent = escolhida.texto;
      box.classList.remove("is-switching");
    }, 220);

    counterEl.textContent =
      totalAbracos === 1
        ? "já recebeste 1 abraço nesta visita ♡"
        : `já recebeste ${totalAbracos} abraços nesta visita ♡`;
  });
}

/* --------------------------------------------------------------------------
   Pausa para respirar ("Inspira... Segura... Expira...")
   -------------------------------------------------------------------------- */
function iniciarRespiracao() {
  const stage = document.getElementById("breathe-stage");
  const label = document.getElementById("breathe-label");
  const sub = document.getElementById("breathe-sub");
  const toggleBtn = document.getElementById("breathe-toggle");
  const countEl = document.getElementById("breathe-count");

  if (!stage || !label || !sub || !toggleBtn || !countEl) return;

  const fases = [
    { id: "inhale", texto: "Inspira...", sub: "devagar pelo nariz", duracao: 4000 },
    { id: "hold", texto: "Segura...", sub: "com suavidade", duracao: 2000 },
    { id: "exhale", texto: "Expira...", sub: "solta o peso", duracao: 4500 },
  ];

  let ativo = !prefersReducedMotion;
  let indiceFase = 0;
  let ciclosCompletos = 0;
  let timer = null;

  const atualizarBotao = () => {
    toggleBtn.setAttribute("aria-pressed", String(ativo));
    toggleBtn.textContent = ativo ? "Pausar respiração" : "Começar a pausa";
  };

  const executarFase = () => {
    if (!ativo) return;

    const fase = fases[indiceFase];
    stage.dataset.phase = fase.id;
    label.textContent = fase.texto;
    sub.textContent = fase.sub;

    timer = window.setTimeout(() => {
      indiceFase += 1;
      if (indiceFase >= fases.length) {
        indiceFase = 0;
        ciclosCompletos += 1;
        countEl.textContent =
          ciclosCompletos === 1
            ? "1 respiração tranquila feita ♡"
            : `${ciclosCompletos} respirações tranquilas feitas ♡`;
      }
      executarFase();
    }, fase.duracao);
  };

  toggleBtn.addEventListener("click", () => {
    ativo = !ativo;
    atualizarBotao();

    if (timer) {
      window.clearTimeout(timer);
      timer = null;
    }

    if (ativo) {
      indiceFase = 0;
      executarFase();
    } else {
      stage.dataset.phase = "paused";
      label.textContent = "Em pausa";
      sub.textContent = "volta quando quiseres";
    }
  });

  atualizarBotao();
  if (ativo) {
    // Pequeno atraso para a transição da primeira inspiração acontecer suavemente
    window.setTimeout(executarFase, 280);
  } else {
    stage.dataset.phase = "paused";
    label.textContent = "Respira";
    sub.textContent = "toca em começar";
  }
}

/* --------------------------------------------------------------------------
   Botão final da carta
   -------------------------------------------------------------------------- */
function iniciarBotaoFinal() {
  const btn = document.getElementById("final-hug-btn");
  const note = document.getElementById("final-hug-note");
  if (!btn || !note) return;

  btn.addEventListener("click", () => {
    soltarCoracoesDoElemento(btn, 28, true);
    note.textContent = CONFIG.mensagemFinal;
  });
}

/* --------------------------------------------------------------------------
   Animação suave fade-in ao fazer scroll
   -------------------------------------------------------------------------- */
function iniciarRevealAoScroll() {
  const elementos = document.querySelectorAll(".reveal");
  if (!elementos.length) return;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    elementos.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
  );

  elementos.forEach((el) => observer.observe(el));
}

/* Inicializar tudo quando a página estiver pronta */
document.addEventListener("DOMContentLoaded", () => {
  aplicarNomes();
  iniciarBilhetes();
  iniciarCoracoesDeFundo();
  iniciarCoracaoPrincipal();
  iniciarBotaoAbraco();
  iniciarRespiracao();
  iniciarBotaoFinal();
  iniciarRevealAoScroll();
});
