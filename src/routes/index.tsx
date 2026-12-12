import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import upi from "@/assets/upi.svg.asset.json";
import paytm from "@/assets/paytm.svg.asset.json";
import tether from "@/assets/tether.svg.asset.json";
import binance from "@/assets/binance.svg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Deposit" }, { name: "description", content: "Recharge your wallet" }] }),
  component: Deposit,
});

function QrGlyph() {
  return (
    <svg viewBox="0 0 7 7" className="h-6 w-6" shapeRendering="crispEdges">
      {[0,1,2,3,4,5,6].flatMap((y) => [0,1,2,3,4,5,6].map((x) => ((x * 3 + y * 5 + x * y) % 3 === 0 || (x < 2 && y < 2) || (x > 4 && y < 2) || (x < 2 && y > 4)) ? <rect key={`${x}${y}`} x={x} y={y} width="1" height="1" fill="currentColor" /> : null))}
    </svg>
  );
}
const UpiIcon = () => (<div className="flex flex-col items-center text-foreground"><img src={upi.url} alt="" className="h-4" /><QrGlyph /></div>);
const PaytmIcon = () => (<div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-foreground/70 bg-background"><img src={paytm.url} alt="" className="w-8" /></div>);
const Usdt = ({ chain }: { chain: string }) => (
  <div className="relative h-10 w-10 rounded-full bg-background">
    <img src={tether.url} alt="" className="h-10 w-10" />
    <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-foreground">
      {chain === "bep" ? <img src={binance.url} alt="" className="h-3 w-3" /> : <span className="text-[9px] text-destructive">▼</span>}
    </span>
  </div>
);
const ArIcon = () => <span className="text-3xl font-black text-primary">◭</span>;

const methods: { name: string; icon: ReactNode; bonus?: boolean }[] = [
  { name: "UPI-QR", icon: <UpiIcon /> },
  { name: "Innate UPI-QR", icon: <UpiIcon /> },
  { name: "PAYTM-UPI", icon: <PaytmIcon /> },
  { name: "UPI-QR PAY", icon: <UpiIcon /> },
  { name: "USDT-TRC20", icon: <Usdt chain="trc" />, bonus: true },
  { name: "USDT-BEP20", icon: <Usdt chain="bep" />, bonus: true },
  { name: "ARPay", icon: <ArIcon />, bonus: true },
];
const amounts = [100, 300, 500, 1000, 2000, 3000];
const fmt = (n: number) => (n >= 1000 ? `${n / 1000}K` : String(n));

function Deposit() {
  const [method, setMethod] = useState(0);
  const [amount, setAmount] = useState(300);
  return (
    <div className="mx-auto min-h-screen max-w-md bg-muted pb-28">
      <header className="sticky top-0 z-10 grid grid-cols-[1fr_auto_1fr] items-center bg-background px-4 py-4">
        <span className="text-2xl leading-none">‹</span>
        <h1 className="text-xl">Deposit</h1>
        <span className="text-right text-sm">Deposit history</span>
      </header>
      <div className="space-y-3 p-3">
        <div className="relative h-40 overflow-hidden rounded-2xl bg-primary p-5 text-primary-foreground">
          <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-primary-foreground/10" />
          <p className="flex items-center gap-2 text-base"><span className="inline-block h-3 w-4 rounded-sm bg-chart-1" />Balance</p>
          <p className="mt-2 text-3xl font-bold">₹1.79 <span className="text-xl font-normal">⟳</span></p>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {methods.map((m, i) => (
            <button key={m.name} onClick={() => setMethod(i)}
              className={`relative flex h-[120px] flex-col items-center justify-center gap-2 overflow-hidden rounded-lg text-[13px] ${i === method ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground"}`}>
              {m.bonus && <span className="absolute right-0 top-0 rounded-bl-lg bg-destructive px-1.5 py-1 text-[10px] leading-tight text-destructive-foreground">🎁<br />+2%</span>}
              {m.icon}<span>{m.name}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-primary/20 bg-accent p-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-xl text-primary-foreground">✦</span>
          <div className="min-w-0 flex-1"><p className="text-sm text-muted-foreground">Deposit channel</p><p className="text-lg font-bold">Smart pick</p></div>
          <span className="rounded-full bg-primary/15 px-3 py-1 text-sm font-semibold text-primary">✓ Auto-assigned</span>
        </div>
        <div className="rounded-xl bg-background p-4">
          <h2 className="mb-4 flex items-center gap-3 text-xl font-bold"><span className="text-2xl text-primary">👛</span>Deposit amount</h2>
          <div className="grid grid-cols-3 gap-2">
            {amounts.map((a) => (
              <button key={a} onClick={() => setAmount(a)}
                className={`flex items-center rounded-md border px-3 py-2 text-lg ${a === amount ? "border-primary bg-primary text-primary-foreground" : "text-primary"}`}>
                <span className={a === amount ? "" : "text-muted-foreground/60"}>₹</span><span className="flex-1 text-center">{fmt(a)}</span></button>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-3 rounded-full bg-muted px-5 py-3">
            <span className="text-xl font-bold text-primary">₹</span><span className="h-6 w-px bg-border" />
            <input type="number" value={amount || ""} onChange={(e) => setAmount(Number(e.target.value))} placeholder="Please enter the amount"
              className="min-w-0 flex-1 bg-transparent text-primary outline-hidden" />
            <button onClick={() => setAmount(0)} className="flex h-6 w-6 items-center justify-center rounded-full border border-foreground/60 text-xs">✕</button>
          </div>
        </div>
        <div className="rounded-xl bg-background p-4">
          <h2 className="mb-4 flex items-center gap-3 text-xl font-bold"><span className="text-2xl">📒</span>Recharge instructions</h2>
          <ul className="space-y-3 rounded-lg border p-4 text-[15px] leading-relaxed text-muted-foreground">
            {["If the transfer time is up, please fill out the deposit form again.",
              "The transfer amount must match the order you created, otherwise the money cannot be credited successfully.",
              "If you transfer the wrong amount, our company will not be responsible for the lost amount!",
              "Note: do not cancel the deposit order after the money has been transferred."].map((t) => (
              <li key={t} className="flex gap-3"><span className="text-primary">◆</span>{t}</li>))}
          </ul>
        </div>
        <h2 className="flex items-center gap-3 px-1 text-xl font-bold"><span className="text-2xl">📄</span>Deposit history</h2>
        <div className="py-10 text-center text-muted-foreground"><div className="mb-3 text-7xl opacity-30">🧾</div>No data</div>
      </div>
      <footer className="fixed bottom-0 left-1/2 flex w-full max-w-md -translate-x-1/2 items-center justify-between bg-background p-3">
        <div className="text-[15px]"><p>Recharge Method · {methods[method]?.name}</p><p className="font-semibold text-primary">Channel · Smart pick</p></div>
        <Link to="/pay" search={{ amount }} disabled={amount < 100}
          className="rounded-lg bg-primary px-3 py-4 text-lg text-primary-foreground">Deposit ₹{amount.toFixed(2)}</Link>
      </footer>
    </div>
  );
}
