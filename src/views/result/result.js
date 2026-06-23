import styles from "./result.module.css";
import { animateGauge } from "../../utils/animations.js";
import { ICON_HOME_SM, ICON_ARROW_LEFT, ICON_ALERT } from "../../utils/icons.js";

const s = styles;

export function mountResult(container, result, { goHome, goForm }) {
  const root = document.createElement("div");
  root.innerHTML = buildHTML(result);
  container.appendChild(root);
  root.querySelector("[data-go-home]").addEventListener("click", goHome);
  root.querySelector("[data-go-form]").addEventListener("click", goForm);
  requestAnimationFrame(() => animateGauge(result.score));
}

function buildHTML(r) {
  const issuesHTML = r.issues.length
    ? `<section class="${s.issuesSection}">
        <h3 class="${s.issuesTitle}">Pontos de atenção prioritários</h3>
        <ul class="${s.issuesList}">
          ${r.issues.map((issue) => `
          <li class="${s.issueItem}">
            <span class="${s.issueIcon}" aria-hidden="true">${ICON_ALERT}</span>
            ${issue}
          </li>`).join("")}
        </ul>
       </section>`
    : "";

  return `
  <div class="${s.wrapper}">
    <div class="${s.topBar}">
      <div class="${s.topBarInner}">
        <button type="button" class="${s.backBtn}" data-go-home>
          ${ICON_ARROW_LEFT} Voltar ao início
        </button>
        <span class="${s.seal}">
          <span class="${s.sealIcon}" aria-hidden="true">${ICON_HOME_SM}</span>
          Resultado
        </span>
      </div>
    </div>
    <div class="${s.body}">
      <div class="${s.kicker}">Resultado do diagnóstico</div>
      <h1 class="${s.pageTitle}">O nível da sua moradia</h1>

      <div class="${s.levelPanel}" style="background:${r.soft};border:1px solid ${r.color};">
        <div class="${s.levelBadge}" style="color:${r.color};">
          <span class="${s.levelBadgeDot}" style="background:${r.color};"></span>
          Nível ${r.zone}
        </div>
        <div class="${s.levelContent}">
          <h2 class="${s.levelLabel}" style="color:${r.color};">${r.label}</h2>
          <div class="${s.levelScoreBox}" style="color:${r.color};">
            <span class="${s.levelScoreNum}" data-result-score>0</span><span class="${s.levelScoreTotal}">/100</span>
          </div>
        </div>
        <p class="${s.levelMessage}">${r.message}</p>
      </div>

      <div class="${s.gauge}">
        <div class="${s.gaugeBar}">
          <div class="${s.gaugeMarker}" data-gauge-marker></div>
        </div>
        <div class="${s.gaugeLabels}">
          <span>Precária</span><span>Atenção</span><span>Digna</span>
        </div>
      </div>

      ${issuesHTML}

      <div class="${s.infoBox}">
        <p class="${s.infoBoxText}">
          Moradias nos níveis <span class="${s.infoYellow}">atenção</span> e <span class="${s.infoRed}">vermelho</span> são prioridade para os mutirões do projeto <strong>Moradia Digna</strong>. Toda casa pode melhorar — começa com o diagnóstico.
        </p>
      </div>

      <div class="${s.actions}">
        <button type="button" class="${s.btnOutline}" data-go-form>Refazer diagnóstico</button>
        <button type="button" class="${s.btnDark}" data-go-home>Voltar ao início</button>
      </div>

      <p class="${s.footerNote}">
        Resultado ilustrativo gerado para fins do projeto escolar Moradia Digna.
        A pontuação é uma estimativa didática e não substitui avaliação técnica oficial.
        <strong>[EXEMPLO]</strong>
      </p>
    </div>
  </div>`;
}