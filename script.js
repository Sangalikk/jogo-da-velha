const a1 = document.getElementById('um')
const a2 = document.getElementById('dois')
const a3 = document.getElementById('tres')
const b1 = document.getElementById('quatro')
const b2 = document.getElementById('cinco')
const b3 = document.getElementById('seis')
const c1 = document.getElementById('sete')
const c2 = document.getElementById('oito')
const c3 = document.getElementById('nove')
const div = document.getElementById('div')

let tabuleiro = [
    [a1, a2, a3],
    [b1, b2, b3],
    [c1, c2, c3]
];

let jogadorAtual = 'X'
let jogo = true

function movimento(linha, coluna) {
    let botao = tabuleiro[linha][coluna]
    if (botao.innerText === '' && jogo) {
        botao.innerText = jogadorAtual
        if (condicao()) {
            div.innerText = `Jogador ${jogadorAtual} venceu!`
            jogo = false
        } else if (empate()) {
            div.innerText = 'Velha!!!'
            jogo = false
        } else {
            if (jogadorAtual === 'X') {
                jogadorAtual = 'O';
            } else {
                jogadorAtual = 'X';
            }
        }
    }
}
function condicao() {
    for (let i = 0; i < 3; i++) {
        if (tabuleiro[i][0].innerText === jogadorAtual &&
            tabuleiro[i][1].innerText === jogadorAtual &&
            tabuleiro[i][2].innerText === jogadorAtual) {
            return true
        }
        if (tabuleiro[0][i].innerText === jogadorAtual &&
            tabuleiro[1][i].innerText === jogadorAtual &&
            tabuleiro[2][i].innerText === jogadorAtual) {
            return true
        }
    }
    if (tabuleiro[0][0].innerText === jogadorAtual &&
        tabuleiro[1][1].innerText === jogadorAtual &&
        tabuleiro[2][2].innerText === jogadorAtual) {
        return true
    }
    if (tabuleiro[0][2].innerText === jogadorAtual &&
        tabuleiro[1][1].innerText === jogadorAtual &&
        tabuleiro[2][0].innerText === jogadorAtual) {
        return true
    }
    return false
}
function empate() {
    for (let i = 0; i < 3; i++) {
        for (let x = 0; x < 3; x++) {
            if (tabuleiro[i][x].innerText === '') {
                return false
            }
        }
    }
    return true
}
for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
        tabuleiro[i][j].addEventListener('click', function() {
            movimento(i, j)
        })
    }
}