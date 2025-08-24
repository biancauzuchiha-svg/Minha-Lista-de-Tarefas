function adicionarTarefa() {
    const input = document.getElementById('nova-tarefa');
    const texto = input.value.trim();
    if (texto === "") return;

    const ul = document.getElementById('lista-tarefas');
    const li = document.createElement('li');
    li.textContent = texto;

    li.onclick = function() {
        li.style.textDecoration = li.style.textDecoration === "line-through" ? "" : "line-through";
    };

    ul.appendChild(li);
    input.value = "";
}