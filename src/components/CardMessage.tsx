import type { ReactNode } from "react";

interface CardMessage {
    className: string;
    children?: ReactNode;
    text: string;
    textSec?: string
}

export default function CardMessage({ children, className, text, textSec }: CardMessage) {
    return (
        <div className={className}>
            <div>
                <p className="text-texto-sec">
                    {text}
                </p>
                <p className="text-texto-sec">
                    {textSec}
                </p>
                <div className="flex justify-center">
                    {children}
                </div>
            </div>
        </div>
    )
}