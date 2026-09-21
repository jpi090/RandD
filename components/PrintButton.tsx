"use client";

export default function PrintButton() {
  return (
    <button onClick={() => window.print()} className="btn-secondary print:hidden">
      Print receipt
    </button>
  );
}
