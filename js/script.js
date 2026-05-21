let tarefas = [];

let editando = null;

function salvarDados() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function carregarDados() {
  let dados = localStorage.getItem("tarefas");

  if (dados) {
    tarefas = JSON.parse(dados);
  } else {
    tarefas = [];
  }

  atualizarTabela(tarefas);
}

function limparCampos() {
  document.getElementById("titulo").value = "";
  document.getElementById("descricao").value = "";
  document.getElementById("prioridade").value = "";
  document.getElementById("data").value = "";
  document.getElementById("status").value = "";
  document.getElementById("areaObservacao").innerHTML = "";

  let obs = document.getElementById("Obs");

  if (obs != null) {
    obs.value = "";
  }

  editando = null;
}

function cadastrarTarefa() {
  let titulo = document.getElementById("titulo");
  let descricao = document.getElementById("descricao");
  let prioridade = document.getElementById("prioridade");
  let data = document.getElementById("data");
  let status = document.getElementById("status");
  let observacao = document.getElementById("Obs");

  let novaTarefa = {
    titulo: titulo.value,
    descricao: descricao.value,
    prioridade: prioridade.value,
    data: data.value,
    status: status.value,
    observacao: observacao ? observacao.value : "",
  };

  if (
    titulo.value != "" &&
    prioridade.value != "" &&
    data.value != "" &&
    status.value != ""
  ) {
    $("#mensagem").html("");

    if (editando == null) {
      tarefas.push(novaTarefa);
    } else {
      tarefas[editando] = novaTarefa;

      editando = null;
    }

    salvarDados();

    atualizarTabela(tarefas);

    limparCampos();
  } else {
    $("#mensagem").html("Preencha os campos obrigatórios");
  }
}

function excluirTarefa(indice) {
  tarefas.splice(indice, 1);

  salvarDados();

  atualizarTabela(tarefas);
}

window.addEventListener("DOMContentLoaded", carregarDados);
