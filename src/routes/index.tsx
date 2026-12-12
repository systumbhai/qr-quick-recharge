import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Deposit" }, { name: "description", content: "Recharge your wallet" }] }),
  component: Deposit,
});

const methods = ["UPI-QR", "Innate UPI-QR", "PAYTM-UPI", "UPI-QR PAY", "USDT-TRC20", "USDT-BEP20", "ARPay"];
const amounts = [100, 300, 500, 1000, 2000, 3000];
const fmt = (n: number) => (n >= 1000 ? `${n / 1000}K` : String(n));

function Deposit() {
  const [method, setMethod] = useState(0);
  const [amount, setAmount] = useState(300);
  return (
    <div className="mx-auto min-h-screen max-w-md bg-muted pb-28">
      <header className="sticky top-0 z-10 grid grid-cols-3 items-center bg-background px-4 py-4">
        <span className="text-2xl">‹</span>
        <h1 className="text-center text-xl">Deposit</h1>
        <span className="text-right text-sm">Deposit history</span>
      </header>
      <div className="space-y-4 p-3">
        <div className="rounded-2xl bg-primary p-5 text-primary-foreground">
          <p className="text-sm">💳 Balance</p>
          <p className="mt-2 text-3xl font-bold">₹1.79 ⟳</p>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {methods.map((m, i) => (
            <button key={m} onClick={() => setMethod(i)}
              className={`rounded-lg p-2 text-xs ${i === method ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground"}`}>
              <div className="mb-1 text-2xl">{i < 4 ? "▦" : i < 6 ? "₮" : "Ⓐ"}</div>{m}
            </button>
          ))}
        </div>
        <div className="flex items-center justify-between rounded-xl bg-accent p-4">
          <div><p className="text-xs text-muted-foreground">Deposit channel</p><p className="font-bold">Smart pick</p></div>
          <span className="rounded-full bg-background px-3 py-1 text-xs text-primary">✓ Auto-assigned</span>
        </div>
        <div className="rounded-xl bg-background p-4">
          <h2 className="mb-3 text-lg font-bold">Deposit amount</h2>
          <div className="grid grid-cols-3 gap-2">
            {amounts.map((a) => (
              <button key={a} onClick={() => setAmount(a)}
                className={`rounded-md border py-2 ${a === amount ? "bg-primary text-primary-foreground" : "text-primary"}`}>₹ {fmt(a)}</button>
            ))}
          </div>
          <input type="number" value={amount || ""} onChange={(e) => setAmount(Number(e.target.value))}
            className="mt-3 w-full rounded-full bg-muted px-4 py-3 text-primary outline-hidden" placeholder="₹ Enter amount" />
        </div>
        <div className="rounded-xl bg-background p-4">
          <h2 className="mb-3 text-lg font-bold">Recharge instructions</h2>
          <ul className="space-y-2 rounded-lg border p-3 text-sm text-muted-foreground">
            <li>◆ If the transfer time is up, please fill out the deposit form again.</li>
            <li>◆ The transfer amount must match the order you created, otherwise the money cannot be credited successfully.</li>
            <li>◆ If you transfer the wrong amount, we will not be responsible for the lost amount!</li>
            <li>◆ Note: do not cancel the deposit order after the money has been transferred.</li>
          </ul>
        </div>
      </div>
      <footer className="fixed bottom-0 left-1/2 flex w-full max-w-md -translate-x-1/2 items-center justify-between bg-background p-3">
        <div className="text-sm"><p>Recharge Method · {methods[method]}</p><p className="font-semibold text-primary">Channel · Smart pick</p></div>
        <Link to="/pay" search={{ amount }} disabled={amount < 100}
          className="rounded-lg bg-primary px-4 py-3 text-primary-foreground">Deposit ₹{amount.toFixed(2)}</Link>
      </footer>
    </div>
  );
}
