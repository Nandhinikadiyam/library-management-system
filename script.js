
let books = JSON.parse(localStorage.getItem("books")) || [];

// Save book records
function saveBooks() {
    localStorage.setItem("books", JSON.stringify(books));
}

// Add new book
function addBook() {

    let id = document.getElementById("bookId").value.trim();
    let name = document.getElementById("bookName").value.trim();
    let author = document.getElementById("author").value.trim();

    if (id === "" || name === "" || author === "") {
        alert("Please enter all book details!");
        return;
    }

    let exists = books.some(book =>
        book.id.toLowerCase() === id.toLowerCase()
    );

    if (exists) {
        alert("Book ID already exists!");
        return;
    }

    let book = {
        id: id,
        name: name,
        author: author,
        status: "Available"
    };

    books.push(book);

    saveBooks();
    displayBooks();

    document.getElementById("bookId").value = "";
    document.getElementById("bookName").value = "";
    document.getElementById("author").value = "";

    alert("Book added successfully!");
}

// Display and search books
function displayBooks() {

    let list = document.getElementById("bookList");
    let search = document.getElementById("search").value.toLowerCase();

    list.innerHTML = "";

    books.forEach((book, index) => {

        if (
            book.name.toLowerCase().includes(search) ||
            book.author.toLowerCase().includes(search) ||
            book.id.toLowerCase().includes(search)
        ) {

            let row = document.createElement("tr");

            let values = [book.id, book.name, book.author];

            values.forEach(value => {
                let cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            let statusCell = document.createElement("td");
            statusCell.textContent = book.status;
            statusCell.className =
                book.status === "Available" ? "available" : "issued";

            row.appendChild(statusCell);

            let actionCell = document.createElement("td");

            let actionButton = document.createElement("button");

            if (book.status === "Available") {
                actionButton.textContent = "Issue";
                actionButton.className = "issue-btn";
                actionButton.onclick = () => issueBook(index);
            } else {
                actionButton.textContent = "Return";
                actionButton.className = "return-btn";
                actionButton.onclick = () => returnBook(index);
            }

            let deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";
            deleteButton.onclick = () => deleteBook(index);

            actionCell.appendChild(actionButton);
            actionCell.appendChild(deleteButton);

            row.appendChild(actionCell);
            list.appendChild(row);
        }
    });

    updateDashboard();
}

// Issue book
function issueBook(index) {

    if (books[index].status === "Available") {
        books[index].status = "Issued";
        saveBooks();
        displayBooks();
        alert("Book issued successfully!");
    }
}

// Return book
function returnBook(index) {

    if (books[index].status === "Issued") {
        books[index].status = "Available";
        saveBooks();
        displayBooks();
        alert("Book returned successfully!");
    }
}

// Delete book
function deleteBook(index) {

    if (confirm("Do you want to delete this book?")) {
        books.splice(index, 1);
        saveBooks();
        displayBooks();
    }
}

// Update dashboard
function updateDashboard() {

    document.getElementById("total").textContent = books.length;

    document.getElementById("available").textContent =
        books.filter(book => book.status === "Available").length;

    document.getElementById("issued").textContent =
        books.filter(book => book.status === "Issued").length;
}

// Load books
displayBooks();
