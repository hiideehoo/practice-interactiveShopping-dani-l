let input = document.getElementById('item');
let output = ""
input.addEventListener("input", function (event) {
    output = event.target.value
});

const button = document.getElementById("submit");
button.addEventListener("click", function () {
    let lineItem = document.createElement("li");
    let lineText = document.createElement("span");
    lineText.textContent = output;

    let editButton = document.createElement('button');
    editButton.textContent = "edit";
    editButton.addEventListener("click", function () {
        let lineEdit = document.createElement('div');
        let newText = document.createElement('input');
        newText.setAttribute('id', 'input2')
        let submit = document.createElement('button');
        submit.textContent = "submit";
        submit.addEventListener("click", function () {
            lineText.textContent = newText.value;
            document.getElementById('input2').value = "";
            lineEdit.remove()
            deleteButton.remove();
        });
        let deleteButton = document.createElement('button');
        deleteButton.textContent = "delete";
        deleteButton.addEventListener("click", function () {
            lineEdit.remove();
            lineItem.remove();
        })
        document.getElementById("shoppingList").appendChild(lineEdit);
        lineEdit.appendChild(newText);
        lineEdit.appendChild(submit);
        lineItem.appendChild(deleteButton);
    })
    document.getElementById("shoppingList").appendChild(lineItem);
    document.getElementById('item').value = "";
    lineItem.appendChild(lineText);
    lineItem.appendChild(editButton);
});