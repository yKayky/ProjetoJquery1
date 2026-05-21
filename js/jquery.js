function atualizarTabela(lista) {
  const areaTabela = $("#areaTabela");

  if (lista.length == 0) {
    areaTabela.html(`
            <div class="table-empty-state">
                <p>Nenhuma tarefa cadastrada.</p>
            </div>
        `);

    return;
  }

  let tabela = `
    <table class="tabela">

        <thead>

            <tr>
                <th>Título</th>
                <th>Descrição</th>
                <th>Prioridade</th>
                <th>Data</th>
                <th>Status</th>
                <th>Observação</th>
                <th>Ações</th>
            </tr>

        </thead>

        <tbody>
    `;

  lista.forEach((tarefa, indice) => {
    tabela += `
            <tr>

                <td>${tarefa.titulo}</td>
                <td>${tarefa.descricao}</td>
                <td>${tarefa.prioridade}</td>
                <td>${tarefa.data}</td>
                <td>${tarefa.status}</td>
                <td>${tarefa.observacao}</td>

                <td>

                    <div class="acoes">

                        <button
                            class="editar"
                            data-id="${indice}"
                        >
                            Editar
                        </button>

                        <button
                            class="excluir"
                            data-id="${indice}"
                        >
                            Excluir
                        </button>

                    </div>

                </td>

            </tr>
        `;
  });

  tabela += `</tbody></table>`;

  areaTabela.html(tabela);
}

$("#prioridade").on("change", function () {
  console.log("Prioridade alterada");
});

$("#prioridade").on("change", function () {
  $("#prioridade").toggleClass("ativo");
});

$("#formTarefa").on("submit", function (e) {
  e.preventDefault();

  cadastrarTarefa();
});

$(document).on("click", ".excluir", function () {
  let indice = $(this).data("id");

  excluirTarefa(indice);
});

$(document).on("click", ".editar", function () {
  let indice = $(this).data("id");

  let tarefa = tarefas[indice];

  $("#titulo").val(tarefa.titulo);
  $("#descricao").val(tarefa.descricao);
  $("#prioridade").val(tarefa.prioridade);
  $("#data").val(tarefa.data);
  $("#status").val(tarefa.status);

  if (tarefa.observacao != "") {
    adicionarObservacao();

    $("#Obs").val(tarefa.observacao);
  }

  editando = indice;
});

$(document).on("dblclick", ".editar", function () {
  let indice = $(this).data("id");

  let tarefa = tarefas[indice];

  $("#titulo").val(tarefa.titulo);
  $("#descricao").val(tarefa.descricao);
  $("#prioridade").val(tarefa.prioridade);
  $("#data").val(tarefa.data);
  $("#status").val(tarefa.status);

  if (tarefa.observacao != "") {
    adicionarObservacao();

    $("#Obs").val(tarefa.observacao);
  }

  editando = indice;
});

function adicionarObservacao() {
  if ($("#Obs").length == 0) {
    $("#areaObservacao").append(`

            <textarea
                id="Obs"
                class="observacao"
                placeholder="Digite uma observação..."
            ></textarea>

        `);
  }
}

$("#btnObs").on("click", function () {
  adicionarObservacao();
});

$("#btnFiltrar").on("click", function () {
  let prioridade = $("#filtroPrioridade").val();

  let status = $("#filtroStatus").val();

  let resultado = tarefas.filter((item) => {
    return (
      (prioridade == "" || item.prioridade == prioridade) &&
      (status == "" || item.status == status)
    );
  });

  atualizarTabela(resultado);
});
