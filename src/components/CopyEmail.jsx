"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

/**
 * Copy-to-clipboard for the email address, next to the mailto: link - a
 * mailto is useless to anyone not using a desktop mail client.
 */
export default function CopyEmail({ email }) {
  const t = useTranslations("contact");
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked (insecure context or denied permission) - the
      // address is selectable on the page, so there is nothing to recover.
    }
  };

  return (
    <>
      <button type="button" onClick={copy} className="btn-ghost">
        <span aria-hidden="true" className="text-accent-text">
          {copied ? "✓" : "⧉"}
        </span>
        {copied ? t("copied") : t("copy")}
      </button>
      {/* Announced on copy without moving focus. */}
      <span aria-live="polite" className="sr-only">
        {copied ? t("copied") : ""}
      </span>
    </>
  );
}
