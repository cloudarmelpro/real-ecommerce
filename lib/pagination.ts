export function getPagination({
  page,
  totalPages,
}: {
  page: number;
  totalPages: number;
}) {
  const currentPage = Math.max(1, Math.min(page, totalPages));

  return {
    currentPage,
    hasPrev: currentPage > 1,
    hasNext: currentPage < totalPages,
    prevPage: currentPage > 1 ? currentPage - 1 : null,
    nextPage: currentPage < totalPages ? currentPage + 1 : null,
  };
}
