"use client";

import { useCallback, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { DownloadButton } from "@/components/ui/DownloadButton";
import { site } from "@/config/site";
import { Navigation } from "./Navigation";

export function MobileNavigation() {
  const dialog = useRef<HTMLDialogElement>(null);
  const desktop = useMediaQuery("(min-width: 900px)");
  const close = useCallback(() => dialog.current?.close(), []);

  useEffect(() => { if (desktop) close(); }, [desktop, close]);

  return (
    <div className="mobile-only">
      <button type="button" className="icon-button" onClick={() => dialog.current?.showModal()} aria-label="Browse chapters">
        <Menu size={18} aria-hidden="true" />
      </button>
      <dialog ref={dialog} className="drawer" aria-label="Browse chapters">
        <div className="drawer__head">
          <p className="label">Browse chapters</p>
          <button type="button" className="icon-button" onClick={close} aria-label="Close menu">
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <Navigation onNavigate={close} />
        <DownloadButton href={site.bundle} label="Download assets" />
      </dialog>
    </div>
  );
}
