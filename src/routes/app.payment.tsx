import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ModuleHeader, Panel, VulnNote, FixNote } from "@/components/demo-ui";
import { CreditCard, Lock } from "lucide-react";

export const Route = createFileRoute("/app/payment")({
  head: () => ({ meta: [{ title: "Payment — Security Demo" }] }),
  component: PaymentPage,
});

function PaymentPage() {
  const [card, setCard] = useState("");
  const [amount, setAmount] = useState("49.00");
  const [status, setStatus] = useState("");
  const masked = card.replace(/\d(?=\d{4})/g, "•");

  return (
    <>
      <ModuleHeader
        title="Payment Integration"
        subtitle="Never touch raw card numbers. Tokenize at the client, send only tokens to your server, and let a PCI-DSS provider handle the rest."
      />

      <div className="grid lg:grid-cols-2 gap-6">
        <Panel title="checkout.tokenize">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const digits = card.replace(/\D/g, "");
              if (digits.length < 13) return setStatus("✗ Invalid card");
              const tok = "tok_" + crypto.randomUUID().slice(0, 16);
              setStatus(`✓ Tokenized via Stripe.js → ${tok}\n  server receives token only, never PAN`);
            }}
            className="space-y-4"
          >
            <div>
              <label className="mono text-xs text-muted-foreground">card number (test: 4242 4242 4242 4242)</label>
              <div className="mt-1 flex items-center gap-2 bg-background border border-border rounded-md px-3 py-2 focus-within:border-primary">
                <CreditCard className="w-4 h-4 text-muted-foreground" />
                <input
                  inputMode="numeric"
                  value={card}
                  onChange={(e) => setCard(e.target.value.replace(/[^\d ]/g, "").slice(0, 19))}
                  className="flex-1 bg-transparent text-sm focus:outline-none mono"
                  placeholder="4242 4242 4242 4242"
                />
                <Lock className="w-3.5 h-3.5 text-primary" />
              </div>
              {card && (
                <div className="mono text-[10px] text-muted-foreground mt-1">
                  display: {masked}
                </div>
              )}
            </div>
            <div>
              <label className="mono text-xs text-muted-foreground">amount (USD)</label>
              <input
                type="number"
                step="0.01"
                min="0.50"
                max="10000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="mt-1 w-full bg-background border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary"
              />
            </div>
            <button className="w-full bg-primary text-primary-foreground rounded-md py-2 text-sm font-medium hover:opacity-90 mono">
              pay ${amount}
            </button>
            {status && (
              <pre className="mono text-xs whitespace-pre-wrap text-primary bg-background/50 p-3 rounded border border-border">
                {status}
              </pre>
            )}
          </form>
        </Panel>

        <div className="space-y-4">
          <VulnNote title="Storing raw card data">
            Saving PAN/CVV to your DB makes you PCI-DSS scope and a target. One leak = millions in fines + brand death.
          </VulnNote>
          <VulnNote title="Insecure direct object reference (IDOR)">
            <code>/invoice/123</code> without auth check lets users iterate IDs and read others' receipts.
          </VulnNote>
          <FixNote title="Tokenize + verify + idempotency">
            Use Stripe.js / Paddle.js to tokenize client-side, verify webhook signatures, use idempotency keys to prevent double-charge, enforce TLS 1.2+ with HSTS, never log PAN.
          </FixNote>
        </div>
      </div>
    </>
  );
}
