// TAXAS
const TAXAS = {
    imobiliario: {
        JUROS_ANUAL_FINANCIAMENTO: 0.123,
        JUROS_MENSAL_FINANCIAMENTO: 0.01025,
        ADM_TOTAL_CONSORCIO: 0.242
    },
    automovel: {
        JUROS_ANUAL_FINANCIAMENTO: 0.28,
        JUROS_MENSAL_FINANCIAMENTO: 0.0202,
        ADM_TOTAL_CONSORCIO: 0.24
    }
};

let tipoSimulacaoAtivo = 'imobiliario';

// SELEÇÃO
const valorDesejadoInput = document.getElementById('valorDesejado');
const tempoFinanciamentoInput = document.getElementById('tempoFinanciamento');
const calcularButton = document.querySelector('.calculate-button');
const typeButtons = document.querySelectorAll('.type-button');

const jurosDisplay = document.getElementById('juros-display');
const taxaDisplay = document.getElementById('taxa-display');
const entradaDisplay = document.getElementById('entrada-display');
const totalFinanciadoDisplay = document.getElementById('total-financiado-display');
const economiaValueDisplay = document.getElementById('economia-value-display');
const economiaPercentageDisplay = document.getElementById('economia-percentage-display');

// FORMATAÇÃO
const formatCurrency = value =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0 })
        .format(value);

const formatPercentage = value =>
    `${value.toFixed(2).replace('.', ',')}%`;

// CÁLCULOS
function calcularJurosPrice(V, i_mensal, n_meses) {
    const fatorSuperior = i_mensal * Math.pow(1 + i_mensal, n_meses);
    const fatorInferior = Math.pow(1 + i_mensal, n_meses) - 1;

    if (fatorInferior === 0) return 0;

    const P = V * (fatorSuperior / fatorInferior);
    return P * n_meses - V;
}

function calcularTaxaAdministracao(V, TA_total) {
    return V * TA_total;
}

// SIMULAÇÃO
function simularConsorcio() {
    const taxasAtivas = TAXAS[tipoSimulacaoAtivo];

    let valorBem = valorDesejadoInput.value.replace(/[^0-9,.]/g, '');
    valorBem = parseFloat(valorBem.replace('.', '').replace(',', ''));

    const tempoMeses = parseInt(tempoFinanciamentoInput.value);

    if (isNaN(valorBem) || isNaN(tempoMeses) || valorBem <= 0 || tempoMeses <= 0) {
        return;
    }

    const PERCENTUAL_ENTRADA = 0.30;
    const valorEntrada = valorBem * PERCENTUAL_ENTRADA;
    const valorPrincipalFinanciado = valorBem * 0.7;

    const jurosPagosFinanciamento = calcularJurosPrice(
        valorPrincipalFinanciado,
        taxasAtivas.JUROS_MENSAL_FINANCIAMENTO,
        tempoMeses
    );

    const valorTotalPagoFinanciamento =
        valorEntrada + valorPrincipalFinanciado + jurosPagosFinanciamento;

    const taxaAdministracaoConsorcio = calcularTaxaAdministracao(
        valorBem,
        taxasAtivas.ADM_TOTAL_CONSORCIO
    );

    const suaEconomia = jurosPagosFinanciamento - taxaAdministracaoConsorcio;
    const economiaPercentual = (suaEconomia / valorBem) * 100;

    jurosDisplay.textContent = formatCurrency(jurosPagosFinanciamento);
    taxaDisplay.textContent = formatCurrency(taxaAdministracaoConsorcio);
    entradaDisplay.textContent = formatCurrency(valorEntrada);
    totalFinanciadoDisplay.textContent = formatCurrency(valorTotalPagoFinanciamento);
    economiaValueDisplay.textContent = formatCurrency(suaEconomia);
    economiaPercentageDisplay.textContent = formatPercentage(economiaPercentual);
}

// BOTÕES
typeButtons.forEach(button => {
    button.addEventListener('click', () => {
        typeButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        tipoSimulacaoAtivo = button.getAttribute('data-type');
        simularConsorcio();
    });
});

calcularButton.addEventListener('click', simularConsorcio);

// RENDER INICIAL
simularConsorcio();
