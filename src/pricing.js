// Reconstrução de portfólio; taxas informadas pelo usuário, não tabelas oficiais.
function calcularPreco({custo,frete=0,fixa=0,publicidade=0,taxa=0,margem=0}) {
  const valores=[custo,frete,fixa,publicidade,taxa,margem];
  if(valores.some(v=>typeof v!=="number"||!Number.isFinite(v)||v<0))throw new RangeError("Informe valores numéricos não negativos.");
  if(taxa+margem>=1)throw new RangeError("Taxa e margem somadas devem ser menores que 100%.");
  const total=custo+frete+fixa+publicidade;
  const centavos=Math.ceil(total/(1-taxa-margem)*100-1e-8);
  if(!Number.isSafeInteger(centavos))throw new RangeError("Valor fora do limite.");
  return centavos/100;
}

function calcularResultado(preco,{custo,frete=0,fixa=0,publicidade=0,taxa=0}) {
  if(!Number.isFinite(preco)||preco<=0)throw new RangeError("Preço deve ser positivo.");
  calcularPreco({custo,frete,fixa,publicidade,taxa,margem:0});
  const lucro=preco*(1-taxa)-custo-frete-fixa-publicidade;
  return {lucro,margem:lucro/preco};
}

module.exports = { calcularPreco, calcularResultado };
