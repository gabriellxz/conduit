import type { AriaRole, ReactNode } from "react";

interface CardMessage {
    className: string;
    children?: ReactNode;
    text: string;
    textSec?: string;
    role?: AriaRole;
}

export default function CardMessage({ children, className, text, textSec, role }: CardMessage) {
    return (
        <div role={role} className={`w-full ${className}`}>
            <div>
                <p className={textSec ? "text-texto-sec text-center font-semibold mb-3" : "text-texto-sec"}>
                    {text}
                </p>
                <p className="text-texto-sec text-center">
                    {textSec}
                </p>
                <div className="flex justify-center">
                    {children}
                </div>
            </div>
        </div>
    )
}