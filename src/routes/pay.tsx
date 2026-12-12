import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import qr from "@/assets/qr.png.asset.json";

export const Route = createFileRoute("/pay")({
  validateSearch: z.object({ amount: z.number().default(300).catch(300) }),
  head: () => ({ meta: [{ title: "Pay" }, { name: "description", content: "Scan QR to pay" }] }),
  component: Pay,
});

function Pay() {
  const { amount } = Route.useSearch();
  const [left, setLeft] = useState(15 * 60);
  const [utr, setUtr] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => { const t = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000); return () => clearInterval(t); }, []);
  const ok = /^\d{12}$/.test(utr);
  return (
    <div className="mx-auto min-h-screen max-w-md bg-muted pb-28">
      <header className="sticky top-0 z-10 grid grid-cols-3 items-center bg-background px-4 py-4">
        <Link to="/" className="text-2xl">‹</Link>
        <h1 className="text-center text-xl">UPI Pay</h1>
        <span className="justify-self-end rounded-full bg-primary px-3 py-1 text-xs text-primary-foreground">Customer Service</span>
      </header>
      <div className="space-y-4 p-3">
        <div className="flex items-center justify-between rounded-xl bg-background p-4">
          <span className="text-3xl font-bold">₹{amount.toFixed(2)}</span>
          <span className="font-semibold text-destructive">{String(Math.floor(left / 60)).padStart(2, "0")}:{String(left % 60).padStart(2, "0")}</span>
        </div>
        <h2 className="font-serif font-bold">• Use Mobile Scan code to pay</h2>
        <div className="rounded-xl border bg-background p-4 text-center text-sm">
          <img src={qr.url} alt="Payment QR code" width={220} height={220} className="mx-auto mb-3 rounded-lg" />
          <p>1. Please use another device to scan the QR code with your payment app</p>
          <p className="mt-2">2. If you scan the QR code from this device's gallery, the payment amount may be limited (≤2000).</p>
        </div>
        <h2 className="font-serif font-bold">• Input UTR / Paste UTR</h2>
        <p className="text-sm text-destructive">If you do not fill in the UTR, the deposit will fail.</p>
        <div className="flex items-center rounded-full border-2 border-primary bg-background p-1 pl-4">
          <input value={utr} onChange={(e) => setUtr(e.target.value.replace(/\D/g, "").slice(0, 12))} placeholder="Input 12 digits here" className="min-w-0 flex-1 outline-hidden" />
          <button onClick={async () => setUtr((await navigator.clipboard.readText()).replace(/\D/g, "").slice(0, 12))} className="rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground">Paste</button>
        </div>
        <div className="text-sm"><p className="font-bold">• Important reminder:</p><p>1. Do not pay for the same link repeatedly!</p></div>
        {done && <p className="rounded-lg bg-background p-3 text-center text-sm">UTR submitted. Your deposit is being verified.</p>}
      </div>
      <footer className="fixed bottom-0 left-1/2 flex w-full max-w-md -translate-x-1/2 gap-3 bg-background p-3">
        <Link to="/" className="rounded-lg bg-muted px-6 py-3">Cancel</Link>
        <button disabled={!ok} onClick={() => setDone(true)} className="flex-1 rounded-lg bg-primary py-3 text-primary-foreground disabled:bg-secondary disabled:text-secondary-foreground">
          {ok ? "Submit" : "Submit (UTR not entered)"}
        </button>
      </footer>
    </div>
  );
}
