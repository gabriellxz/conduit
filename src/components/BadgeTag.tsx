interface BadgeTagProps {
    tags: string
    onClick?: (tag: string) => void
    selected?: boolean
}

export default function BadgeTag({ tags, onClick, selected = false }: BadgeTagProps) {
    if (onClick) {
        return (
            <button
                type="button"
                onClick={() => onClick(tags)}
                aria-pressed={selected}
                className={`rounded-xl border px-2 ${selected ? "border-destaque bg-destaque-suave text-destaque" : "border-texto-sec hover:border-destaque hover:text-destaque"}`}
            >
                {tags}
            </button>
        )
    }

    return (
        <span className="border border-texto-sec px-2 rounded-xl">{tags}</span>
    )
}