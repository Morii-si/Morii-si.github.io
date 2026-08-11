"use client";

import { useLayoutEffect, useState } from "react";

export function useLongExpEmbedded(initial = false) {
  const [embedded, setEmbedded] = useState(initial);

  useLayoutEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setEmbedded(initial || params.get("long-exp") === "1" || params.get("longExp") === "1");
  }, [initial]);

  return embedded;
}
