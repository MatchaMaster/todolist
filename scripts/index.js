const input = document.getElementById("todoInput");
const btn = document.getElementById("addBtn");
const lists = document.querySelector(".lists");

btn.addEventListener("click", function () {
    if (input.value === "") return;

    const id = "todo" + Date.now();  // 중복 방지 ID

    const div = document.createElement("div");
    div.className = "list";

    div.innerHTML = `
        <input type="checkbox" id="${id}">
        <label for="${id}" class="chk-img"></label>
        <span class="text">${input.value}</span>
        <span class="time">+</span>
    `;

    lists.appendChild(div);
    input.value = "";
});