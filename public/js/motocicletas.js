async function carregarMotocicletas() {
    const resposta = await fetch('/motocicletas');
    const motos = await resposta.json();

    const tabela = document.getElementById('tabela-motocicletas');
    tabela.innerHTML = '';

    motos.forEach(moto => {
        tabela.innerHTML += `
            <tr>
                <td>${moto.placa}</td>
                <td>${moto.modelo}</td>
                <td>${moto.marca}</td>
                <td>${moto.cilindrada}</td>
                <td>${moto.ano}</td>
                <td>${moto.cor}</td>
                <td>${moto.quilometragem}</td>
            </tr>
        `;
    });
}

carregarMotocicletas();