"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth, db } from "../../lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { collection, getDocs } from "firebase/firestore";

import "./dashboard.css";

export default function Dashboard() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);

  // AUTH CHECK
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      if (!u) {
        router.push("/login");
        return;
      }
      setUser(u);
      fetchBooks();
    });

    return () => unsub();
  }, []);

  // FETCH BOOKS
  const fetchBooks = async () => {
    try {
      const snap = await getDocs(collection(db, "books"));

      const list = snap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setBooks(list);

      // default selected book
      if (list.length > 0) {
        setSelectedBook(list[0]);
      }

    } catch (error) {
      console.error("Error fetching books:", error);
    }
  };

  // LOGOUT
  const handleLogout = async () => {
    await signOut(auth);
    router.push("/login");
  };

  // OPEN PDF
  const openPdf = (book) => {
    const url =
      book?.pdfUrl ||
      book?.pdfURL ||
      book?.pdf;

    console.log("BOOK DATA:", book);
    console.log("PDF URL:", url);

    if (!url) {
      alert("PDF not available");
      return;
    }

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="netflix">

      {/* HEADER */}
      <div className="nav">
        <h1>E-Book System</h1>

        <div>
          <span>{user?.email}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>

      {/* HERO (DYNAMIC) */}
      {selectedBook && (
        <div className="hero">
          <h1>{selectedBook.title}</h1>
          <p>{selectedBook.author}</p>

          <button onClick={() => openPdf(selectedBook)}>
            ▶ Read Now
          </button>
        </div>
      )}

      {/* TITLE */}
      <h3 className="row-title">📚 Popular Books</h3>

      {/* BOOK ROW */}
      <div className="row">

        {books.map((book) => (
          <div
            key={book.id}
            className="card"
            onClick={() => setSelectedBook(book)}
            style={{
              cursor: "pointer",
              border:
                selectedBook?.id === book.id
                  ? "2px solid #e50914"
                  : "none"
            }}
          >

            {/* IMAGE */}
            <img
              src={book.cover || book.imageUrl}
              alt={book.title}
            />

            <div className="overlay">
              <h4>{book.title}</h4>
              <p>{book.author}</p>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  openPdf(book);
                }}
              >
                Read
              </button>
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}