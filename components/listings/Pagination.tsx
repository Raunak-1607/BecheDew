type PaginationProps = {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
};

const buttonClass =
  "h-10 min-w-10 cursor-pointer rounded-[10px] border px-3 text-[13.5px] font-semibold disabled:cursor-not-allowed disabled:opacity-50";
const idleClass = "border-[#E2E8F0] bg-white text-[#0F172A]";

const Pagination = ({ page, totalPages, onChange }: PaginationProps) => {
  // At most five page numbers around the current one.
  const first = Math.max(1, Math.min(page - 2, totalPages - 4));
  const pages = Array.from(
    { length: Math.min(5, totalPages) },
    (_, index) => first + index
  );

  return (
    <nav aria-label="Pagination" className="mt-6 flex flex-wrap gap-2">
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        className={`${buttonClass} ${idleClass}`}
      >
        ← Prev
      </button>
      {pages.map((number) => (
        <button
          key={number}
          type="button"
          aria-current={number === page ? "page" : undefined}
          onClick={() => onChange(number)}
          className={`${buttonClass} ${
            number === page
              ? "border-[#0D7A6F] bg-[#0D7A6F] text-white"
              : idleClass
          }`}
        >
          {number}
        </button>
      ))}
      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
        className={`${buttonClass} ${idleClass}`}
      >
        Next →
      </button>
    </nav>
  );
};

export default Pagination;
