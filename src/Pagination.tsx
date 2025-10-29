import { useState } from "react";
import "./App.css";

const items = Array.from({ length: 50 }, (_, i) => `Item ${i + 1}`);

function Pagination() {
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  const currentItems = items.slice(startIndex, endIndex);

  const totalPages = Math.ceil(items.length / itemsPerPage);

  const getVisiblePages = () => {
    const visiblePages: number[] = [];

    if (totalPages <= 3) {
      for (let i = 1; i <= totalPages; i++) visiblePages.push(i);
    } else if (currentPage === 1) {
      visiblePages.push(1, 2, 3);
    } else if (currentPage === totalPages) {
      visiblePages.push(totalPages - 2, totalPages - 1, totalPages);
    } else {
      visiblePages.push(currentPage - 1, currentPage, currentPage + 1);
    }
    return visiblePages.filter((page) => page >= 1 && page <= totalPages);
  };

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Paginação Simples</h2>

      <ul>
        {currentItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div style={{ marginTop: 20 }}>
        <button
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Anterior
        </button>

        {getVisiblePages().map((page) => (
          <button
            key={page}
            onClick={() => goToPage(page)}
            style={{
              fontWeight: page === currentPage ? "bold" : "normal",
              backgroundColor: page === currentPage ? "#007bff" : "#eee",
              color: page === currentPage ? "#fff" : "#000",
              border: "none",
              padding: "6px 10px",
              borderRadius: "4px",
            }}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Próximo
        </button>
      </div>
    </div>
  );
}

export default Pagination;
