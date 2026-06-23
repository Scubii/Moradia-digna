import styles from "./home.module.css";
import { initScrollReveal, initCountUp } from "../../utils/animations.js";
import {
  ICON_HOME_LG, ICON_HOME_SM, ICON_ARROW_RIGHT, ICON_WRENCH,
  ICON_USERS, ICON_GRAD, ICON_DROPLET, ICON_MAP_PIN,
  ICON_CLIPBOARD, ICON_CLIPBOARD_SM, ICON_SHIELD, ICON_MAIL, ICON_INFO,
} from "../../utils/icons.js";

const s = styles;

export function mountHome(container, { goForm }) {
  const root = document.createElement("div");
  root.innerHTML = buildHTML();
  container.appendChild(root);
  root.querySelectorAll("[data-go-form]").forEach((el) => el.addEventListener("click", goForm));
  initScrollReveal();
  initCountUp();
}

function buildHTML() {
  return `
    ${header()}
    <main id="topo">
      ${hero()}
      ${disclaimer()}
      ${problem()}
      ${solution()}
      ${steps()}
      ${impact()}
      ${contact()}
    </main>
    ${footer()}
  `;
}

function header() {
  return `
  <header class="${s.header}">
    <nav class="${s.nav}" aria-label="Navegação principal">
      <a href="#topo" class="${s.logo}">
        <span class="${s.logoIcon}">${ICON_HOME_LG}</span>
        Moradia Digna
      </a>
      <div class="${s.navLinks}">
        <a href="#problema" class="${s.navLink}">O problema</a>
        <a href="#solucao" class="${s.navLink}">Solução</a>
        <a href="#etapas" class="${s.navLink}">Etapas</a>
        <a href="#impacto" class="${s.navLink}">Impacto</a>
        <button type="button" class="${s.navCta}" data-go-form>Fazer diagnóstico</button>
      </div>
    </nav>
  </header>`;
}

function hero() {
  return `
  <section class="${s.hero}">
    <div class="${s.heroInner}">
      <div>
        <div class="${s.heroBadge}" data-reveal>
          <span class="${s.heroBadgeDot}" aria-hidden="true"></span>
          Projeto escolar · 2026
        </div>
        <h1 class="${s.heroTitle}" data-reveal data-reveal-delay="80">
          Moradia digna não é privilégio.<br>
          <em class="${s.heroItalic}">É direito de todos.</em>
        </h1>
        <p class="${s.heroSubtitle}" data-reveal data-reveal-delay="160">
          O Moradia Digna nasce para reduzir o número de casas em condições precárias e insalubres — começando pelo bairro, casa por casa, com mutirões, parcerias e conhecimento que transforma.
        </p>
        <div class="${s.heroCtas}" data-reveal data-reveal-delay="240">
          <a href="#problema" class="${s.btnPrimary}">
            Entenda a causa ${ICON_ARROW_RIGHT}
          </a>
          <a href="#solucao" class="${s.btnSecondary}">Nossa proposta</a>
        </div>
      </div>
      <div class="${s.heroVisual}" data-reveal data-reveal-delay="200" data-reveal-scale>
        <div class="${s.heroImagePlaceholder}" role="img" aria-label="Espaço para foto de uma comunidade atendida pelo projeto">
          <span class="${s.heroImageCaption}">foto · comunidade atendida</span>
        </div>
        <div class="${s.heroStatCard}">
          <div class="${s.heroStatRow}">
            <span class="${s.heroStatNumber}" data-count="5.8" data-decimals="1">5,8</span>
            <span class="${s.heroStatUnit}">milhões</span>
          </div>
          <p class="${s.heroStatText}">
            de famílias brasileiras vivem sem moradia adequada.
            <span class="${s.exampleTagPeach}">[EXEMPLO]</span>
          </p>
        </div>
      </div>
    </div>
  </section>`;
}

function disclaimer() {
  return `
  <div class="${s.disclaimerOuter}">
    <div class="${s.disclaimerBox}" data-reveal>
      ${ICON_INFO}
      <span><strong>Aviso:</strong> todos os dados, estatísticas e depoimentos desta página são <strong>ilustrativos</strong>, criados para fins de um projeto escolar. <em>Não são fontes oficiais.</em></span>
    </div>
  </div>`;
}

