import { Skeleton } from "@mui/material";

export default function LoadingArticle() {
    return (
        <>
            <Skeleton variant="text" height={48} width="85%" style={{ backgroundColor: "var(--superficie)" }} />
            <div className="mt-3 flex items-center gap-2">
                <Skeleton variant="circular" width={32} height={32} style={{ backgroundColor: "var(--superficie)" }} />
                <div className="flex-1">
                    <Skeleton variant="text" height={24} width={120} style={{ backgroundColor: "var(--superficie)" }} />
                    <Skeleton variant="text" height={20} width={90} style={{ backgroundColor: "var(--superficie)" }} />
                </div>
            </div>
            <div className="mt-8 space-y-3">
                <div>
                    <Skeleton variant="text" height={26} style={{ backgroundColor: "var(--superficie)" }} />
                    <Skeleton variant="text" height={26} style={{ backgroundColor: "var(--superficie)" }} />
                    <Skeleton variant="text" height={26} width="92%" style={{ backgroundColor: "var(--superficie)" }} />
                </div>
                <div>
                    <Skeleton variant="text" height={26} style={{ backgroundColor: "var(--superficie)" }} />
                    <Skeleton variant="text" height={26} style={{ backgroundColor: "var(--superficie)" }} />
                    <Skeleton variant="text" height={26} width="68%" style={{ backgroundColor: "var(--superficie)" }} />
                </div>
            </div>
            <div className="mt-5 flex gap-3">
                <Skeleton variant="rounded" width={68} height={24} style={{ backgroundColor: "var(--superficie)", borderRadius: "12px" }} />
                <Skeleton variant="rounded" width={86} height={24} style={{ backgroundColor: "var(--superficie)", borderRadius: "12px" }} />
                <Skeleton variant="rounded" width={58} height={24} style={{ backgroundColor: "var(--superficie)", borderRadius: "12px" }} />
            </div>
        </>
    )
}