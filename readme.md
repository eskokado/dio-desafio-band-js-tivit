# Validador de Bandeiras de Cartão de Crédito

- Objetivo: receber números de cartão, identificar a bandeira e validar o número pelo algoritmo de Luhn.
- Stack: Node.js (sem dependências externas).

## Como rodar

- Requisitos: Node.js 16+ instalado.
- Modo interativo:
  - `node src/index.js`
  - Digite o número do cartão. Envie vazio para encerrar.
- Execução direta com argumento:
  - `node src/index.js 4111111111111111`
  - Útil para testes e automação.

## Regras de identificação de bandeira

- Visa: começa com `4`.
- MasterCard: começa com `51–55` ou `2221–2720`.
- Elo: reconhece prefixos `4011`, `4312`, `4389`.
- American Express: começa com `34` ou `37`.
- Discover: começa com `6011`, `65` ou intervalo `644–649`.
- Hipercard: geralmente começa com `6062`.

## Validação do cartão

- Aplica o algoritmo de Luhn sobre os dígitos informados.
- O resultado é apresentado como `Válido: Sim/Não`.

## Exemplos

- `node src/index.js 4111111111111111` → Visa, válido.
- `node src/index.js 5555555555554444` → MasterCard, válido.
- `node src/index.js 378282246310005` → American Express, válido.
- `node src/index.js 6011111111111117` → Discover, válido.

## Observações

- Somente dígitos são considerados; caracteres não numéricos são ignorados.
- Caso o número informado seja vazio ou somente espaços, o programa encerra.