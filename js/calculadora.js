const numero1Input = document.getElementById('num1');
const numero2Input = document.getElementById('num2');
const resultado = document.getElementById('result');
const analisesDiv = document.getElementById('analises');

function Somar() {
    const num1 = Number(numero1Input.value);
    const num2 = Number(numero2Input.value);
    resultado.textContent = `Resultado da Soma: ${num1 + num2}`;
}

function Subtrair() {
    const num1 = Number(numero1Input.value);
    const num2 = Number(numero2Input.value);
    resultado.textContent = `Resultado da Subtração: ${num1 - num2}`;
}

function Mult() {
    const num1 = Number(numero1Input.value);
    const num2 = Number(numero2Input.value);
    resultado.textContent = `Resultado da Multiplicação: ${num1 * num2}`;
}

function Dividir() {
    const num1 = Number(numero1Input.value);
    const num2 = Number(numero2Input.value);
    if (num2 === 0) {
        resultado.textContent = "Erro: Divisão por zero!";
    } else {
        resultado.textContent = `Resultado da Divisão: ${num1 / num2}`;
    }
}

function Verificar() {
    const num1 = Number(numero1Input.value);
    const num2 = Number(numero2Input.value);

    if (isNaN(num1) || isNaN(num2) || numero1Input.value.trim() === "" || numero2Input.value.trim() === "") {
        analisesDiv.innerHTML = "<h2>Análises:</h2><p style='color: yellow;'>Por favor, insira dois números válidos.</p>";
        return;
    }

    const soma = num1 + num2;
    let analisesHTML = "<h2>Análises:</h2><ul>";

    const maiorQueSegundo = num1 > num2;
    analisesHTML += `<li>**Num1 > Num2:** ${maiorQueSegundo ? 'Sim' : 'Não'}</li>`;

    const ambosPares = (num1 % 2 === 0) && (num2 % 2 === 0);
    analisesHTML += `<li>**Ambos Pares:** ${ambosPares ? 'Sim' : 'Não'}</li>`;

    const multiplo = (num2 !== 0 && num1 % num2 === 0);
    analisesHTML += `<li>**Num1 é Múltiplo de Num2:** ${multiplo ? 'Sim' : 'Não'}</li>`;

    const saoIguais = num1 === num2;
    analisesHTML += `<li>**São Iguais:** ${saoIguais ? 'Sim' : 'Não'}</li>`;

    const somaParOuImpar = soma % 2 === 0 ? 'Par' : 'Ímpar';
    analisesHTML += `<li>**Soma é:** ${somaParOuImpar}</li>`;

    const somaMaiorQueDez = soma > 10;
    analisesHTML += `<li>**Soma > 10:** ${somaMaiorQueDez ? 'Sim' : 'Não'} (Soma: ${soma})</li>`;

    const num1ImparNum2Par = (num1 % 2 !== 0) && (num2 % 2 === 0);
    analisesHTML += `<li>**Num1 Ímpar e Num2 Par:** ${num1ImparNum2Par ? 'Sim' : 'Não'}</li>`;

    const num1Negativo = num1 < 0;
    analisesHTML += `<li>**Num1 é Negativo:** ${num1Negativo ? 'Sim' : 'Não'}</li>`;

    analisesHTML += "</ul>";
    analisesDiv.innerHTML = analisesHTML;
}

function Limpar() {
    numero1Input.value = ""; 
    numero2Input.value = "";
    resultado.textContent = "Resultado da Operação: ";
    analisesDiv.innerHTML = "<h2>Análises:</h2>"; 
}