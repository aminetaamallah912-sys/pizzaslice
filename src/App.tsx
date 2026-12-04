import { useState } from "react";
import Kilim from "./Kilim";
import LogoMark from "./LogoMark";
import OrderBuilder from "./OrderBuilder";
import PizzaArt from "./PizzaArt";
import {
  ADDRESS,
  HOURS,
  MAPS_URL,
  PHONE,
  PHONE_RAW,
  PIZZAS,
  money,
} from "./data";

const TICKER = [
  "Dough proved overnight",
  "Order ahead on WhatsApp",
  "Boxes out the door in 12",
  "Takeout only",
  "5.0 on Google",
  "Kairouan, Mansoura",
];

const STEPS = [
  {
    n: "01",
    title: "You compose the box",
    body: "Pick a base, a size, extras. The ticket totals itself so there's no surprise at the counter.",
  },
  {
    n: "02",
    title: "We stretch and fire",
    body: "Dough from the night before, sauce cooked down in the morning, oven already hot when the message lands.",
  },
  {
    n: "03",
    title: "You collect, still steaming",
    body: "Twelve minutes, give or take. Walk in on Rue Beït Al Hekma, pay, and take the box.",
  },
];

function todayIndex() {
  const d = new Date().getDay(); // 0 Sun
  return d === 0 ? 6 : d - 1;
}

