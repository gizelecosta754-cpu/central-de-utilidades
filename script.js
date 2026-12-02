
// ===================================
// FUNÇÕES AUXILIARES
// ===================================

// Calcula o valor com desconto
function calcularValorComDesconto(preco, desconto) {
    const economia = preco * desconto / 100;
    return preco - economia;
}

// Calcula o valor de cada parcela
function calcularValorParcela(total, parcelas) {
    return total / parcelas;
}

// Soma as despesas usando DO...WHILE
function calcularTotalDespesas(lista) {
    let total = 0;
    let i = 0;

    if (lista.length > 0) {
        do {
            total += lista[i].valor;
            i++;
        } while (i < lista.length);
    }

    return total;
}


// ===================================
// CALCULADORA DE DESCONTO
// ===================================

function calcularDesconto() {
    const campoPreco = document.getElementById("preco").value;
    const campoDesconto = document.getElementById("desconto").value;

    const preco = Number(campoPreco);
    const desconto = Number(campoDesconto);

    if (
        campoPreco === "" ||
        campoDesconto === "" ||
        !Number.isFinite(preco) ||
        !Number.isFinite(desconto) ||
        preco <= 0 ||
        desconto < 0 ||
        desconto > 100
    ) {
        alert("Digite valores válidos!");
        return;
    }

    const valorFinal = calcularValorComDesconto(preco, desconto);
    const economia = preco - valorFinal;

    document.getElementById("resultadoDesconto").innerHTML =
        "Desconto: R$ " + economia.toFixed(2) +
        "<br>Valor final: R$ " + valorFinal.toFixed(2);
}


// ===================================
// CALCULADORA DE PARCELAS
// ===================================

function calcularParcelas() {
    const campoTotal = document.getElementById("totalCompra").value;
    const campoParcelas = document.getElementById("parcelas").value;

    const total = Number(campoTotal);
    const parcelas = Number(campoParcelas);

    if (
        campoTotal === "" ||
        campoParcelas === "" ||
        !Number.isFinite(total) ||
        !Number.isFinite(parcelas) ||
        total <= 0 ||
        parcelas <= 0 ||
        !Number.isInteger(parcelas)
    ) {
        alert("Digite valores válidos!");
        return;
    }

    const valorParcela = calcularValorParcela(total, parcelas);

    document.getElementById("resultadoParcelas").innerHTML =
        "Cada parcela será de R$ " + valorParcela.toFixed(2);
}


// ===================================
// SIMULADOR DE INVESTIMENTOS
// ===================================

function simularInvestimento() {
    const campoInicial = document.getElementById("investimento").value;
    const campoAporte = document.getElementById("aporte").value;
    const campoTaxa = document.getElementById("taxa").value;
    const campoMeses = document.getElementById("meses").value;

    const inicial = Number(campoInicial);
    const aporte = Number(campoAporte);
    const taxa = Number(campoTaxa);
    const meses = Number(campoMeses);

    if (
        campoInicial === "" ||
        campoAporte === "" ||
        campoTaxa === "" ||
        campoMeses === "" ||
        !Number.isFinite(inicial) ||
        !Number.isFinite(aporte) ||
        !Number.isFinite(taxa) ||
        !Number.isFinite(meses) ||
        inicial < 0 ||
        aporte < 0 ||
        taxa < 0 ||
        meses <= 0 ||
        !Number.isInteger(meses)
    ) {
        alert("Digite valores válidos!");
        return;
    }

    let saldo = inicial;
    const totalInvestido = inicial + aporte * meses;

    for (let i = 1; i <= meses; i++) {
        saldo = saldo + saldo * (taxa / 100);
        saldo = saldo + aporte;
    }

    const rendimento = saldo - totalInvestido;

    document.getElementById("resultadoInvestimento").innerHTML =
        "Saldo final: R$ " + saldo.toFixed(2) +
        "<br>Total investido: R$ " + totalInvestido.toFixed(2) +
        "<br>Rendimento: R$ " + rendimento.toFixed(2);
}


// ===================================
// DIVISOR DE DESPESAS
// ===================================

const despesas = [];


// ADICIONAR DESPESA

function adicionarDespesa() {
    const descricao = document.getElementById("descricao").value.trim();
    const campoValor = document.getElementById("valorDespesa").value;
    const valor = Number(campoValor);

    if (
        descricao === "" ||
        campoValor === "" ||
        !Number.isFinite(valor) ||
        valor <= 0
    ) {
        alert("Informe uma descrição e um valor válido!");
        return;
    }

    const despesa = {
        descricao: descricao,
        valor: valor
    };

    despesas.push(despesa);

    atualizarLista();

    document.getElementById("descricao").value = "";
    document.getElementById("valorDespesa").value = "";
}


// ATUALIZAR LISTA

function atualizarLista() {
    const lista = document.getElementById("listaDespesas");

    lista.innerHTML = "";

    const total = calcularTotalDespesas(despesas);

    for (let i = 0; i < despesas.length; i++) {
        const item = document.createElement("li");
        const texto = document.createElement("span");

        texto.textContent =
            despesas[i].descricao +
            " - R$ " + despesas[i].valor.toFixed(2);

        const botao = document.createElement("button");

        botao.textContent = "Remover";
        botao.style.width = "auto";

        botao.onclick = function() {
            despesas.splice(i, 1);
            atualizarLista();
        };

        item.appendChild(texto);
        item.appendChild(botao);

        lista.appendChild(item);
    }

    const totalItem = document.createElement("li");
    totalItem.textContent = "Total: R$ " + total.toFixed(2);

    lista.appendChild(totalItem);

    const campoPessoas = document.getElementById("pessoas");
    const pessoas = Number(campoPessoas.value);

    if (
        campoPessoas.value !== "" &&
        pessoas > 0 &&
        Number.isInteger(pessoas)
    ) {
        const resultado = total / pessoas;

        document.getElementById("resultadoDespesas").innerHTML =
            "Total das despesas: R$ " + total.toFixed(2) +
            "<br>Valor por pessoa: R$ " + resultado.toFixed(2);
    } else {
        document.getElementById("resultadoDespesas").innerHTML = "";
    }
}


// DIVIDIR DESPESAS

function dividirDespesas() {
    const campoPessoas = document.getElementById("pessoas").value;
    const pessoas = Number(campoPessoas);

    if (
        despesas.length === 0 ||
        campoPessoas === "" ||
        !Number.isFinite(pessoas) ||
        pessoas <= 0 ||
        !Number.isInteger(pessoas)
    ) {
        alert("Adicione despesas e informe uma quantidade válida de pessoas!");
        return;
    }

    const total = calcularTotalDespesas(despesas);
    const resultado = total / pessoas;

    document.getElementById("resultadoDespesas").innerHTML =
        "Total das despesas: R$ " + total.toFixed(2) +
        "<br>Valor por pessoa: R$ " + resultado.toFixed(2);
}
