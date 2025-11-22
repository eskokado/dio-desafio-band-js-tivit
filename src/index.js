const readline = require('readline')

function normalize(input) {
  return String(input || '').replace(/\D+/g, '')
}

function detectBrand(num) {
  const n = normalize(num)
  const first1 = n.slice(0, 1)
  const first2 = n.slice(0, 2)
  const first3 = n.slice(0, 3)
  const first4 = n.slice(0, 4)
  const i2 = first2 ? parseInt(first2, 10) : NaN
  const i3 = first3 ? parseInt(first3, 10) : NaN
  const i4 = first4 ? parseInt(first4, 10) : NaN

  const eloPrefixes = ['4011', '4312', '4389']
  if (eloPrefixes.some(p => n.startsWith(p))) return 'Elo'
  if (first1 === '4') return 'Visa'
  if ((i2 >= 51 && i2 <= 55) || (i4 >= 2221 && i4 <= 2720)) return 'MasterCard'
  if (first2 === '34' || first2 === '37') return 'American Express'
  if (n.startsWith('6011') || first2 === '65' || (i3 >= 644 && i3 <= 649)) return 'Discover'
  if (n.startsWith('6062')) return 'Hipercard'
  return 'Desconhecida'
}

function isValidCard(num) {
  const n = normalize(num)
  if (!n) return false
  let sum = 0
  let alt = false
  for (let i = n.length - 1; i >= 0; i--) {
    let d = n.charCodeAt(i) - 48
    if (alt) {
      d *= 2
      if (d > 9) d -= 9
    }
    sum += d
    alt = !alt
  }
  return sum % 10 === 0
}

function processCard(input) {
  const raw = String(input || '')
  const n = normalize(raw)
  if (!n) {
    console.log('Entrada vazia. Encerrando.')
    return false
  }
  const brand = detectBrand(n)
  const valid = isValidCard(n)
  console.log(`Número: ${n}`)
  console.log(`Bandeira: ${brand}`)
  console.log(`Válido: ${valid ? 'Sim' : 'Não'}`)
  return true
}

function interactive() {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
  function ask() {
    rl.question('Informe o número do cartão (vazio para sair): ', answer => {
      const cont = processCard(answer)
      if (!cont) {
        rl.close()
      } else {
        ask()
      }
    })
  }
  ask()
}

function main() {
  const arg = process.argv[2]
  if (typeof arg !== 'undefined') {
    processCard(arg)
    return
  }
  interactive()
}

main()