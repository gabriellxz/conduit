import { useId } from "react";
import { Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";
import Button from "./Button";

interface ConfirmationDialogProps {
    open: boolean;
    title: string;
    description: string;
    confirmText: string;
    pendingText: string;
    isPending: boolean;
    onCancel: () => void;
    onConfirm: () => void;
}

export default function ConfirmationDialog({
    open,
    title,
    description,
    confirmText,
    pendingText,
    isPending,
    onCancel,
    onConfirm
}: ConfirmationDialogProps) {
    const dialogId = useId();

    return (
        <Dialog
            open={open}
            onClose={() => {
                if (!isPending) onCancel();
            }}
            aria-labelledby={`${dialogId}-title`}
            aria-describedby={`${dialogId}-description`}
            slotProps={{
                paper: {
                    sx: {
                        backgroundColor: "var(--superficie)",
                        color: "var(--texto)",
                        border: "1px solid var(--linha)",
                        borderRadius: "var(--raio-card)"
                    }
                }
            }}
        >
            <DialogTitle id={`${dialogId}-title`} className="font-display">
                {title}
            </DialogTitle>
            <DialogContent>
                <p id={`${dialogId}-description`} className="text-texto-sec">
                    {description}
                </p>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
                <Button
                    type="button"
                    fn={onCancel}
                    text="Cancelar"
                    className="rounded-4xl border border-texto-sec/30 px-4 py-2 font-semibold text-texto disabled:cursor-not-allowed disabled:opacity-60"
                    disabled={isPending}
                />
                <Button
                    type="button"
                    fn={onConfirm}
                    text={isPending ? pendingText : confirmText}
                    className="rounded-4xl bg-perigo px-4 py-2 font-semibold text-fundo disabled:cursor-not-allowed disabled:opacity-60"
                    disabled={isPending}
                />
            </DialogActions>
        </Dialog>
    );
}
