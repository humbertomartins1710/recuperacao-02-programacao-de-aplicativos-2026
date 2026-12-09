let visitas = [
    {
        id: 1,
        empresa: "Cerâmica Vale Azul",
        cidade: "Tijucas",
        area: "Produção",
        turma: "DS 2026",
        responsavel: "Ana Ribeiro",
        data: "2026-12-15",
        horario: "08:30",
        vagas: 20,
        observacoes: "Usar calçado fechado."
    },
    {
        id: 2,
        empresa: "Centro Logístico Horizonte",
        cidade: "Itajaí",
        area: "Logística",
        turma: "LOG 2026",
        responsavel: "Marcos Lima",
        data: "2026-12-17",
        horario: "13:45",
        vagas: 16,
        observacoes: ""
    }
];
function cadastrar() {
    var empresa = document.getElementById("empresa").value;
    var cidade = document.getElementById("cidade").value;
    var area = document.getElementById("are").value;
    var turma = document.getElementById("turma").value;
    var responsavel = document.getElementById("responsavel").value;
    var data = document.getElementById("data").value;
    var horario = document.getElementById("horario").value;
    var vagas = document.getElementById("vagas").value;
    var observacoes = document.getElementById("observacoes").value;
}

visitas.push(cadastrar);

mostrarVisitas()


var novoObjeto = {
        empresa: empresa,
        cidade: cidade,
        area: area,
        responsavel: responsavel,
        data: data,
        horario: horario,
        vagas: vagas,
        observacoes: observacoes


    }

    function mostrarVisitas() {
    const listaVisitasHtml = document.getElementById("lista-visitas");

    listaVisitasHtml.innerHTML = "";
    for (var visitas of visitas.reverse()) {
        const dataFormatada = visitas.data.split("-").reverse().join("/");

        listaVisitasHtml.innerHTML += `
            <li>
                <span class="categoria">${visitas.empresa}</span>
                <h3>${visitas.cidade}</h3>
                <p class="detalhes">${visitas.area} - ${dataFormatada}</p>
                <p>${visitas.responsavel}</p>
                <p>${visitas.data}</p>
                <p>${visitas.horario}</p>
                <p>${visitas.vagas}</p>
                <p>${visitas.observacoes}</p>
                <button type="button" onclick="deletar('${visitas.empresa}')">Deletar</button>

            </li>
        `;
    }
}
