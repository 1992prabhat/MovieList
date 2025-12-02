// Pagination.jsx
import React from "react";

const Pagination = ({ currentPage, totalPages, setPage }) => {
  if (totalPages <= 1) return null;

  const createPageNumbers = () => {
    const pages = [];

    // Simple logic: always show first, last, current, neighbors, with ...
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || Math.abs(i - currentPage) <= 1) {
        pages.push(i);
      } else if (pages[pages.length - 1] !== "...") {
        pages.push("...");
      }
    }

    return pages;
  };

  const pages = createPageNumbers();

  return (
    <nav
      className="flex items-center justify-center gap-2 mt-6"
      aria-label="Pagination"
    >
      {/* Prev */}
      <button
        onClick={() => setPage(currentPage - 1)}
        disabled={currentPage === 1}
        className="inline-flex items-center px-3 py-1.5 text-sm border rounded-md
                  border-gray-600 text-gray-300 bg-gray-800
                  hover:bg-gray-700 hover:border-gray-500
                  disabled:opacity-40 disabled:cursor-not-allowed
                  focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        Prev
      </button>
      {/* Page numbers */}
      {pages.map((page, index) =>
        page === "..." ? (
          <span
            key={`ellipsis-${index}`}
            className="px-2 text-gray-500 select-none"
          >
            …
          </span>
        ) : (
          <button
            key={page}
            onClick={() => setPage(page)}
            aria-current={page === currentPage ? "page" : undefined}
            className={
              page === currentPage
                ? "inline-flex items-center px-3 py-1.5 text-sm rounded-md border border-indigo-500 bg-indigo-600 text-white shadow-sm shadow-indigo-900/40"
                : "inline-flex items-center px-3 py-1.5 text-sm border rounded-md border-gray-600 text-gray-300 bg-gray-800 hover:bg-gray-700 hover:border-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            }
          >
            {page}
          </button>
        )
      )}

      {/* Next */}
      <button
        onClick={() => setPage(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="inline-flex items-center px-3 py-1.5 text-sm border rounded-md
                  border-gray-600 text-gray-300 bg-gray-800
                  hover:bg-gray-700 hover:border-gray-500
                  disabled:opacity-40 disabled:cursor-not-allowed
                  focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        Next
      </button>
    </nav>
  );
};

export default Pagination;
