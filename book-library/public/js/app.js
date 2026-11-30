
const bookForm = document.getElementById("bookForm");
const message = document.getElementById("message");

// ADD BOOK
if (bookForm) {
    bookForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const book = {
            title: document.getElementById("title").value,
            author: document.getElementById("author").value,
            description: document.getElementById("description").value,
            status: document.getElementById("status").value
        };

        try {
            const response = await fetch("/api/books", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(book)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            message.textContent = result.message;

            bookForm.reset();

            window.location.href = "/";
        } catch (error) {
            message.textContent = error.message;
        }
    });
}

// UPDATE BOOK STATUS
document.querySelectorAll(".toggle-status").forEach(button => {

    button.addEventListener("click", async () => {

        const card = button.closest(".book-card");
        const id = card.dataset.id;

        const currentStatus = button.dataset.status;

        const newStatus =
            currentStatus === "read" ? "unread" : "read";

        try {
            const response = await fetch(
                `/api/books/${id}/status`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        status: newStatus
                    })
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            window.location.reload();

        } catch (error) {
            alert(error.message);
        }
    });

});

// DELETE BOOK
document.querySelectorAll(".delete-book").forEach(button => {

    button.addEventListener("click", async () => {

        const card = button.closest(".book-card");
        const id = card.dataset.id;

        if (!confirm("Are you sure you want to delete this book?")) {
            return;
        }

        try {
            const response = await fetch(
                `/api/books/${id}`,
                {
                    method: "DELETE"
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            card.remove();

            if (
                document.querySelectorAll(".book-card").length === 0
            ) {
                window.location.reload();
            }

        } catch (error) {
            alert(error.message);
        }
    });

});
