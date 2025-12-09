"use client";

import { useState } from "react";

export default function Home() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 40;

  const renderPageNumbers = () => {
    const pages = [];

    // Show: 1, 2, 3, ..., currentPage-1, currentPage, currentPage+1, ..., 38, 39, 40
    if (currentPage <= 4) {
      // Near start: show 1,2,3,4,5,...,38,39,40
      for (let i = 1; i <= Math.min(5, totalPages); i++) {
        pages.push(i);
      }
      if (totalPages > 7) {
        pages.push('...');
        for (let i = totalPages - 2; i <= totalPages; i++) {
          pages.push(i);
        }
      }
    } else if (currentPage >= totalPages - 3) {
      // Near end: show 1,2,3,...,36,37,38,39,40
      for (let i = 1; i <= 3; i++) {
        pages.push(i);
      }
      pages.push('...');
      for (let i = totalPages - 4; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Middle: show 1,2,3,...,current-1,current,current+1,...,38,39,40
      for (let i = 1; i <= 3; i++) {
        pages.push(i);
      }
      pages.push('...');
      for (let i = currentPage - 1; i <= currentPage + 1; i++) {
        pages.push(i);
      }
      pages.push('...');
      for (let i = totalPages - 2; i <= totalPages; i++) {
        pages.push(i);
      }
    }

    return pages;
  };

  return (
    <div className="min-h-screen bg-amber-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Navigation */}
        <div className="flex justify-center items-center gap-1 mb-8">
          {renderPageNumbers().map((page, index) => (
            page === '...' ? (
              <span key={`dots-${index}`} className="px-2 text-amber-800">...</span>
            ) : (
              <button
                key={page}
                onClick={() => setCurrentPage(page as number)}
                className={`px-3 py-1 text-sm transition-colors ${
                  currentPage === page
                    ? "text-amber-900 underline font-bold"
                    : "text-amber-600 hover:text-amber-800"
                }`}
              >
                {page}
              </button>
            )
          ))}
        </div>

        {/* Content */}
        <div className="grid grid-cols-[40%_60%] gap-16 items-start">
          {/* Left: Image */}
          <div className="flex items-start justify-center">
            <img
              src="/assets/images/newP1.jpeg"
              alt={`Page ${currentPage}`}
              className="w-full max-w-md h-auto -rotate-90"
            />
          </div>

          {/* Right: Text Fields */}
          <div className="flex flex-col gap-8 text-amber-900 pt-8">
            <div>
              <div className="text-xl font-semibold mb-2">Georgian:</div>
              <div className="text-base">__</div>
            </div>

            <div>
              <div className="text-xl font-semibold mb-2">English:</div>
              <div className="text-base">__</div>
            </div>

            <div>
              <div className="text-xl font-semibold mb-2">Notes:</div>
              <div className="text-base">__</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
