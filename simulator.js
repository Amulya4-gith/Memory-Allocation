let memory = [];
let totalMemory = 1000;
let usedMemory = 0;

function allocate() {
    let name = document.getElementById("pname").value;
    let size = parseInt(document.getElementById("psize").value);

    if (usedMemory + size > totalMemory) {
        alert("Not enough memory!");
        return;
    }

    memory.push({name, size});
    usedMemory += size;
    displayMemory();
}

function deallocate() {
    let name = document.getElementById("pname").value;
    memory = memory.filter(p => {
        if (p.name === name) {
            usedMemory -= p.size;
            return false;
        }
        return true;
    });
    displayMemory();
}

function displayMemory() {
    let memDiv = document.getElementById("memory");
    memDiv.innerHTML = "";
    memory.forEach(p => {
        memDiv.innerHTML += `<div>${p.name} - ${p.size} KB</div>`;
    });
}
