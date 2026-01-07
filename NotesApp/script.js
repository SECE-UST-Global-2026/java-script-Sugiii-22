let total = 0;

window.onload = function () {
    let savedNotes = localStorage.getItem("notes");
    let savedTotal = localStorage.getItem("total");

    if (savedNotes && savedNotes !== "") {
        document.getElementById("list").innerHTML = savedNotes;
    } else {
        document.getElementById("list").innerHTML = "";
    }

    if (savedTotal) {
        total = parseInt(savedTotal);
        document.getElementById("total").innerText = total;
    }
};


function addNote() {
    let text = document.getElementById("note").value;

    if (text === "") {
        alert("Please enter a note");
        return;
    }

    total++;
    document.getElementById("total").innerText = total;

    let li = document.createElement("li");
    li.innerText = text + " ";

    
    let editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.onclick = function () {
        let newText = prompt("Edit note:", text);
        if (newText !== null && newText !== "") {
            li.firstChild.nodeValue = newText + " ";
            text = newText;
            saveData();
        }
    };

    
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.onclick = function () {
        li.remove();
        total--;
        document.getElementById("total").innerText = total;
        saveData();
    };

    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    document.getElementById("list").appendChild(li);

    document.getElementById("note").value = "";

    saveData();
}

function saveData() {
    localStorage.setItem("notes", document.getElementById("list").innerHTML);
    localStorage.setItem("total", total);
}
