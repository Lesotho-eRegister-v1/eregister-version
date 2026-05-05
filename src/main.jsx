import React from "react";
import { createRoot } from "react-dom/client";
import VersionLabel from "./VersionLabel";

function mount(el) {
  const root = createRoot(el);
  root.render(<VersionLabel />);
}

// force attach AFTER everything loads
if (typeof window !== "undefined") {
  window.BahmniVersionLabel = {
    mount: mount
  };
}