import { useMemo, useState } from "react";
import { generateQRCodeMatrix } from "@/utils/qrcode";
import { X, Copy, Check, Printer, ExternalLink, QrCode } from "lucide-react";

interface QRCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QRCodeModal({ isOpen, onClose }: QRCodeModalProps) {
  const [copied, setCopied] = useState(false);

  const targetUrl = useMemo(() => {
    if (typeof window !== "undefined") {
      return `${window.location.origin}/speisekarte`;
    }
    return "https://ikram-restaurant.at/speisekarte";
  }, []);

  const matrix = useMemo(() => {
    try {
      return generateQRCodeMatrix(targetUrl);
    } catch {
      return [];
    }
  }, [targetUrl]);

  if (!isOpen) return null;

  const quietZone = 4;
  const matrixSize = matrix.length;
  const totalSize = matrixSize + quietZone * 2;

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(targetUrl).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  const handlePrint = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      window.print();
      return;
    }
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>QR-Code Speisekarte - IKRAM RESTAURANT</title>
          <style>
            body {
              font-family: system-ui, -apple-system, sans-serif;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              min-height: 100vh;
              margin: 0;
              padding: 2rem;
              text-align: center;
              background: #ffffff;
              color: #000000;
            }
            .card {
              border: 2px solid #000000;
              border-radius: 16px;
              padding: 2.5rem;
              max-width: 420px;
              width: 100%;
            }
            h1 { font-size: 1.75rem; margin: 0 0 0.5rem 0; text-transform: uppercase; letter-spacing: 1px; }
            h2 { font-size: 1rem; font-weight: 500; color: #555; margin: 0 0 1.5rem 0; }
            svg { width: 280px; height: 280px; margin: 0 auto 1.5rem auto; display: block; }
            p.url { font-size: 0.875rem; font-weight: 600; color: #d97706; word-break: break-all; margin: 0; }
            p.sub { font-size: 0.75rem; color: #666; margin-top: 1rem; }
          </style>
        </head>
        <body>
          <div class="card">
            <h1>IKRAM RESTAURANT</h1>
            <h2>Digitale Speisekarte</h2>
            <svg viewBox="0 0 ${totalSize} ${totalSize}" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="${totalSize}" height="${totalSize}" fill="white" />
              ${matrix
                .map((row, r) =>
                  row
                    .map((val, c) =>
                      val
                        ? `<rect x="${c + quietZone}" y="${r + quietZone}" width="1" height="1" fill="black" />`
                        : ""
                    )
                    .join("")
                )
                .join("")}
            </svg>
            <p class="url">${targetUrl}</p>
            <p class="sub">Scannen Sie den QR-Code mit Ihrem Smartphone, um direkt auf unsere aktuelle Speisekarte zu gelangen.</p>
          </div>
          <script>
            window.onload = function() { window.print(); window.close(); }
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 text-[var(--foreground)] shadow-2xl">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--deep)] text-[var(--foreground)] transition-colors hover:border-[var(--primary)]"
          aria-label="Schließen"
        >
          <X className="size-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-2.5 text-[var(--primary)] mb-2">
          <QrCode className="size-5" />
          <span className="text-xs uppercase tracking-[var(--label-tracking)] font-semibold text-[var(--primary)]">
            Digitale Speisekarte
          </span>
        </div>
        <h3 className="text-2xl font-normal uppercase tracking-tight text-[var(--foreground)] mb-1 [font-family:var(--font-heading)]">
          QR-Code Speisekarte
        </h3>
        <p className="text-xs sm:text-sm text-[var(--muted-foreground)] mb-6">
          IKRAM RESTAURANT – Scannen Sie diesen QR-Code mit der Smartphone-Kamera, um die Speisekarte zu öffnen.
        </p>

        {/* QR Code Container */}
        <div className="mx-auto flex flex-col items-center justify-center bg-white p-5 shadow-inner border border-[var(--border)]">
          {totalSize > 0 ? (
            <svg
              viewBox={`0 0 ${totalSize} ${totalSize}`}
              className="size-64 sm:size-72 w-full h-auto max-w-[280px]"
              shapeRendering="crispEdges"
            >
              <rect width={totalSize} height={totalSize} fill="white" />
              {matrix.map((row, r) =>
                row.map((val, c) =>
                  val ? (
                    <rect
                      key={`${r}-${c}`}
                      x={c + quietZone}
                      y={r + quietZone}
                      width={1}
                      height={1}
                      fill="black"
                    />
                  ) : null
                )
              )}
            </svg>
          ) : (
            <div className="flex size-64 items-center justify-center text-stone-500">
              QR-Code wird geladen...
            </div>
          )}
          <span className="mt-3 text-xs font-mono font-medium text-stone-700 truncate max-w-full px-2">
            {targetUrl}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleCopyLink}
            className="flex items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--deep)] py-2.5 px-3 text-xs sm:text-sm font-semibold uppercase tracking-[var(--label-tracking)] text-[var(--foreground)] transition-all hover:border-[var(--primary)]"
          >
            {copied ? (
              <>
                <Check className="size-4 text-green-400" />
                <span>Kopiert!</span>
              </>
            ) : (
              <>
                <Copy className="size-4" />
                <span>Link kopieren</span>
              </>
            )}
          </button>

          <a
            href={targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full border border-[var(--primary)]/50 bg-[var(--primary)]/10 py-2.5 px-3 text-xs sm:text-sm font-semibold uppercase tracking-[var(--label-tracking)] text-[var(--primary)] transition-all hover:bg-[var(--primary)] hover:text-[var(--primary-foreground)]"
          >
            <ExternalLink className="size-4" />
            <span>Öffnen</span>
          </a>
        </div>

        {/* Print / Download Option */}
        <div className="mt-3">
          <button
            type="button"
            onClick={handlePrint}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--primary)] py-2.5 px-4 text-xs sm:text-sm font-semibold uppercase tracking-[var(--label-tracking)] text-[var(--primary-foreground)] transition-all hover:opacity-90 shadow-md"
          >
            <Printer className="size-4" />
            <span>Drucken / Aufsteller erstellen</span>
          </button>
        </div>

        <p className="mt-4 text-center text-[11px] text-[var(--muted-foreground)]">
          Ideal zum Ausdrucken für Restauranttische, Aufsteller oder Handzettel.
        </p>
      </div>
    </div>
  );
}
