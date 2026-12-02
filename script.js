
// CALCULADORA DE DESCONTO
function calcularDesconto() {
    const preco = Number(document.getElementById("preco").value);
    const desconto = Number(document.getElementById("desconto").value);

    if (preco <= 0 || desconto < 0 || desconto > 100) {
        alert("Digite valores válidos!");
        return;
    }

    const economia = preco * desconto / 100;
    const final = preco - economia;

    document.getElementById("resultadoDesconto").innerHTML =
        "Desconto: R$ " + economia.toFixed(2) +
        "<br>Valor final: R$ " + final.toFixed(2);
}

// CALCULADORA DE PARCELAS
function calcularParcelas() {
    const total = Number(document.getElementById("totalCompra").value);
    const parcelas = Number(document.getElementById("parcelas").value);

    if (total <= 0 || parcelas <= 0 || !Number.isInteger(parcelas)) {
        alert("Digite valores válidos!");
        return;
    }

    const valorParcela = total / parcelas;

    document.getElementById("resultadoParcelas").innerHTML =
        "Cada parcela será de R$ " + valorParcela.toFixed(2);
}

// SIMULADOR DE INVESTIMENTOS
function simularInvestimento() {
    const inicial = Number(document.getElementById("investimento").value);
    const aporte = Number(document.getElementById("aporte").value);
    const taxa = Number(document.getElementById("taxa").value);
    const meses = Number(document.getElementById("meses").value);

    if (inicial < 0 || aporte < 0 || taxa < 0 ||
        meses <= 0 || !Number.isInteger(meses)) {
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

// DIVISOR DE DESPESAS
const despesas = [];

function adicionarDespesa() {
    const descricao = document.getElementById("descricao").value.trim();
    const valor = Number(document.getElementById("valorDespesa").value);

    if (descricao === "" || valor <= 0) {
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



function atualizarLista() {
    const lista = document.getElementById("listaDespesas");
    lista.innerHTML = "";

    let total = 0;

    for (let i = 0; i < despesas.length; i++) {
        total += despesas[i].valor;

        const item = document.createElement("li");

        const texto = document.createElement("span");
        texto.textContent = despesas[i].descricao +
            " - R$ " + despesas[i].valor.toFixed(2);

        const botao = document.createElement("button");
        botao.textContent = "Remover";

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
  
    const pessoas = Number(document.getElementById("pessoas").value);

    if (pessoas > 0 && Number.isInteger(pessoas)) {
        document.getElementById("resultadoDespesas").innerHTML =
            "Total das despesas: R$ " + total.toFixed(2) +
            "<br>Valor por pessoa: R$ " + (total / pessoas).toFixed(2);
    }

}



function dividirDespesas() {
    const pessoas = Number(document.getElementById("pessoas").value);

    if (despesas.length === 0 || pessoas <= 0 ||
        !Number.isInteger(pessoas)) {
        alert("Adicione despesas e informe uma quantidade válida de pessoas!");
        return;
    }

    let total = 0;

    for (let i = 0; i < despesas.length; i++) {
        total += despesas[i].valor;
    }

    const resultado = total / pessoas;

    document.getElementById("resultadoDespesas").innerHTML =
        "Total das despesas: R$ " + total.toFixed(2) +
        "<br>Valor por pessoa: R$ " + resultado.toFixed(2);
}
