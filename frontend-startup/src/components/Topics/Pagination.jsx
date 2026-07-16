import {
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const pages = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  return (
    <section className="py-14">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="flex flex-wrap items-center justify-center gap-3">

          {/* Previous */}

          <button
            type="button"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={`flex items-center gap-2 rounded-xl border px-5 py-3 font-medium transition duration-300

            ${
              currentPage === 1
                ? "cursor-not-allowed border-gray-200 bg-gray-100 text-gray-400"
                : "border-slate-300 bg-white text-slate-700 hover:border-blue-600 hover:text-blue-600 hover:shadow-md"
            }`}
          >
            <FaChevronLeft />

            Previous
          </button>

          {/* Page Numbers */}

          {pages.map((page) => (

            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              className={`h-12 w-12 rounded-xl font-semibold transition duration-300

              ${
                currentPage === page
                  ? "bg-blue-600 text-white shadow-lg"
                  : "border border-slate-300 bg-white text-slate-700 hover:border-blue-600 hover:text-blue-600"
              }`}
            >
              {page}
            </button>

          ))}

          {/* Next */}

          <button
            type="button"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`flex items-center gap-2 rounded-xl border px-5 py-3 font-medium transition duration-300

            ${
              currentPage === totalPages
                ? "cursor-not-allowed border-gray-200 bg-gray-100 text-gray-400"
                : "border-slate-300 bg-white text-slate-700 hover:border-blue-600 hover:text-blue-600 hover:shadow-md"
            }`}
          >
            Next

            <FaChevronRight />

          </button>

        </div>

      </div>
    </section>
  );
};

export default Pagination;
