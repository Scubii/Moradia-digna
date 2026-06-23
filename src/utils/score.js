export function computeResult(formData) {
  const g = (k) => formData.get(k);
  let penalty = 0;
  const issues = [];
  const add = (pts, label = null) => { penalty += pts; if (label) issues.push(label); };

  if (g("agua") === "nao") add(14, "Sem água encanada");

  const esgoto = g("esgoto");
  if (esgoto === "ceu") add(16, "Esgoto a céu aberto");
  else if (esgoto === "fossa") add(6);

  if (g("lixo") === "nao") add(10, "Sem coleta de lixo regular");
  if (g("banheiros") === "nenhum") add(16, "Sem banheiro na residência");
  else if (g("banheiros") === "1") add(2);
  if (g("rua") === "nao_pav") add(3);
  if (g("mofo") === "sim") add(18, "Infiltrações, goteiras ou mofo");

  const paredes = g("paredes");
  if (paredes === "reaproveitado") add(16, "Paredes de material reaproveitado");
  else if (paredes === "outro") add(10, "Paredes de material precário");
  else if (paredes === "madeira") add(8);

  if (g("propriedade") === "ocupacao") add(8, "Ocupação irregular do imóvel");

  const intr = g("interrupcoes");
  if (intr === "muito") add(8, "Serviços básicos muito instáveis");
  else if (intr === "freq") add(5);
  else if (intr === "raro") add(2);

  if (g("transporte") === "nao") add(3);
  if (g("escola") === "nao") add(3);
  if (g("saude") === "nao") add(4, "Unidade de saúde distante");

  const renda = g("renda");
  if (renda === "ate1") add(10, "Renda de até 1 salário mínimo");
  else if (renda === "1a2") add(5);
  else if (renda === "2a5") add(1);

  const fome = g("faltou_comida");
  if (fome === "freq") add(12, "Insegurança alimentar frequente");
  else if (fome === "asvezes") add(6, "Já faltou comida por falta de dinheiro");

  if (g("reduziu_refeicoes") === "sim") add(6);
  if (g("criancas_fora") === "sim") add(6, "Crianças/adolescentes fora da escola");

  const med = g("atendimento");
  if (med === "nunca") add(6, "Sem acesso a atendimento médico");
  else if (med === "raro") add(4);
  else if (med === "asvezes") add(2);

  if (g("deixou") === "sim") add(5);

  const seg = g("seguranca");
  if (seg === "nunca") add(6, "Sensação de insegurança na região");
  else if (seg === "raro") add(4);
  else if (seg === "maioria") add(1);

  if (g("geladeira") === "nao") add(4, "Sem geladeira");
  if (g("internet") === "nao") add(2);
  if (g("computador") === "nao") add(1);

  const pessoas = parseInt(g("pessoas") || "0", 10);
  const quartos = parseInt(g("quartos") || "0", 10);
  if (quartos === 0 && pessoas > 0) add(6, "Sem cômodo específico para dormir");
  else if (quartos > 0 && pessoas / quartos > 3) add(8, "Superlotação (mais de 3 por dormítorio)");
  else if (quartos > 0 && pessoas / quartos > 2) add(4);

  const score = Math.max(0, Math.min(100, 100 - penalty));
  let zone, label, color, soft, message;

  if (score >= 70) {
    zone = "verde"; label = "Moradia digna"; color = "#2F6B47"; soft = "#E6F0E9";
    message = "As condições atendem ao essencial de segurança e salubridade. Mantenha a manutenção preventiva: controle de umidade e cuidado com as instalações.";
  } else if (score >= 40) {
    zone = "amarelo"; label = "Atenção"; color = "#9C6B0E"; soft = "#FBF0D6";
    message = "Há sinais de precariedade que merecem cuidado. Melhorias pontuais podem evitar riscos à saúde e à segurança da família.";
  } else {
    zone = "vermelho"; label = "Moradia precária"; color = "#A8362B"; soft = "#F7E3DF";
    message = "As condições indicam precariedade e risco à saúde. Esta moradia seria prioridade para mutirão e apoio do projeto Moradia Digna.";
  }

  return { score, zone, label, color, soft, message, issues: issues.slice(0, 6) };
}