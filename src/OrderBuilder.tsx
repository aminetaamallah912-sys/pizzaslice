import { useMemo, useState } from "react";
import {
  EXTRAS,
  PIZZAS,
  SIZES,
  money,
  type Pizza,
  type SizeId,
} from "./data";

const SIZE_INDEX: Record<SizeId, 0 | 1 | 2> = { s: 0, m: 1, l: 2 };

type Props = { phone: string };

export default function OrderBuilder({ phone }: Props) {
  const [pizzaId, setPizzaId] = useState(PIZZAS[0].id);
  const [size, setSize] = useState<SizeId>("m");
  const [extras, setExtras] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [qty, setQty] = useState(1);
  const [copied, setCopied] = useState<"idle" | "copied" | "sent">("idle");

  const orderNo = useMemo(
    () => String(100 + Math.floor(Math.random() * 899)),
    [],
  );

  const pizza = PIZZAS.find((p) => p.id === pizzaId) as Pizza;
  const base = pizza.prices[SIZE_INDEX[size]];
  const extrasTotal = EXTRAS.filter((e) => extras.includes(e.id)).reduce(
    (sum, e) => sum + e.price,
    0,
  );
  const unit = base + extrasTotal;
  const total = unit * qty;

  const chosenExtras = EXTRAS.filter((e) => extras.includes(e.id));
  const sizeMeta = SIZES.find((s) => s.id === size)!;

  const summary = [
    `${qty} × ${pizza.name} ${sizeMeta.label} (${sizeMeta.cm} cm)`,
    ...chosenExtras.map((e) => `+ ${e.label}`),
    notes.trim() ? `Note: ${notes.trim()}` : "",
    `Total: ${money(total)} DT`,
  ]
    .filter(Boolean)
    .join("\n");

  const waHref = `https://wa.me/${phone}?text=${encodeURIComponent(
    `Pizza Slice order #${orderNo}\n${summary}\n\nName / address:`,
  )}`;

  const toggleExtra = (id: string) =>
    setExtras((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied("copied");
      window.setTimeout(() => setCopied("idle"), 2600);
    } catch {
      setCopied("idle");
    }
  };

  return (
    <div className="builder">
      <div className="panel">
        <div className="field-label">
          Base <span>Pick one, then add to it</span>
        </div>
        <div className="styles" role="group" aria-label="Choose a pizza">
          {PIZZAS.map((p) => (
            <button
              key={p.id}
              type="button"
              className="style-opt"
              aria-pressed={p.id === pizzaId}
              onClick={() => setPizzaId(p.id)}
            >
              <b>{p.name}</b>
              <i>{money(p.prices[SIZE_INDEX[size]])} DT</i>
            </button>
          ))}
        </div>

        <div className="field-label">
          Size <span>{sizeMeta.cm} cm across</span>
        </div>
        <div className="size-row" role="group" aria-label="Choose a size">
          {SIZES.map((s) => (
            <button
              key={s.id}
              type="button"
              className="size-opt"
              aria-pressed={s.id === size}
              onClick={() => setSize(s.id)}
            >
              <b>{s.label}</b>
              <small>{s.cm} cm · {money(pizza.prices[SIZE_INDEX[s.id]])} DT</small>
            </button>
          ))}
        </div>

        <div className="field-label">
          Extras <span>Optional</span>
        </div>
        <div className="extras">
          {EXTRAS.map((e) => (
            <label className="extra" key={e.id}>
              <input
                type="checkbox"
                checked={extras.includes(e.id)}
                onChange={() => toggleExtra(e.id)}
              />
              <span className="box" aria-hidden="true" />
              {e.label}
              <span className="ex-price">+{money(e.price)}</span>
            </label>
          ))}
        </div>

        <div className="field-label">
          Kitchen note &amp; quantity
        </div>
        <div className="notes-row">
          <label>
            <span className="visually-hidden">Note for the kitchen</span>
            <input
              className="notes-input"
              value={notes}
              maxLength={90}
              placeholder="Less harissa, cut in 8…"
              onChange={(e) => setNotes(e.target.value)}
            />
          </label>
          <div className="qty">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
            >
              −
            </button>
            <output aria-live="polite">{qty}</output>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => setQty((q) => Math.min(20, q + 1))}
            >
              +
            </button>
          </div>
        </div>
      </div>

      <div>
        <div className="receipt" aria-live="polite">
          <div className="receipt-top">
            <div>
              <h3>Order ticket</h3>
              <span className="ar">طلب</span>
            </div>
            <div className="receipt-no">
              No. <b>#{orderNo}</b>
              <br />
              Takeout · Kairouan
            </div>
          </div>

          <div className="lines">
            <div className="line">
              <span className="qty-x">{qty}×</span>
              <span>
                {pizza.name} · {sizeMeta.label} {sizeMeta.cm} cm
              </span>
              <span className="lead" />
              <span className="price">{money(base * qty)}</span>
            </div>
            {chosenExtras.map((e) => (
              <div className="line muted" key={e.id}>
                <span>+ {e.label}</span>
                <span className="lead" />
                <span className="price">{money(e.price * qty)}</span>
              </div>
            ))}
            {notes.trim() && (
              <div className="line muted">
                <span>Note: “{notes.trim()}”</span>
              </div>
            )}
            {chosenExtras.length === 0 && !notes.trim() && (
              <div className="line muted">
                <span>No extras. Good choice, keep it simple.</span>
              </div>
            )}
          </div>

          <div className="total">
            <span>Pay at the counter</span>
            <strong>
              {money(total)}
              <small>DT</small>
            </strong>
          </div>

          <div className="receipt-actions">
            <a
              className="btn btn-solid"
              href={waHref}
              target="_blank"
              rel="noreferrer"
              onClick={() => setCopied("sent")}
            >
              <svg
                className="wa-icon"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12.04 2a9.9 9.9 0 0 0-8.4 15.14L2 22l4.97-1.6A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 0 1 6.85 12.45l-.3.47.7 2.44-2.53-.7-.47.28a8.1 8.1 0 1 1-4.25-14.94Zm-3.2 3.9c-.2 0-.5.07-.77.36-.26.29-1 1-1 2.4s1.02 2.8 1.16 3c.14.19 1.96 3.1 4.83 4.2 2.38.94 2.87.75 3.39.7.52-.05 1.67-.68 1.9-1.34.24-.66.24-1.22.17-1.34-.07-.12-.27-.19-.56-.33-.29-.15-1.67-.83-1.93-.92-.26-.1-.45-.15-.64.14-.19.29-.74.93-.9 1.12-.17.19-.34.21-.63.07-.29-.14-1.2-.45-2.3-1.42-.85-.75-1.42-1.68-1.58-1.97-.17-.29-.02-.44.12-.59.13-.13.29-.34.44-.5.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.15-.64-1.53-.88-2.1-.23-.55-.47-.47-.64-.48h-.55Z" />
              </svg>
              Send on WhatsApp
            </a>
            <button type="button" className="btn btn-ghost" onClick={copy}>
              {copied === "copied" ? "Copied to clipboard" : "Copy the order"}
            </button>
          </div>

          <p className="receipt-fine">
            This ticket builds a message — nothing is charged online. Send it on
            WhatsApp or call{" "}
            <a href={`tel:${phone}`}>+216 56 640 791</a>. Prices are a demo menu;
            confirm when you order.
          </p>

          {copied === "sent" && <span className="stamp-sent">Sent</span>}
          {copied === "copied" && (
            <p className="receipt-status" role="status">
              ✓ Paste it into a message or read it over the phone.
            </p>
          )}
        </div>
        <p className="builder-note">
          Built for the counter: no account, no card, no queue. Compose it now,
          pay when the box is in your hand.
        </p>
      </div>
    </div>
  );
}
