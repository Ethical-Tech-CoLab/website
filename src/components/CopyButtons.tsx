"use client";

import { useState } from "react";

type Status = "idle" | "copied" | "failed";

/** Write HTML and plain text to the clipboard, falling back to a selection
 *  copy where the async Clipboard API or ClipboardItem is unavailable. */
async function writeClipboard(html: string | null, text: string) {
  try {
    if (html && typeof ClipboardItem !== "undefined" && navigator.clipboard?.write) {
      await navigator.clipboard.write([
        new ClipboardItem({
          "text/html": new Blob([html], { type: "text/html" }),
          "text/plain": new Blob([text], { type: "text/plain" }),
        }),
      ]);
      return true;
    }
    if (!html && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Permission denied or unsupported type: fall through to the selection copy.
  }

  const holder = document.createElement(html ? "div" : "textarea");
  holder.setAttribute("aria-hidden", "true");
  holder.style.cssText = "position:fixed;left:-99999px;top:0;opacity:0;";
  if (holder instanceof HTMLTextAreaElement) holder.value = text;
  else {
    holder.contentEditable = "true";
    holder.innerHTML = html ?? "";
  }
  document.body.appendChild(holder);
  try {
    if (holder instanceof HTMLTextAreaElement) holder.select();
    else {
      const range = document.createRange();
      range.selectNodeContents(holder);
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
    }
    return document.execCommand("copy");
  } finally {
    window.getSelection()?.removeAllRanges();
    holder.remove();
  }
}

/** Turn the rendered sheet into email-ready HTML: absolute image URLs, no
 *  in-page navigation, no classes or ids, and a fixed reading width.
 *  Returns the plain-text rendering too, measured before the image URLs are
 *  swapped so the measurement fetches nothing new. */
function emailCopy(source: HTMLElement) {
  const clone = source.cloneNode(true) as HTMLElement;
  clone.querySelectorAll("[data-email-skip]").forEach((n) => n.remove());
  clone.querySelectorAll("[class],[id]").forEach((n) => {
    n.removeAttribute("class");
    n.removeAttribute("id");
  });
  clone.removeAttribute("class");
  clone.removeAttribute("id");
  clone.style.maxWidth = "680px";
  clone.style.margin = "0 auto";
  clone.style.padding = "28px 24px";

  // innerText needs layout, so measure the cleaned copy offscreen.
  const probe = document.createElement("div");
  probe.style.cssText = "position:fixed;left:-99999px;top:0;width:680px;";
  probe.appendChild(clone);
  document.body.appendChild(probe);
  const text = clone.innerText;
  probe.remove();

  // Swap in absolute URLs inside an inert parsed document: setting src on an
  // <img>, even a detached one, starts a download.
  const inert = new DOMParser().parseFromString(clone.outerHTML, "text/html");
  inert.querySelectorAll<HTMLImageElement>("img[data-abs]").forEach((img) => {
    img.setAttribute("src", img.dataset.abs ?? img.getAttribute("src") ?? "");
    img.removeAttribute("data-abs");
    img.removeAttribute("loading");
  });
  return {
    html: `<div style="background-color:#fdfcf8;">${inert.body.innerHTML}</div>`,
    text,
  };
}

function label(status: Status, idle: string, done: string) {
  if (status === "copied") return done;
  if (status === "failed") return "Copy failed. Select and copy manually.";
  return idle;
}

/** "Copy for email": puts the formatted review on the clipboard so it pastes
 *  into Gmail or Outlook with its type, colours, tables and images. */
export function CopyForEmailButton({
  targetId,
  className,
}: {
  targetId: string;
  className?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");

  async function copy() {
    const source = document.getElementById(targetId);
    if (!source) return;
    const { html, text } = emailCopy(source);

    const ok = await writeClipboard(html, text);
    setStatus(ok ? "copied" : "failed");
    window.setTimeout(() => setStatus("idle"), 4000);
  }

  return (
    <button type="button" onClick={copy} className={className}>
      <span aria-live="polite">
        {label(status, "Copy for email", "Copied. Paste into your email")}
      </span>{" "}
      <span aria-hidden>✉</span>
    </button>
  );
}

/** Copy a block of plain text, e.g. the LinkedIn post. */
export function CopyTextButton({
  text,
  idleLabel = "Copy",
  className,
}: {
  text: string;
  idleLabel?: string;
  className?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");

  async function copy() {
    const ok = await writeClipboard(null, text);
    setStatus(ok ? "copied" : "failed");
    window.setTimeout(() => setStatus("idle"), 3000);
  }

  return (
    <button type="button" onClick={copy} className={className}>
      <span aria-live="polite">{label(status, idleLabel, "Copied")}</span>
    </button>
  );
}
