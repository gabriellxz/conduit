interface BtnProps {
    className: string;
    fn?: () => void;
    text: string;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
}

export default function Button({className, fn, text, type = "submit", disabled = false}:BtnProps) {
    return (
        <button type={type} className={className} onClick={fn} disabled={disabled}>
            {text}
        </button>
    )
}