function problem() {
  return `
  <section id="problema" class="${s.problem}">
    <div class="${s.sectionInner}">
      <div data-reveal>
        <span class="${s.kicker} ${s.kickerPeach}">01 — O problema</span>
        <h2 class="${s.sectionTitle} ${s.sectionTitleLight}">Viver numa casa precária adoece — e isso acontece ao lado da gente.</h2>
        <p class="${s.sectionText} ${s.sectionTextMuted}">Umidade, mofo, falta de ventilação e de saneamento não são apenas desconforto: são causa direta de doenças respiratórias, infecções e afastamento escolar. A moradia inadequada é um problema de saúde pública silencioso.</p>
      </div>
      <div class="${s.statsGrid}">
        <div class="${s.statCard}" data-reveal data-reveal-delay="0">
          <div class="${s.statRow}"><span class="${s.statNumber}" data-count="33">33</span><span class="${s.statUnit}">%</span></div>
          <p class="${s.statText}">da população urbana vive em assentamentos precários ou moradias inadequadas. <span class="${s.exampleTag}">[EXEMPLO]</span></p>
        </div>
        <div class="${s.statCard}" data-reveal data-reveal-delay="120">
          <div class="${s.statRow}"><span class="${s.statNumber}" data-count="5.8" data-decimals="1">5,8</span><span class="${s.statUnitSm}">mi</span></div>
          <p class="${s.statText}">de moradias compõem o déficit habitacional estimado no país. <span class="${s.exampleTag}">[EXEMPLO]</span></p>
        </div>
        <div class="${s.statCard}" data-reveal data-reveal-delay="240">
          <div class="${s.statRow}"><span class="${s.statNumber}" data-count="25">25</span><span class="${s.statUnit}">%</span></div>
          <p class="${s.statText}">das internações infantis por doenças respiratórias estão ligadas a umidade e mofo em casa. <span class="${s.exampleTag}">[EXEMPLO]</span></p>
        </div>
      </div>
      <figure class="${s.testimonial}" data-reveal>
        <blockquote class="${s.testimonialQuote}">"No inverno a parede do quarto fica encharcada. Minha filha vive com tosse e já perdeu aula várias vezes por causa disso."</blockquote>
        <figcaption class="${s.testimonialCaption}">— Depoimento ilustrativo de moradora atendida <span class="${s.exampleTag}">[EXEMPLO]</span></figcaption>
      </figure>
    </div>
  </section>`;
}

function solution() {
  const cards = [
    { icon: ICON_WRENCH, cls: s.cardIconTerracotta, title: "Mutirões de reforma", text: "Vizinhos e voluntários se unem para resolver o essencial: telhado, ventilação, combate à umidade e instalações seguras." },
    { icon: ICON_USERS, cls: s.cardIconGreen, title: "Parcerias locais", text: "Comércio do bairro doa materiais e universidades cedem orientação técnica de engenharia e arquitetura." },
    { icon: ICON_GRAD, cls: s.cardIconTerracotta, title: "Educação construtiva", text: "Oficinas ensinam construção segura, controle de umidade e manutenção — para que cada família mantenha a melhoria." },
    { icon: ICON_DROPLET, cls: s.cardIconGreen, title: "Foco em saúde", text: "Prioridade para o que afeta a saúde: saneamento básico, água limpa e ambientes secos e ventilados." },
  ];
  return `
  <section id="solucao" class="${s.solution}">
    <div class="${s.sectionInner}">
      <div class="${s.sectionHeader}" data-reveal>
        <span class="${s.kicker} ${s.kickerTerracotta}">02 — Nossa solução</span>
        <h2 class="${s.sectionTitle} ${s.sectionTitleDark}">Transformar moradias não exige milagre. Exige organização da comunidade.</h2>
        <p class="${s.sectionText} ${s.sectionTextSoft}">O Moradia Digna atua em quatro frentes simples e exequíveis, mobilizando vizinhos, escolas, comércio local e voluntários para reformar o essencial: o que torna a casa segura e saudável.</p>
      </div>
      <div class="${s.solutionGrid}">
        ${cards.map((c, i) => `
        <article class="${s.solutionCard}" data-reveal data-reveal-delay="${i * 120}">
          <span aria-hidden="true" class="${s.cardIcon} ${c.cls}">${c.icon}</span>
          <h3 class="${s.cardTitle}">${c.title}</h3>
          <p class="${s.cardText}">${c.text}</p>
        </article>`).join("")}
      </div>
    </div>
  </section>`;
}

