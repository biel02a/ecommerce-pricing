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

O exemplo usa valores fictícios de taxa e frete. Preço mínimo estimado: R$ 279,67.

## Estrutura

- `src/pricing.js`: funções de cálculo e validação.
- `src/cli.js`: interface de terminal.
- `tests/pricing.test.js`: testes automatizados.

## Validação

Cinco cenários de cálculo e validação foram verificados no ambiente JavaScript de preparação. A execução da suíte Node.js no computador do usuário ainda não foi confirmada.
