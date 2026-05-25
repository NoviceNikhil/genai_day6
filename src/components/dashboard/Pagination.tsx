// src/components/dashboard/Pagination.tsx
import React from "react";
import type { PaginationProps } from "../../types/user.types";

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPrev,
  onNext,
}) => (
  <div
    className="flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6"
    role="navigation"
    aria-label="Pagination"
  >
    <p className="text-sm text-gray-700">
      Page <span className="font-medium">{currentPage}</span> of{" "}
      <span className="font-medium">{totalPages === 0 ? 1 : totalPages}</span>
    </p>
    <div className="flex gap-2">
      <button
        onClick={onPrev}
        disabled={currentPage === 1}
        aria-label="Go to previous page"
        className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700
                   hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50
                   focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
      >
        Previous
      </button>
      <button
        onClick={onNext}
        disabled={currentPage >= totalPages || totalPages === 0}
        aria-label="Go to next page"
        className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700
                   hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50
                   focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
      >
        Next
      </button>
    </div>
  </div>
);

export default Pagination;
