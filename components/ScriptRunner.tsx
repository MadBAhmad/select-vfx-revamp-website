"use client";
import { useEffect } from "react";
import type { ScriptItem } from "@/lib/pages";

/**
 * Runs the page's original scripts (three.js globe, Lenis smooth scroll, loader, reel controls...)
 * once the markup is in the DOM, in their original order.
 * Pages navigate with normal links (full page loads), so no teardown is needed between pages.
 */
export default function ScriptRunner({ scripts }: { scripts: ScriptItem[] }) {
  useEffect(() => {
    const w = window as unknown as { __svfxBooted?: boolean };
    if (w.__svfxBooted) return;
    w.__svfxBooted = true;

    // The page is already loaded when React hydrates, so fire DOMContentLoaded/load handlers straight away.
    const docAdd = document.addEventListener.bind(document);
    const winAdd = window.addEventListener.bind(window);
    document.addEventListener = ((t: string, f: EventListenerOrEventListenerObject, o?: boolean | AddEventListenerOptions) => {
      if (t === "DOMContentLoaded" && document.readyState !== "loading") {
        setTimeout(() => (typeof f === "function" ? f(new Event(t)) : f.handleEvent(new Event(t))), 0);
      } else docAdd(t, f, o);
    }) as typeof document.addEventListener;
    window.addEventListener = ((t: string, f: EventListenerOrEventListenerObject, o?: boolean | AddEventListenerOptions) => {
      if (t === "load" && document.readyState === "complete") {
        setTimeout(() => (typeof f === "function" ? f(new Event(t)) : f.handleEvent(new Event(t))), 0);
      } else winAdd(t, f, o);
    }) as typeof window.addEventListener;

    const restore = () => {
      document.addEventListener = docAdd as typeof document.addEventListener;
      window.addEventListener = winAdd as typeof window.addEventListener;
    };

    const loadExternal = (src: string) =>
      new Promise<void>((resolve) => {
        const s = document.createElement("script");
        s.src = src;
        s.async = false;
        s.onload = () => resolve();
        s.onerror = () => resolve();
        document.body.appendChild(s);
      });

    (async () => {
      for (const item of scripts) {
        if (item.src) await loadExternal(item.src);
        else if (item.code) {
          const s = document.createElement("script");
          if (item.type) s.type = item.type;
          s.text = item.code;
          document.body.appendChild(s);
        }
      }
      // keep the shim a little longer for handlers registered right after start-up
      setTimeout(restore, 1500);
    })();
  }, [scripts]);
  return null;
}
