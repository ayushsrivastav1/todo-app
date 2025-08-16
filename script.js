// Get input box, add button, and todo list from HTML
const inputBox = document.getElementById('inputBox')
const addBtn = document.getElementById('addBtn')
const todolist = document.getElementById('todoList')

// Store the todo item when we edit
let editTodo = null

// Function to add or edit todo
const addTodo = () => {
    const inputText = inputBox.value.trim(); // remove extra spaces

    // If input is empty, show alert
    if (inputText.length <= 0) {
        alert("You must write something")
    }
    else {
        // If we are editing instead of adding
        if (addBtn.value === "Edit") {
            let oldValue = editTodo.target.previousElementSibling.innerHTML;
            editTodo.target.previousElementSibling.innerHTML = inputText;
            editLocalTodos(oldValue, inputText); // update in local storage
            addBtn.value = "Add" // change button text back
            inputBox.value = ""  // clear input box
            return;
        }

        // Create list item <li>
        const li = document.createElement('li')
        const p = document.createElement('p')

        // Add input text inside <p>
        p.innerHTML = inputText;
        li.appendChild(p)
        todolist.appendChild(li)

        // Create Edit button
        const editBtn = document.createElement('button')
        editBtn.innerText = "Edit";
        editBtn.classList.add('btn', 'editBtn')
        li.appendChild(editBtn)
        todolist.appendChild(li)

        // Create Remove button
        const deleteBtn = document.createElement('button')
        deleteBtn.innerText = "Remove";
        deleteBtn.classList.add('btn', 'deleteBtn')
        li.appendChild(deleteBtn)
        todolist.appendChild(li)

        // Clear input box after adding
        inputBox.value = ""

        // Save todo to local storage
        saveLocalTodos(inputText)
    }
}

// Function to update (Edit / Delete) todo
const updateTodo = (e) => {
    if (e.target.innerHTML === "Remove") {
        // Remove from storage and UI
        deleteLocalTodos(e.target.parentElement);
        todolist.removeChild(e.target.parentElement);
    }
    if (e.target.innerHTML === "Edit") {
        // Show text inside input box for editing
        inputBox.value = e.target.previousElementSibling.innerHTML;
        inputBox.focus();
        addBtn.value = "Edit"
        editTodo = e;
    }
}

// Save todo items in local storage
const saveLocalTodos = (todo) => {
    let todos;
    if (localStorage.getItem("todos") === null) {
        todos = [];
    }
    else {
        todos = JSON.parse(localStorage.getItem("todos"));
    }
    todos.push(todo); // add new todo
    localStorage.setItem("todos", JSON.stringify(todos));
}

// Get todos from local storage when page loads
const getLocalTodos = () => {
    let todos;
    if (localStorage.getItem('todos') === null) {
        todos = [];
    } else {
        todos = JSON.parse(localStorage.getItem("todos"));
        todos.forEach(todo => {

            // Create li and p for todo text
            const li = document.createElement("li");
            const p = document.createElement("p");
            p.innerHTML = todo;
            li.appendChild(p);

            // Create Edit button
            const editBtn = document.createElement("button");
            editBtn.innerText = "Edit";
            editBtn.classList.add("btn", "editBtn");
            li.appendChild(editBtn);

            // Create Delete button
            const deleteBtn = document.createElement("button");
            deleteBtn.innerText = "Remove";
            deleteBtn.classList.add("btn", "deleteBtn");
            li.appendChild(deleteBtn);

            todoList.appendChild(li);
        });
    }
}

// Delete todo from local storage
const deleteLocalTodos = (todo) => {
    let todos;
    if (localStorage.getItem("todos") === null) {
        todos = [];
    }
    else {
        todos = JSON.parse(localStorage.getItem("todos"));
    }

    let todoText = todo.children[0].innerHTML; // get text of todo
    let todoIndex = todos.indexOf(todoText);   // find index
    todos.splice(todoIndex, 1); // remove from array
    localStorage.setItem("todos", JSON.stringify(todos));
    console.log(todoIndex);
}

// Edit todo in local storage
const editLocalTodos = (oldValue, newValue) => {
    let todos = JSON.parse(localStorage.getItem("todos"));
    let todoIndex = todos.indexOf(oldValue); // find old text
    todos[todoIndex] = newValue;             // replace with new text
    localStorage.setItem("todos", JSON.stringify(todos));
}

// Event listeners
document.addEventListener('DOMContentLoaded', getLocalTodos) // load todos on start
addBtn.addEventListener('click', addTodo)
todolist.addEventListener('click', updateTodo)