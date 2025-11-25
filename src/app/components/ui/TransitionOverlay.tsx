"use client";

import React, { forwardRef } from "react";

interface TransitionOverlayProps {
    sectionName: string;
}

const TransitionOverlay = forwardRef<HTMLDivElement, TransitionOverlayProps>(
    ({ sectionName }, ref) => {
        return (
            <div
                ref={ref}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-neutral-900 translate-y-full pointer-events-none"
            >
                <p className="text-white font-title text-4xl tracking-widest uppercase">
                    {sectionName}
                </p>
            </div>
        );
    }
);

TransitionOverlay.displayName = "TransitionOverlay";

export default TransitionOverlay;
