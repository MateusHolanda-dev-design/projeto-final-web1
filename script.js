const VALOR_INGRESSO = 20;
const assentosSelecionados = [];

const assentos = document.querySelectorAll('.assento');
const listaAssentos = document.getElementById('assentos-selecionados');
const quantidade = document.getElementById('quantidade');
const valorTotal = document.getElementById('valor-total');
const botaoLimpar = document.getElementById('limpar-selecao');
const botaoConfirmar = document.getElementById('confirmar-reserva');
const mensagem = document.getElementById('mensagem-retorno');

function formatarValor(valor) {
    return valor.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

function mudarEstado(assento, estado) {
    assento.classList.remove('disponivel', 'selecionado', 'ocupado');
    assento.classList.add(estado);

    assento.disabled = estado === 'ocupado';

    assento.setAttribute(
        'aria-pressed',
        estado === 'selecionado' ? 'true' : 'false'
    );

    const descricao = estado === 'disponivel' ? 'disponível' : estado;

    assento.setAttribute(
        'aria-label',
        'Assento ' + assento.dataset.assento + ', ' + descricao
    );
}

function atualizarResumo() {
    assentosSelecionados.sort();

    const total = assentosSelecionados.length;

    if (total > 0) {
        listaAssentos.textContent = assentosSelecionados.join(', ');
    } else {
        listaAssentos.textContent = 'Nenhum';
    }

    quantidade.textContent = total;
    valorTotal.textContent = formatarValor(total * VALOR_INGRESSO);

    botaoLimpar.disabled = total === 0;
    botaoConfirmar.disabled = total === 0;
}

function alternarAssento(assento) {
    if (assento.disabled || assento.classList.contains('ocupado')) {
        return;
    }

    const codigo = assento.dataset.assento;

    if (assento.classList.contains('selecionado')) {
        mudarEstado(assento, 'disponivel');

        const indice = assentosSelecionados.indexOf(codigo);

        if (indice !== -1) {
            assentosSelecionados.splice(indice, 1);
        }
    } else {
        mudarEstado(assento, 'selecionado');
        assentosSelecionados.push(codigo);
    }

    mensagem.textContent = '';
    atualizarResumo();
}

function limparSelecao() {
    assentos.forEach(function (assento) {
        if (assento.classList.contains('selecionado')) {
            mudarEstado(assento, 'disponivel');
        }
    });

    assentosSelecionados.length = 0;
    mensagem.textContent = '';

    atualizarResumo();
}

function confirmarReserva() {
    if (assentosSelecionados.length === 0) {
        return;
    }

    const lugares = assentosSelecionados.join(', ');
    const total = formatarValor(
        assentosSelecionados.length * VALOR_INGRESSO
    );

    assentos.forEach(function (assento) {
        if (assento.classList.contains('selecionado')) {
            mudarEstado(assento, 'ocupado');
        }
    });

    assentosSelecionados.length = 0;

    atualizarResumo();

    mensagem.textContent =
        'Reserva confirmada! Assentos: ' + lugares +
        '. Total: ' + total + '.';
}

function inicializarSistema() {
    assentos.forEach(function (assento) {
        assento.addEventListener('click', function () {
            alternarAssento(assento);
        });
    });

    botaoLimpar.addEventListener('click', limparSelecao);
    botaoConfirmar.addEventListener('click', confirmarReserva);

    atualizarResumo();
}

document.addEventListener('DOMContentLoaded', inicializarSistema);
