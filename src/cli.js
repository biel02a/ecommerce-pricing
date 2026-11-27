const {calcularPreco,calcularResultado}=require('./pricing');
try {
 const [custo,frete,fixa,publicidade,taxa,margem]=process.argv.slice(2).map(Number);
 if(process.argv.length!==8)throw Error('Uso: node src/cli.js custo frete fixa publicidade taxaPercentual margemPercentual');
 const dados={custo,frete,fixa,publicidade,taxa:taxa/100,margem:margem/100};
 const preco=calcularPreco(dados);
 console.log('Preço mínimo: R$ '+preco.toFixed(2));
 if(preco>0){const r=calcularResultado(preco,dados);console.log('Lucro estimado: R$ '+r.lucro.toFixed(2));console.log('Margem estimada: '+(r.margem*100).toFixed(2)+'%');}
} catch(e){console.error(e.message);process.exitCode=1;}