function steps() {
  const items = [
    { n: "01", icon: ICON_MAP_PIN, title: "Mapeamento", text: "Identificamos com a comunidade as moradias em maior risco no bairro." },
    { n: "02", icon: ICON_CLIPBOARD, title: "Diagnóstico", text: "Visita técnica define as prioridades de cada casa e o material necessário." },
    { n: "03", icon: ICON_WRENCH, title: "Mutirão", text: "Voluntários e parceiros executam a reforma em fins de semana de trabalho conjunto." },
    { n: "04", icon: ICON_SHIELD, title: "Acompanhamento", text: "Orientação contínua de manutenção mantém a casa saudável ao longo do tempo." },
  ];
  return `
  <section id="etapas" class="${s.steps}">
    <div class="${s.sectionInner}">
      <div class="${s.sectionHeaderNarrow}" data-reveal>
        <span class="${s.kicker} ${s.kickerTerracotta}">03 — Como funciona</span>
        <h2 class="${s.sectionTitle} ${s.sectionTitleDark}">Quatro passos, do mapa à manutenção.</h2>
      </div>
      <ol class="${s.stepsList}">
        ${items.map((it, i) => `
        <li data-reveal data-reveal-delay="${i * 120}">
          <div class="${s.stepTop}">
            <span class="${s.stepNum}">${it.n}</span>
            <span class="${s.stepIcon}" aria-hidden="true">${it.icon}</span>
          </div>
          <h3 class="${s.stepTitle}">${it.title}</h3>
          <p class="${s.stepText}">${it.text}</p>
        </li>`).join("")}
      </ol>
    </div>
  </section>`;
}

function impact() {
  return `
  <section id="impacto" class="${s.impact}">
    <div class="${s.sectionInner}">
      <div class="${s.sectionHeader}" data-reveal>
        <span class="${s.kicker} ${s.kickerGreen}">04 — Impacto esperado</span>
        <h2 class="${s.sectionTitle} ${s.sectionTitleDark}">Metas do primeiro ano de projeto.</h2>
        <p class="${s.sectionText} ${s.sectionTextSoft}">Números projetados como objetivos — uma estimativa do que o Moradia Digna pretende alcançar mobilizando bairro, escola e parceiros.</p>
      </div>
      <div class="${s.impactGrid}">
        <div class="${s.impactCardGreen}" data-reveal data-reveal-delay="0">
          <span class="${s.impactNumber} ${s.impactNumberGreen}" data-count="120">120</span>
          <p class="${s.impactDesc} ${s.impactDescGreen}">casas reformadas<span class="${s.impactTag} ${s.impactTagGreen}">meta · estimativa</span></p>
        </div>
        <div class="${s.impactCard}" data-reveal data-reveal-delay="120">
          <span class="${s.impactNumber} ${s.impactNumberTerracotta}" data-count="480">480</span>
          <p class="${s.impactDesc} ${s.impactDescWhite}">pessoas beneficiadas<span class="${s.impactTag} ${s.impactTagMuted}">meta · estimativa</span></p>
        </div>
        <div class="${s.impactCard}" data-reveal data-reveal-delay="240">
          <span class="${s.impactNumber} ${s.impactNumberTerracotta}" data-count="8">8</span>
          <p class="${s.impactDesc} ${s.impactDescWhite}">bairros atendidos<span class="${s.impactTag} ${s.impactTagMuted}">meta · estimativa</span></p>
        </div>
        <div class="${s.impactCard}" data-reveal data-reveal-delay="360">
          <div class="${s.impactPercRow}">
            <span class="${s.impactNumber} ${s.impactNumberTerracotta}" data-count="30">30</span>
            <span class="${s.impactNumberTerracotta}" style="font-family:Newsreader,serif;font-size:26px;font-weight:600;line-height:1;">%</span>
          </div>
          <p class="${s.impactDesc} ${s.impactDescWhite}">menos problemas respiratórios nas famílias atendidas<span class="${s.impactTag} ${s.impactTagMuted}">redução estimada</span></p>
        </div>
      </div>
    </div>
  </section>`;
}

