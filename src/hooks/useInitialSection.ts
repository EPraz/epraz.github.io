import { useEffect } from "react";

// The browser looks for the URL's section before React has rendered it.
// Waiting for the fonts keeps the target from moving after the scroll.
export const useInitialSection = () => {
  useEffect(() => {
    const sectionId = window.location.hash.slice(1);
    if (!sectionId) return;

    let isCancelled = false;
    void document.fonts.ready.then(() => {
      if (!isCancelled) document.getElementById(sectionId)?.scrollIntoView();
    });
    return () => {
      isCancelled = true;
    };
  }, []);
};
