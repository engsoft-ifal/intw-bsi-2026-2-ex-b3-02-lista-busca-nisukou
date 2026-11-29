
const cursos = [
  { nome: "HTML", area: "Estrutura" },
  { nome: "CSS", area: "Estilo" },
  { nome: "JavaScript", area: "Comportamento" },
];

const lista = document.querySelector("#lista");
const busca = document.querySelector("#busca");

function render(filtro = "") {
  const encontrados = cursos.filter(curso =>
    curso.nome.toLowerCase().includes(filtro.toLowerCase())
  );

  lista.innerHTML = encontrados.length > 0
    ? encontrados.map(curso => `<li>${curso.nome}</li>`).join("")
    : "<li>Nada encontrado</li>";
}

render();

busca.addEventListener("input", () => {
  render(busca.value);
});
