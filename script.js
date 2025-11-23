// Atividade LPW2 - Consulta de CEP do Formulário Endereço Inteligente via API (ViaCEP)

// Seleção dos campos
const cepInput = document.getElementById("cep");
const logradouro = document.getElementById("logradouro");
const bairro = document.getElementById("bairro");
const cidade = document.getElementById("cidade");
const uf = document.getElementById("uf");
const erroMsg = document.getElementById("erro");

// Evento ao perder o foco do campo CEP
cepInput.addEventListener("blur", async () => {
  const cep = cepInput.value.replace(/\D/g, ""); // remove caracteres não numéricos

  erroMsg.textContent = ""; // limpa mensagens de erro

  if (cep.length !== 8) {
    erroMsg.textContent = "CEP inválido! Digite 8 números.";
    return;
  }

  try {
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const dados = await resposta.json();

    if (dados.erro) {
      erroMsg.textContent = "CEP não encontrado!";
      return;
    }

    // Preenche os campos
    logradouro.value = dados.logradouro;
    bairro.value = dados.bairro;
    cidade.value = dados.localidade;
    uf.value = dados.uf;

  } catch (erro) {
    erroMsg.textContent = "Erro ao consultar o CEP. Tente novamente.";
  }
});
