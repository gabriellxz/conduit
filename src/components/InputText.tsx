import type { ComponentPropsWithoutRef } from "react";

type InputTextProps = ComponentPropsWithoutRef<"input">;

export default function InputText({ className, ...props }: InputTextProps) {
    return (
        <input
            {...props}
            className={className ?? "bg-superficie border-[0.5px] border-borda-campo p-3 rounded-2xl"}
        />
    );
}