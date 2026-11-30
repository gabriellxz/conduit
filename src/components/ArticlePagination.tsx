interface ArticlePaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

export default function ArticlePagination({
    currentPage,
    totalPages,
    onPageChange
}: ArticlePaginationProps) {
    if (totalPages <= 1) return null;

    return (
        <nav aria-label="Paginação dos artigos" className="flex items-center justify-center gap-3">
            <button
                type="button"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="rounded-full border border-texto-sec/20 px-3 py-1 disabled:cursor-not-allowed disabled:opacity-50"
            >
                Anterior
            </button>
            <span aria-live="polite" className="text-sm text-texto-sec">
                Página {currentPage} de {totalPages}
            </span>
            <button
                type="button"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="rounded-full border border-texto-sec/20 px-3 py-1 disabled:cursor-not-allowed disabled:opacity-50"
            >
                Próxima
            </button>
        </nav>
    );
}
