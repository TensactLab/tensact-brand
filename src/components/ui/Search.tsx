"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { Search as SearchIcon, X } from "lucide-react";
import { search } from "@/lib/navigation";
import { cx } from "@/lib/utils";

export function Search() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const router = useRouter();
  const results = search(query);

  const open = () => {
    if (!dialog.current?.open) dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (href: string) => {
    close();
    setQuery("");
    router.push(href);
  };

  const onInputKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((i) => (results.length ? (i + step + results.length) % results.length : 0));
    }
    if (e.key === "Enter" && results[active]) go(results[active].href);
  };

  return (
    <>
      <button type="button" className="icon-button" onClick={open} aria-label="Search documentation">
        <SearchIcon size={16} aria-hidden="true" />
        <span className="icon-button__text">Search</span>
      </button>
      <dialog ref={dialog} className="modal" aria-label="Search documentation">
        <div className="modal__row">
          <input
            type="search"
            className="modal__input"
            placeholder="Search the guidelines"
            aria-label="Search the guidelines"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActive(0); }}
            onKeyDown={onInputKey}
            autoFocus
          />
          <button type="button" className="icon-button icon-button--dark" onClick={close} aria-label="Close search">
            <X size={16} aria-hidden="true" />
          </button>
        </div>
        <ul className="modal__results">
          {results.map((r, i) => (
            <li key={r.href}>
              <button type="button" className={cx("modal__result", i === active && "is-active")} onClick={() => go(r.href)}>
                <span>{r.title}</span>
                <span className="modal__context">{r.context}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="modal__context" role="status">
          {query ? `${results.length} result${results.length === 1 ? "" : "s"}` : "Try logo, contrast or download."}
        </p>
      </dialog>
    </>
  );
}
