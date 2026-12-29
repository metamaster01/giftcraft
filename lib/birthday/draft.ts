"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { emptyDraft, type Draft } from "./gift";

/**
 * The draft lives in the browser only (localStorage for text, IndexedDB for
 * photos), so building a gift costs the database nothing. It is written to the
 * database once, at checkout.
 */

const KEY = "gc:birthday:draft:v1";

function read(): Draft {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return emptyDraft();
    // merge over defaults so a draft saved by an older version still loads
    return { ...emptyDraft(), ...(JSON.parse(raw) as Partial<Draft>) };
  } catch {
    return emptyDraft();
  }
}

function write(d: Draft) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(d));
  } catch {
    /* private mode or storage full: the wizard still works, it just won't remember */
  }
}

export function clearDraft() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}

export function useDraft() {
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [ready, setReady] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setDraft(read());
    setReady(true);
  }, []);

  const update = useCallback((patch: Partial<Draft>) => {
    setDraft((prev) => {
      const next = { ...prev, ...patch };
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => write(next), 250);
      return next;
    });
  }, []);

  // make sure the last keystroke is saved if the tab closes quickly
  useEffect(() => {
    const flush = () => {
      if (timer.current) {
        clearTimeout(timer.current);
        timer.current = null;
        setDraft((d) => {
          write(d);
          return d;
        });
      }
    };
    window.addEventListener("pagehide", flush);
    return () => window.removeEventListener("pagehide", flush);
  }, []);

  return { draft, update, ready };
}
