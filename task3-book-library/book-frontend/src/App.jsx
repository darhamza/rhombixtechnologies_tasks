import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [books, setBooks] = useState([]);
  const [editingBook, setEditingBook] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [borrowHistory, setBorrowHistory] = useState([]);

  // Fetch all books
  const fetchBooks = () => {
    axios
      .get("http://localhost/book-api/get-books.php")
      .then((res) => setBooks(res.data))
      .catch((err) => console.log(err));
  };

  // Fetch borrow history
  const fetchBorrowHistory = () => {
    axios
      .get("http://localhost/book-api/get-borrow-history.php")
      .then((res) => setBorrowHistory(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchBooks();
    fetchBorrowHistory();
  }, []);

  // Delete a book
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      axios
        .post("http://localhost/book-api/delete-book.php", { id })
        .then(() => fetchBooks())
        .catch((err) => console.log(err));
    }
  };

  // Edit a book
  const handleEdit = (book) => {
    setEditingBook(book);
  };

  // Borrow a book
  const handleBorrow = (book_id) => {
    const name = prompt("Enter your name to borrow this book:");
    if (name) {
      axios
        .post("http://localhost/book-api/borrow-book.php", {
          book_id,
          borrower_name: name,
        })
        .then(() => {
          alert("Book borrowed successfully!");
          fetchBorrowHistory();
        })
        .catch((err) => console.log(err));
    }
  };

  // Update book
  const handleUpdate = (updatedBook) => {
    axios
      .post("http://localhost/book-api/update-book.php", updatedBook)
      .then(() => {
        fetchBooks();
        setEditingBook(null);
      })
      .catch((err) => console.log(err));
  };

  // Filter books by search and category
  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      filterCategory === "" || book.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = [...new Set(books.map((b) => b.category))];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">📚 Book Library</h1>

      {/* Add Book Form */}
      <AddBookForm onAdd={fetchBooks} />

      {/* Search & Filter */}
      <div className="max-w-3xl mx-auto flex mb-4 space-x-2">
        <input
          type="text"
          placeholder="Search by title, author, category..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border p-2 flex-1 rounded"
        />
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Book List */}
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-lg p-5 mb-6">
        <h2 className="text-xl font-semibold mb-4">All Books</h2>

        <ul className="space-y-3">
          {filteredBooks.map((book) => (
            <li
              key={book.id}
              className="p-4 bg-gray-50 rounded border flex justify-between items-center"
            >
              <div>
                <p className="text-lg font-semibold">{book.title}</p>
                <p className="text-sm text-gray-600">
                  {book.author} • {book.category}
                </p>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEdit(book)}
                  className="bg-yellow-400 px-3 py-1 rounded text-white"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(book.id)}
                  className="bg-red-500 px-3 py-1 rounded text-white"
                >
                  Delete
                </button>
                <button
                  onClick={() => handleBorrow(book.id)}
                  className="bg-green-500 px-3 py-1 rounded text-white"
                >
                  Borrow
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Edit Book Modal */}
      {editingBook && (
        <EditBookForm
          book={editingBook}
          onUpdate={handleUpdate}
          onCancel={() => setEditingBook(null)}
        />
      )}

      {/* Borrow History */}
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-lg p-5">
        <h2 className="text-xl font-semibold mb-4">Borrowing History</h2>
        {!Array.isArray(borrowHistory) || borrowHistory.length === 0 ? (
          <p className="text-gray-500">No books borrowed yet</p>
        ) : (
          <table className="w-full border">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2 border">Book</th>
                <th className="p-2 border">Borrower</th>
                <th className="p-2 border">Date</th>
              </tr>
            </thead>
            <tbody>
              {borrowHistory.map((item) => (
                <tr key={item.id}>
                  <td className="p-2 border">{item.title}</td>
                  <td className="p-2 border">{item.borrower_name}</td>
                  <td className="p-2 border">
                    {new Date(item.borrowed_at).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

// Add Book Form
function AddBookForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");
  const [copies, setCopies] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost/book-api/add-book.php", {
        title,
        author,
        category,
        total_copies: copies,
      })
      .then(() => {
        onAdd();
        setTitle(""); setAuthor(""); setCategory(""); setCopies("");
        alert("Book added successfully!");
      })
      .catch((err) => console.log(err));
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 p-4 bg-gray-50 rounded shadow flex flex-col space-y-2 max-w-3xl mx-auto"
    >
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-2"
        required
      />
      <input
        type="text"
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        className="border p-2"
        required
      />
      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border p-2"
        required
      />
      <input
        type="number"
        placeholder="Copies"
        value={copies}
        onChange={(e) => setCopies(e.target.value)}
        className="border p-2"
        required
      />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Add Book
      </button>
    </form>
  );
}

// Edit Book Form
function EditBookForm({ book, onUpdate, onCancel }) {
  const [title, setTitle] = useState(book.title);
  const [author, setAuthor] = useState(book.author);
  const [category, setCategory] = useState(book.category);
  const [copies, setCopies] = useState(book.total_copies);

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate({
      id: book.id,
      title,
      author,
      category,
      total_copies: copies,
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded shadow space-y-2 w-96"
      >
        <h2 className="text-lg font-semibold mb-2">Edit Book</h2>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 w-full"
        />
        <input
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          className="border p-2 w-full"
        />
        <input
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border p-2 w-full"
        />
        <input
          type="number"
          value={copies}
          onChange={(e) => setCopies(e.target.value)}
          className="border p-2 w-full"
        />
        <div className="flex justify-end space-x-2 mt-2">
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-400 px-3 py-1 rounded text-white"
          >
            Cancel
          </button>
          <button type="submit" className="bg-yellow-400 px-3 py-1 rounded text-white">
            Update
          </button>
        </div>
      </form>
    </div>
  );
}

export default App;
