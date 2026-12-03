// Library array
const myLibrary = [];


// Book object constructor using classes
class Book {

    constructor(title, author, pages, read) {
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.read = read;
        this.id = crypto.randomUUID();
    }

    info() {
        return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read ? "read" : "not read yet"}.`;
    }

    toggleRead() {
        this.read = !this.read;
    }

}

/*
function Book(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID();
}

Book.prototype.info = function() {
    return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read ? "read" : "not read yet"}.`;
}

Book.prototype.toggleRead = function() {
    this.read = !this.read;
}
*/


// Create book and store in library

function addBookToLibrary(title, author, pages, read) {
    const book = new Book(title, author, pages, read);
    myLibrary.push(book);
}


// Display library books on page

function updateTable() {

    const table = document.querySelector("table");
    const oldTableBody = document.querySelector("tbody");
    table.removeChild(oldTableBody);
    const tableBody = document.createElement("tbody");

    for (const book of myLibrary) {
        const row = document.createElement("tr");
        for (const property in book) {
            if (property === "info" || property === "toggleRead") continue;
            const cell = document.createElement("td");
            cell.textContent = book[property];

            if (property === "read") { // Add toggle read
                const toggleButton = document.createElement("button");
                toggleButton.textContent = "Toggle";
                toggleButton.addEventListener("click", () => {
                    for (let i = 0; i < myLibrary.length; i++) {
                        if (myLibrary[i].id === book.id) {
                            myLibrary[i].toggleRead();
                            break;
                        }
                    }
                    updateTable();
                });
                cell.appendChild(toggleButton);
            }

            row.appendChild(cell);
        }

        const removeCell = document.createElement("td"); // Add remove button
        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.addEventListener("click", () => {
            for (let i = 0; i < myLibrary.length; i++) {
                if (myLibrary[i].id === book.id) {
                    myLibrary.splice(i, 1);
                    break;
                }
            }
            updateTable();
        });

        removeCell.appendChild(removeButton);
        row.appendChild(removeCell);

        tableBody.appendChild(row);
    }
    table.appendChild(tableBody);

}

addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, false);
addBookToLibrary("Best Book", "Amazing Author", 137, true);
updateTable();


// Input to new book

const addNewButton = document.querySelector(".add-new");
const submitButton = document.querySelector(".submit");
const cancelButton = document.querySelector(".cancel");

const form = document.querySelector("form");

addNewButton.addEventListener("click", () => form.removeAttribute("hidden"));

submitButton.addEventListener("click", () => {

    const inputTitle = document.querySelector("#title").value;
    const inputAuthor = document.querySelector("#author").value;
    const inputPages = document.querySelector("#pages").value;
    const inputRead = document.querySelector("#read").checked;

    addBookToLibrary(inputTitle, inputAuthor, inputPages, inputRead);
    updateTable();
    
});

cancelButton.addEventListener("click", () => form.setAttribute("hidden", ""));