export default function App() {
  const [filter, setFilter] = useState<"all" | "veg" | "spicy">("all");
  const today = todayIndex();

  const dishes = PIZZAS.filter((p) =>
    filter === "all" ? true : filter === "veg" ? p.veg : p.spicy,
  );

  return (
    <>
      <a className="skip" href="#menu">
        Skip to the menu
      </a>

      <header className="nav">
        <div className="wrap nav-in">
          <a className="brand" href="#top" aria-label="Pizza Slice, home">
            <LogoMark className="brand-mark" />
            <span>
              Pizza Slice
              <small className="arabic">بيتزا سلايس</small>
            </span>
          </a>
          <nav className="nav-links" aria-label="Sections">
            <a href="#menu">Menu</a>
            <a href="#order">Build a box</a>
            <a href="#kitchen">Kitchen</a>
            <a href="#visit">Find us</a>
          </nav>
          <a className="nav-call" href={`tel:+${PHONE_RAW}`}>
            <PhoneIcon />
            {PHONE}
          </a>
        </div>
      </header>

      <Kilim />

      <main id="top">
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="hero-arabic arabic">
                القيروان · المنصورة · بيتزا سلايس
              </p>
              <h1 className="wordmark" aria-label="Pizza Slice">
                <span className="row" aria-hidden="true">
                  Pizza
                </span>
                <span className="row" aria-hidden="true">
                  <span className="slice">Slice</span>
                </span>
              </h1>
              <div className="hero-sub">
                <p className="lede">
                  A takeout counter on Rue Beït Al Hekma. No tables, no
                  waiting room, no shortcuts — dough proved overnight, sauce
                  cooked down that morning, boxes out the door.
                </p>
                <div className="hero-actions">
                  <a className="btn btn-solid" href="#order">
                    Build your box
                  </a>
                  <a
                    className="btn btn-ghost"
                    href={MAPS_URL}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Get directions
                  </a>
                </div>
              </div>
            </div>

            <div className="hero-stage">
              <div className="pizza-spin">
                <PizzaArt />
              </div>
              <div className="rating-stamp">
                <b>
                  5.0 <span>★★★★★</span>
                </b>
                <i>11 Google reviews</i>
              </div>
            </div>
          </div>

          <div className="wrap">
            <div className="rail">
              <div className="rail-cell">
                <b>Where</b>
                <span>Mansoura, Kairouan</span>
              </div>
              <div className="rail-cell">
                <b>How</b>
                <span>Takeout &amp; phone orders</span>
              </div>
              <div className="rail-cell">
                <b>Hours</b>
                <span>11:00 — late, daily</span>
              </div>
              <div className="rail-cell">
                <b>Call</b>
                <span>+216 56 640 791</span>
              </div>
            </div>
          </div>
        </section>

        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[0, 1].map((copy) => (
              <div className="ticker-group" key={copy}>
                {TICKER.map((t) => (
                  <span key={t}>
                    {t} <i>◆</i>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="menu" id="menu">
          <div className="wrap">
            <div className="menu-head">
              <div>
                <p className="kicker">The board</p>
                <h2 className="section-title">
                  Eight pizzas,
                  <br />
                  one oven
                </h2>
                <p>
                  Sizes are 22, 30 and 40 cm. Everything is stretched to order;
                  nothing sits under a lamp.
                </p>
              </div>
              <div className="filters" role="group" aria-label="Filter the menu">
                {(
                  [
                    ["all", "Everything"],
                    ["veg", "Vegetarian"],
                    ["spicy", "Hot"],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    className="filter"
                    aria-pressed={filter === id}
                    onClick={() => setFilter(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="menu-list">
              {dishes.map((p) => (
                <article className="dish" key={p.id}>
                  <div className="dish-name">
                    <h3>{p.name}</h3>
                    <span className="ar" lang="ar">
                      {p.ar}
                    </span>
                    {p.tag && <span className="dish-tag">{p.tag}</span>}
                    {p.veg && !p.tag && (
                      <span className="dish-tag">Veg</span>
                    )}
                  </div>
                  <p>{p.description}</p>
                  <div className="sizes">
                    {(["S", "M", "L"] as const).map((label, i) => (
                      <span key={label}>
                        <em>{label}</em>
                        <b>
                          {money(p.prices[i])}
                          <small>DT</small>
                        </b>
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="dish-note">
              <span>
                <strong>Extras:</strong> mozzarella 1.500 · merguez 3.000 ·
                olives 1.000 · harissa 0.500 · egg 1.000 · goat cheese 2.000
              </span>
              <span>Prices in Tunisian dinar · card &amp; cash at the counter</span>
            </div>
          </div>
        </section>

        <section className="order" id="order">
          <div className="wrap">
            <div className="order-head">
              <div>
                <p className="kicker">Order ahead</p>
                <h2 className="section-title">
                  Build the box
                  <br />
                  before you leave
                </h2>
              </div>
              <p>
                Compose it here, then send the ticket to the shop on WhatsApp.
                They read it, make it, and you walk in when it's ready.
              </p>
            </div>
            <OrderBuilder phone={PHONE_RAW} />
          </div>
        </section>

        <section className="process" id="kitchen">
          <div className="wrap">
            <div className="process-head">
              <div>
                <p className="kicker">In the kitchen</p>
                <h2 className="section-title">Slow dough, fast counter</h2>
              </div>
              <p className="lede" style={{ maxWidth: "30ch", fontSize: 15.5 }}>
                Small shop, short menu, one oven. That's the whole trick.
              </p>
            </div>
            <div className="steps">
              {STEPS.map((s) => (
                <div className="step" key={s.n}>
                  <span className="step-n">{s.n}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              ))}
            </div>
          </div>
          <span className="big-bg" aria-hidden="true">
            Slice
          </span>
        </section>

        <section className="visit" id="visit">
          <div className="wrap visit-grid">
            <div>
              <p className="kicker">Come by</p>
              <h2 className="section-title">Find the shop</h2>
              <address className="address">
                {ADDRESS.replace(", Tunisia", "")}
                <span className="arabic" lang="ar">
                  شارع بيت الحكمة، المنصورة، القيروان
                </span>
              </address>
              <div className="visit-actions">
                <a
                  className="btn btn-solid"
                  href={MAPS_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open in Google Maps
                </a>
                <a className="btn btn-ghost" href={`tel:+${PHONE_RAW}`}>
                  <PhoneIcon />
                  Call the shop
                </a>
              </div>

              <ol className="hours" aria-label="Opening hours">
                {HOURS.map(([day, time], i) => (
                  <li key={day} className={i === today ? "today" : undefined}>
                    <b>
                      {day}
                      {i === today ? " · today" : ""}
                    </b>
                    <span>{time}</span>
                  </li>
                ))}
              </ol>
              <p className="hours-note">
                Hours can shift with the season and the queue — call ahead for
                late orders.
              </p>
            </div>

            <div className="map-card">
              <div className="map-offline">
                <span className="map-pin" aria-hidden="true">
                  <span />
                </span>
                <b>Mansoura, Kairouan</b>
                <span>Tap below for turn-by-turn directions</span>
              </div>
              <iframe
                className="map-live"
                title="Map showing Pizza Slice on Rue Beït Al Hekma, Kairouan"
                src="https://www.google.com/maps?q=35.6633648,10.0925016&z=16&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="map-bar">
                <b>Pizza Slice · Mansoura</b>
                <a href={MAPS_URL} target="_blank" rel="noreferrer">
                  Directions ↗
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Kilim />

      <footer className="footer">
        <div className="wrap">
          <div className="footer-top">
            <div>
              <p className="footer-brand">
                Pizza
                <br />
                <span>Slice</span>
              </p>
              <p className="arabic" style={{ marginTop: 14, color: "#c8bfa9" }}>
                بيتزا سلايس — القيروان
              </p>
            </div>
            <div className="footer-contact">
              <a href={`tel:+${PHONE_RAW}`}>{PHONE}</a>
              <span>{ADDRESS}</span>
              <span>Takeout only · cash &amp; card</span>
              <span>Open daily from 11:00</span>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Pizza Slice, Kairouan</span>
            <span>
              Unofficial concept site · menu &amp; hours are samples —{" "}
              <a href={`tel:+${PHONE_RAW}`}>confirm when ordering</a>
            </span>
          </div>
        </div>
      </footer>

      <div className="mobile-bar">
        <a href={`tel:+${PHONE_RAW}`}>Call</a>
        <a className="primary" href="#order">
          Build a box
        </a>
      </div>
    </>
  );
}

function PhoneIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.6 2h3l1.6 4-2 1.4a12 12 0 0 0 5.4 5.4l1.4-2 4 1.6v3a2 2 0 0 1-2.2 2A17.4 17.4 0 0 1 4.6 4.2 2 2 0 0 1 6.6 2Z" />
    </svg>
  );
}
