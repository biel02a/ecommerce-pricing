# Precificação para E-commerce

Reconstrução de portfólio baseada no estudo anterior de custos de vendas. Implementação nova em JavaScript, com assistência de IA. Não é o código original.

Calcula o preço mínimo necessário para uma margem líquida desejada, considerando custo de aquisição, frete, tarifa fixa, publicidade e taxa percentual sobre a venda. As taxas são entradas manuais e não representam uma tabela oficial de marketplace.

## Modelo

Preço mínimo = (custo + frete + tarifa fixa + publicidade) / (1 - taxa - margem). O resultado é arredondado para cima ao centavo. A margem é sobre o preço de venda, não sobre o custo. Impostos, devoluções e demais despesas devem ser incluídos nos custos ou taxas quando aplicáveis.

## Execução

Requer Node.js 18 ou superior, sem dependências externas.

```bash
node src/cli.js 145 20 0 0 16 25
node --test
```

Os seis números seguem esta ordem:

| Posição | Valor | No exemplo |
| ---: | --- | ---: |
| 1 | Custo de aquisição, em reais | 145 |
| 2 | Frete, em reais | 20 |
| 3 | Tarifa fixa, em reais | 0 |
| 4 | Publicidade, em reais | 0 |
| 5 | Taxa sobre a venda, em % | 16 |
| 6 | Margem desejada, em % | 25 |

Use ponto nos valores decimais, como `19.90`. Resultado do exemplo, com valores fictícios:

```text
Preço mínimo: R$ 279.67
Lucro estimado: R$ 69.92
Margem estimada: 25.00%
```

A taxa e a margem somadas precisam ficar abaixo de 100%.

## Estrutura

- `src/pricing.js`: funções de cálculo e validação.
- `src/cli.js`: interface de terminal.
- `tests/pricing.test.js`: testes automatizados.

## Validação

Cinco testes passaram com Node.js. O exemplo do terminal também foi executado e retornou R$ 279,67.
