let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

function salvar() {
  localStorage.setItem("produtos", JSON.stringify(produtos));
}

function atualizarDashboard() {
  document.getElementById("totalProdutos").innerText = produtos.length;

  let total = produtos.reduce((acc, p) => acc + Number(p.quantidade), 0);
  document.getElementById("totalEstoque").innerText = total;
}

function renderizar() {
  let lista = document.getElementById("listaProdutos");
  lista.innerHTML = "";

  produtos.forEach((p, index) => {
    let li = document.createElement("li");

    li.innerHTML = `
      <div>
        <strong>${p.nome}</strong><br>
        Qtd: ${p.quantidade} | R$ ${p.preco}
      </div>
      <div>
        <button class="editar" onclick="editar(${index})">✏️</button>
        <button onclick="remover(${index})">🗑️</button>
      </div>
    `;

    lista.appendChild(li);
  });

  atualizarDashboard();
}

function adicionarProduto() {
  let nome = document.getElementById("nome").value;
  let quantidade = document.getElementById("quantidade").value;
  let preco = document.getElementById("preco").value;

  if (!nome || !quantidade || !preco) {
    alert("Preencha todos os campos!");
    return;
  }

  produtos.push({ nome, quantidade, preco });

  salvar();
  renderizar();

  document.getElementById("nome").value = "";
  document.getElementById("quantidade").value = "";
  document.getElementById("preco").value = "";
}

function remover(index) {
  produtos.splice(index, 1);
  salvar();
  renderizar();
}

function editar(index) {
  let p = produtos[index];

  let novoNome = prompt("Nome:", p.nome);
  let novaQtd = prompt("Quantidade:", p.quantidade);
  let novoPreco = prompt("Preço:", p.preco);

  if (novoNome && novaQtd && novoPreco) {
    produtos[index] = {
      nome: novoNome,
      quantidade: novaQtd,
      preco: novoPreco
    };

    salvar();
    renderizar();
  }
}

renderizar();