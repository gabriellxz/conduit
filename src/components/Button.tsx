interface BtnProps {
    className: string;
    fn?: () => void;
    text: string;
    type?: "button" | "submit" | "reset";
}

export default function Button({className, fn, text, type = "submit"}:BtnProps) {
    return (
        <button type={type} className={className} onClick={fn}>
            {text}
        </button>
    )
}