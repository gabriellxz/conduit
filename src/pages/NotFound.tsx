import { Link, useNavigate } from "react-router-dom";

export default function NotFound() {
    const navigate = useNavigate();

    return (
        <section className="mx-auto flex min-h-[60vh] w-full max-w-3xl items-center justify-center py-10">
            <div className="relative w-full overflow-hidden rounded-card border border-texto-sec/20 bg-superficie p-8 text-center sm:p-12">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-destaque opacity-10 blur-3xl"
                />
                <div className="relative">
                    <p className="font-semibold uppercase tracking-[0.25em] text-destaque">Conduit · 404</p>
                    <h1 className="mt-5 font-display text-7xl text-texto sm:text-8xl">Ops<span className="text-destaque">.</span></h1>
                    <h2 className="mt-3 font-display text-2xl sm:text-3xl">Esta página não foi encontrada.</h2>
                    <p className="mx-auto mt-4 max-w-lg leading-relaxed text-texto-sec">
                        O endereço pode estar incorreto ou a página pode ter sido movida. Que tal voltar para os artigos?
                    </p>
                    <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        <Link
                            to="/"
                            className="rounded-4xl bg-destaque px-5 py-3 font-semibold text-destaque-suave transition-opacity hover:opacity-85"
                        >
                            Ir para o início
                        </Link>
                        <button
                            type="button"
                            onClick={() => navigate(-1)}
                            className="rounded-4xl border border-texto-sec/30 px-5 py-3 font-semibold text-texto transition-colors hover:bg-fundo"
                        >
                            Voltar à página anterior
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}