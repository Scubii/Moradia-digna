import styles from "./form.module.css";
import { computeResult } from "../../utils/score.js";
import { ICON_HOME_SM, ICON_ARROW_LEFT, ICON_ARROW_RIGHT, ICON_INFO } from "../../utils/icons.js";

const s = styles;

export function mountForm(container, { goHome, goResult }) {
  const root = document.createElement("div");
  root.innerHTML = buildHTML();
  container.appendChild(root);
  root.querySelector("[data-go-home]").addEventListener("click", goHome);
  root.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
    goResult(computeResult(new FormData(e.target)));
  });
}

function buildHTML() {
  return `
  <div class="${s.wrapper}">
    <div class="${s.topBar}">
      <div class="${s.topBarInner}">
        <button type="button" class="${s.backBtn}" data-go-home>
          ${ICON_ARROW_LEFT} Voltar ao início
        </button>
        <span class="${s.seal}">
          <span class="${s.sealIcon}" aria-hidden="true">${ICON_HOME_SM}</span>
          Diagnóstico da moradia
        </span>
      </div>
    </div>
    <form class="${s.formBody}" novalidate>
      <div class="${s.formKicker}">Questionário</div>
      <h1 class="${s.formTitle}">Conte como é a sua moradia</h1>
      <p class="${s.formSubtitle}">Ao final, mostramos o nível da sua moradia — verde, amarelo ou vermelho — e os pontos de atenção. Responda o que souber; campos podem ficar em branco.</p>
      <div class="${s.formDisclaimer}">
        ${ICON_INFO}
        <span>Diagnóstico ilustrativo, para fins do projeto escolar — não substitui avaliação técnica oficial. <strong>[EXEMPLO]</strong></span>
      </div>
      <div class="${s.sectionsStack}">
        ${sec01()}
        ${sec02()}
        ${sec03()}
        ${sec04()}
        ${sec05()}
        ${sec06()}
        ${sec07()}
        ${sec08()}
        ${sec09()}
        ${sec10()}
      </div>
      <button type="submit" class="${s.submitBtn}">
        Ver o nível da minha moradia ${ICON_ARROW_RIGHT}
      </button>
    </form>
  </div>`;
}

function section(num, title, content) {
  return `
  <section class="${s.formSection}">
    <div class="${s.sectionMeta}">
      <span class="${s.sectionKicker}">${num}</span>
      <h2 class="${s.sectionTitle}">${title}</h2>
    </div>
    ${content}
  </section>`;
}

function pillGroup(name, opts) {
  return `<div class="${s.pillGroup}">${opts.map(([val, label]) => `
    <label class="${s.pill}">
      <input class="${s.pillInput}" type="radio" name="${name}" value="${val}" />
      ${label}
    </label>`).join("")}</div>`;
}

function fieldset(legend, name, opts) {
  return `
  <fieldset class="${s.fieldset}">
    <legend class="${s.legend}">${legend}</legend>
    ${pillGroup(name, opts)}
  </fieldset>`;
}

function numInput(label, name) {
  return `<label class="${s.numberLabel}"><span class="${s.numberLabelText}">${label}</span><input class="${s.numberInput}" type="number" min="0" name="${name}" placeholder="0" /></label>`;
}

function bensRow(label, name) {
  return `
  <div class="${s.bensRow}">
    <span class="${s.bensLabel}">${label}</span>
    <div class="${s.bensPills}">
      <label class="${s.bensPill}"><input class="${s.bensPillInput}" type="radio" name="${name}" value="sim" /> Sim</label>
      <label class="${s.bensPill}"><input class="${s.bensPillInput}" type="radio" name="${name}" value="nao" /> Não</label>
    </div>
  </div>`;
}

function sec01() {
  return section("01", "A residência", `
    ${fieldset("Sua residência é:", "tipo", [["casa","Casa"],["apto","Apartamento"],["outro","Outro"]])}
    ${fieldset("A residência é:", "propriedade", [["propria","Própria"],["alugada","Alugada"],["cedida","Cedida"],["ocupacao","Ocupação irregular"]])}
    <div class="${s.numberGroup}">
      ${numInput("Cômodos no total", "comodos")}
      ${numInput("Quartos para dormir", "quartos")}
      ${numInput("Pessoas na casa", "pessoas")}
    </div>
    ${fieldset("Quantos banheiros existem?", "banheiros", [["nenhum","Nenhum"],["1","1"],["2","2"],["3mais","3 ou mais"]])}`);
}

