"use client";

import { useEffect } from "react";
import { useCygenixStore } from "@/store/useCygenixStore";

export function StoreHydration() {
  useEffect(() => {
    void useCygenixStore.persist.rehydrate();
  }, []);

  return null;
}
