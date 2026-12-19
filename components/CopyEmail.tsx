"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "@phosphor-icons/react";
import { contact } from "./details";

export default function CopyEmail() {
  const [message, setMessage] = useState("");
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(reset.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setMessage("Email copied");
    } catch {
      const link = document.querySelector("#email-link");
      if (link) window.getSelection()?.selectAllChildren(link);
      setMessage("Select and copy the address");
    }
    clearTimeout(reset.current);
    reset.current = setTimeout(() => setMessage(""), 2600);
  }
  return (
    <span className="copy">
      <button aria-label="Copy email address" onClick={copy} title="Copy email address">
        {message === "Email copied" ? <Check size={21} /> : <Copy size={21}/>}
      </button>
      <span aria-live="polite">{message}</span>
    </span>
  );
}