function sec02() {
  return section("02", "Infraestrutura e saneamento", `
    ${fieldset("Possui acesso à água encanada?", "agua", [["sim","Sim"],["nao","Não"]])}
    ${fieldset("O esgoto é:", "esgoto", [["rede","Rede pública"],["fossa","Fossa séptica"],["ceu","Céu aberto"]])}
    ${fieldset("A coleta de lixo ocorre regularmente?", "lixo", [["sim","Sim"],["nao","Não"]])}
    ${fieldset("A rua em frente é:", "rua", [["pav","Pavimentada"],["nao_pav","Não pavimentada"]])}`);
}

function sec03() {
  return section("03", "Localização", `
    ${fieldset("A residência está em:", "zona", [["urbana","Área urbana"],["rural","Área rural"]])}
    ${fieldset("Existe escola a menos de 2 km?", "escola", [["sim","Sim"],["nao","Não"]])}
    ${fieldset("Existe unidade de saúde a menos de 5 km?", "saude", [["sim","Sim"],["nao","Não"]])}
    ${fieldset("Há transporte público próximo?", "transporte", [["sim","Sim"],["nao","Não"]])}`);
}

function sec04() {
  return section("04", "Trabalho e renda", `
    <div class="${s.numberGroup}">
      ${numInput("Pessoas que trabalham", "trabalham")}
      ${numInput("Com carteira assinada", "carteira")}
    </div>
    ${fieldset("A família recebe algum benefício social?", "beneficio", [["bolsa","Bolsa Família"],["bpc","BPC"],["outro","Outro"],["nenhum","Nenhum"]])}
    ${fieldset("Renda mensal total da família:", "renda", [["ate1","Até 1 salário mínimo"],["1a2","1 a 2 salários"],["2a5","2 a 5 salários"],["mais5","Mais de 5 salários"]])}`);
}

function sec05() {
  return section("05", "Bens e acesso", `
    <p class="${s.legend}" style="margin:0">A família possui:</p>
    <div class="${s.bensList}">
      ${bensRow("Geladeira","geladeira")}
      ${bensRow("Máquina de lavar","lavar")}
      ${bensRow("Internet","internet")}
      ${bensRow("Computador","computador")}
      ${bensRow("Automóvel","automovel")}
    </div>
    ${fieldset("Algum morador deixou de estudar ou trabalhar por falta de recursos nos últimos 12 meses?", "deixou", [["sim","Sim"],["nao","Não"]])}`);
}

function sec06() {
  return section("06", "Segurança alimentar", `
    ${fieldset("Nos últimos 3 meses, faltou comida por falta de dinheiro?", "faltou_comida", [["nunca","Nunca"],["asvezes","Às vezes"],["freq","Frequentemente"]])}
    ${fieldset("Algum morador precisou reduzir refeições por falta de recursos?", "reduziu_refeicoes", [["sim","Sim"],["nao","Não"]])}`);
}

function sec07() {
  return section("07", "Educação", `
    ${fieldset("Maior escolaridade do responsável pela família:", "escolaridade", [["nao_estudou","Não estudou"],["fund_inc","Fundamental incompleto"],["fund_comp","Fundamental completo"],["medio","Médio completo"],["superior","Superior completo"]])}
    ${fieldset("Há crianças ou adolescentes em idade escolar fora da escola?", "criancas_fora", [["sim","Sim"],["nao","Não"]])}`);
}

function sec08() {
  return section("08", "Saúde", `
    ${fieldset("Algum morador possui deficiência ou necessidade especial?", "deficiencia", [["sim","Sim"],["nao","Não"]])}
    ${fieldset("Quando alguém adoece, a família consegue atendimento médico com facilidade?", "atendimento", [["sempre","Sempre"],["asvezes","Às vezes"],["raro","Raramente"],["nunca","Nunca"]])}`);
}

function sec09() {
  return section("09", "Condições da moradia", `
    ${fieldset("Material predominante das paredes:", "paredes", [["alvenaria","Alvenaria"],["madeira","Madeira"],["reaproveitado","Material reaproveitado"],["outro","Outro"]])}
    ${fieldset("A residência apresenta infiltrações, goteiras ou mofo?", "mofo", [["sim","Sim"],["nao","Não"]])}`);
}

function sec10() {
  return section("10", "Segurança e comunidade", `
    ${fieldset("Os moradores se sentem seguros na região?", "seguranca", [["sempre","Sempre"],["maioria","Na maioria das vezes"],["raro","Raramente"],["nunca","Nunca"]])}
    ${fieldset("Frequência de interrupções de serviços básicos (água, energia, internet):", "interrupcoes", [["nunca","Nunca"],["raro","Raramente"],["freq","Frequentemente"],["muito","Muito frequentemente"]])}`);
}