function contact() {
  return `
  <section id="contato" class="${s.contact}">
    <div class="${s.sectionInner}">
      <div class="${s.contactGrid}">
        <div data-reveal>
          <span class="${s.kicker} ${s.kickerPeach}">05 — Quer saber mais?</span>
          <h2 class="${s.sectionTitle} ${s.sectionTitleLight}">Uma casa de cada vez, um bairro inteiro transformado.</h2>
          <p class="${s.sectionText} ${s.sectionTextMuted}">Fale com a equipe do projeto, proponha uma parceria ou traga sua dúvida. Adoraríamos contar com você nessa causa.</p>
          <a href="mailto:contato@moradiadigna.exemplo" class="${s.contactEmail}">
            ${ICON_MAIL} contato@moradiadigna.exemplo
          </a>
        </div>
        <div class="${s.contactCard}" data-reveal data-reveal-delay="120">
          <span class="${s.contactCardIcon}" aria-hidden="true">${ICON_CLIPBOARD_SM}</span>
          <h3 class="${s.contactCardTitle}">Avalie sua moradia em 2 minutos</h3>
          <p class="${s.contactCardText}">Responda ao questionário e veja na hora o nível da sua moradia — <span class="${s.ccGreen}">verde</span>, <span class="${s.ccYellow}">amarelo</span> ou <span class="${s.ccRed}">vermelho</span> — com os pontos de atenção prioritários.</p>
          <button type="button" class="${s.diagBtn}" data-go-form>
            Iniciar diagnóstico ${ICON_ARROW_RIGHT}
          </button>
          <div class="${s.colorLegend}">
            <span class="${s.legendItem}"><span class="${s.legendDot}" style="background:#2F8A57"></span>Digna</span>
            <span class="${s.legendItem}"><span class="${s.legendDot}" style="background:#D69A2B"></span>Atenção</span>
            <span class="${s.legendItem}"><span class="${s.legendDot}" style="background:#C04A3D"></span>Precária</span>
          </div>
          <p class="${s.contactNote}">Diagnóstico ilustrativo — projeto escolar. [EXEMPLO]</p>
        </div>
      </div>
    </div>
  </section>`;
}

function footer() {
  return `
  <footer class="${s.footer}">
    <div class="${s.footerInner}">
      <div class="${s.footerTop}">
        <a href="#topo" class="${s.footerLogo}">
          <span class="${s.footerLogoIcon}">${ICON_HOME_SM}</span>
          Moradia Digna
        </a>
        <nav aria-label="Rodapé" class="${s.footerNav}">
          <a href="#problema" class="${s.footerNavLink}">O problema</a>
          <a href="#solucao" class="${s.footerNavLink}">Solução</a>
          <a href="#etapas" class="${s.footerNavLink}">Etapas</a>
          <a href="#impacto" class="${s.footerNavLink}">Impacto</a>
        </nav>
      </div>
      <hr class="${s.footerDivider}" />
      <p class="${s.footerDisclaimer}">
        <strong class="${s.footerBold}">Moradia Digna · Projeto escolar 2026.</strong>
        Todos os dados estatísticos, metas, depoimentos e contatos apresentados nesta página são
        <strong class="${s.footerBold}">ilustrativos e fictícios</strong>, criados exclusivamente para fins didáticos deste projeto escolar.
        Não constituem fontes oficiais nem devem ser citados como dados reais.
      </p>
    </div>
  </footer>`;
}