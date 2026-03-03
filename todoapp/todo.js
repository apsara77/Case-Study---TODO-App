let completedCount = 0;

fetch("https://jsonplaceholder.typicode.com/todos")
    .then(response => response.json())
    .then(data => {

        const todoList = document.getElementById("todoList");

        data.slice(0, 20).forEach(todo => {

            const li = document.createElement("li");
            li.className = "list-group-item";

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.className = "form-check-input me-2";

            checkbox.addEventListener("change", function () {

                if (this.checked) {
                    completedCount++;

                    checkFiveCompleted()
                        .then(message => alert(message));
                }
            });

            li.appendChild(checkbox);
            li.appendChild(document.createTextNode(todo.title));

            todoList.appendChild(li);
        });
    });


// Promise validation
function checkFiveCompleted() {

    return new Promise((resolve, reject) => {

        if (completedCount === 5) {
            resolve("Congrats. 5 Tasks have been Successfully Completed");
        }
    });
}