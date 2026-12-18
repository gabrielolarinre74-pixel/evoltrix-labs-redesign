import { useEffect, useState, useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  ConfigProvider,
  Modal,
  Segmented,
  Drawer,
  Input,
  Form,
  Button,
} from "antd";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  ArrowRight,
  Plus,
  Minus,
  Menu,
  Package,
  Check,
  RotateCcw,
  FileText,
  CircleCheck,
  ChevronDown,
  MapPin,
  BriefcaseBusiness,
} from "lucide-react";
import { clients, jobs, services, processSteps } from "./content";
import "./style.css";
import { ServiceIcon } from "./ServiceIcon";

const nav = [
  ["Services", "services"],
  ["Clients", "work"],
  ["Process", "process"],
  ["About", "about"],
  ["Careers", "careers"],
];
const Brand = () => (
  <a href="#home" className="brand">
    <img src="./mark.svg" width="33" height="33" alt="" />
    Evoltrix Labs
  </a>
);
const Label = ({ children }: { children: string }) => (
  <div className="label">{children}</div>
);
const Start = () => (
  <a href="#contact" className="pill">
    Start a project <ArrowUpRight />
  </a>
);
function Header({ page }: { page: string }) {
  const [open, set] = useState(false);
  const links = nav.map(([name, id]) => (
    <a
      key={id}
      href={"#" + id}
      onClick={() => set(false)}
      aria-current={page === id ? "page" : undefined}
    >
      {name}
    </a>
  ));
  return (
    <header>
      <div className="bar wrap">
        <Brand />
        <nav>{links}</nav>
        <a className="talk" href="#contact">
          Let’s talk <ArrowUpRight />
        </a>
        <button
          className="hamburger"
          aria-label="Open menu"
          onClick={() => set(true)}
        >
          <Menu />
        </button>
      </div>
      <Drawer
        placement="top"
        size="auto"
        title={
          <div onClick={() => set(false)}>
            <Brand />
          </div>
        }
        open={open}
        onClose={() => set(false)}
      >
        <nav className="menu" onClick={() => set(false)}>
          {links}
          <a href="#contact">Contact</a>
        </nav>
      </Drawer>
    </header>
  );
}

function Clients() {
  const [all, show] = useState(false);
  return (
    <section className="clients wrap" id="work">
      <div className="clientHeading">
        <span>Our clients</span>
        <button aria-expanded={all} onClick={() => show(!all)}>
          {all ? "Show fewer" : "View all clients"} {all ? <Minus /> : <Plus />}
        </button>
      </div>
      <div className="logos">
        {clients.slice(0, all ? 11 : 6).map(([name, host], i) => (
          <a
            key={host}
            className={"company co" + i}
            href={"https://" + host}
            rel="noreferrer"
            target="_blank"
          >
            {i === 0 && <span className="squares" />}
            {i === 5 && <span className="astro">✦</span>}
            {i === 2 ? name.toUpperCase() : name}
            {i === 1 && (
              <span className="spark">
                {Array.from({ length: 6 }, (_, j) => (
                  <i
                    key={j}
                    style={{ transform: "rotate(" + j * 60 + "deg)" }}
                  />
                ))}
              </span>
            )}
          </a>
        ))}
      </div>
    </section>
  );
}

function Order() {
  const [staff, role] = useState("Customer");
  const [approved, approve] = useState(false);
  return (
    <section className="example">
      <div className="wrap duo">
        <div>
          <Label>Interactive example</Label>
          <h2>
            One order.
            <br />
            Two views.
          </h2>
          <p>
            A buyer places an order. A distributor checks it before dispatch.
            See how both teams work with the same information.
          </p>
          <p className="hint">
            {approved
              ? staff === "Staff"
                ? "Switch back to Customer to see the update."
                : "The buyer can now see that the order is ready for dispatch."
              : staff === "Staff"
                ? "Approve the order to update both views."
                : "Try the Staff view to approve the order."}
          </p>
        </div>
        <div className="demo">
          <Segmented
            block
            options={["Customer", "Staff"]}
            value={staff}
            onChange={role}
          />
          <div className="orderHead">
            <div>
              <small>{staff === "Staff" ? "Review order" : "Your order"}</small>
              <h3>#EL-2084</h3>
            </div>
            <Package size={40} strokeWidth={1.35} />
          </div>
          <div className="orderLine">
            Studio lamp <span>× 12</span>
          </div>
          <div className="orderLine">
            Desk mount <span>× 12</span>
          </div>
          <div aria-live="polite" className="state">
            {approved ? (
              <>
                <CircleCheck /> Approved for dispatch
              </>
            ) : (
              <>
                <span className="dot" /> Awaiting approval
              </>
            )}
            {approved ? (
              <button
                onClick={() => {
                  approve(false);
                  role("Customer");
                }}
              >
                <RotateCcw /> Reset
              </button>
            ) : (
              staff === "Staff" && (
                <button className="approve" onClick={() => approve(true)}>
                  Approve <Check />
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Studio() {
  const [index, select] = useState<number | null>(null);
  const [step, change] = useState(0);
  const s = index === null ? null : services[index];
  return (
    <>
      <section id="services" className="wrap duo block">
        <div>
          <Label>Services</Label>
          <h2>What we build.</h2>
          <p>
            Choose a service to explore a sample project and see what your team
            would receive.
          </p>
        </div>
        <div>
          {services.map(([title], i) => (
            <button className="row" key={title} onClick={() => select(i)}>
              <ServiceIcon index={i} />
              {title}
              <Plus />
            </button>
          ))}
        </div>
      </section>
      <Modal
        open={!!s}
        title={s?.[0]}
        onCancel={() => select(null)}
        footer={null}
        centered
        width={560}
      >
        {s && (
          <div className="details">
            <Label>Sample project</Label>
            <h3>{s[1]}</h3>
            <p>{s[2]}</p>
            <strong>What we deliver</strong>
            {s.slice(3).map((t) => (
              <div key={t}>
                <Check />
                {t}
              </div>
            ))}
            <a className="pill" onClick={() => select(null)} href="#contact">
              Discuss a project <ArrowUpRight />
            </a>
          </div>
        )}
      </Modal>
      <Order />
      <section id="process" className="wrap block duo">
        <div>
          <Label>Process</Label>
          <h2>How we work.</h2>
          <p>
            We start with your team’s day-to-day problems and stay involved
            after release.
          </p>
        </div>
        <div>
          {processSteps.map(([name, desc], i) => (
            <div key={name}>
              <button
                className="row"
                onClick={() => change(step === i ? -1 : i)}
                aria-expanded={step === i}
              >
                <small>0{i + 1}</small>
                {name}
                {step === i ? <Minus /> : <Plus />}
              </button>
              {step === i && <p className="explain">{desc}</p>}
            </div>
          ))}
        </div>
      </section>
      <section id="about" className="about">
        <div className="wrap">
          <img
            loading="lazy"
            src="./studio.webp"
            width="1672"
            height="941"
            alt="Concept illustration of a product team at work"
          />
          <div className="duo">
            <div>
              <Label>About Evoltrix</Label>
              <h2>Inside the studio.</h2>
            </div>
            <div>
              <p>
                We’re designers and engineers working together on software for
                startups and established businesses. The people who shape the
                first prototype stay close to the people who build it.
              </p>
              <p>
                We choose technology around the work, whether that means a React
                storefront, a Flutter app or a Python service running on AWS.
              </p>
              <a className="textlink" href="#careers">
                Explore careers <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>
      </section>
      <section id="contact" className="wrap duo block">
        <div>
          <Label>Contact</Label>
          <h2>
            What are you
            <br />
            working on?
          </h2>
          <p>Tell us what your team needs and who will use it.</p>
        </div>
        <Inquiry />
      </section>
    </>
  );
}

function Inquiry({ role }: { role?: string }) {
  const [sent, finish] = useState(false);
  const [sample, attach] = useState(false);
  if (sent)
    return (
      <div role="status" className="success">
        <CircleCheck size={38} />
        <h3>{role ? "Application" : "Project brief"} preview complete.</h3>
        <p>This demo hasn’t sent or saved your details.</p>
        <button
          className="textlink"
          onClick={() => {
            finish(false);
            attach(false);
          }}
        >
          Start again <RotateCcw />
        </button>
      </div>
    );
  return (
    <Form
      layout="vertical"
      requiredMark={false}
      autoComplete="off"
      onFinish={() => finish(true)}
    >
      <div className="notice">
        Design demo. Use sample details only. Nothing will be sent.
      </div>
      <div className="fields">
        <Form.Item
          name="name"
          label="Full name"
          rules={[
            { required: true, whitespace: true, message: "Enter a name." },
          ]}
        >
          <Input placeholder="Alex Chen" />
        </Form.Item>
        <Form.Item
          name="email"
          label="Email"
          rules={[
            {
              type: "email",
              required: true,
              message: "Enter a valid email address.",
            },
          ]}
        >
          <Input placeholder="alex@example.com" />
        </Form.Item>
      </div>
      {role && (
        <>
          <div className="fields">
            <Form.Item name="phone" label="Phone (optional)">
              <Input type="tel" />
            </Form.Item>
            <Form.Item name="years" label="Experience in years (optional)">
              <Input type="number" min={0} />
            </Form.Item>
          </div>
          <Form.Item
            name="portfolio"
            label="Portfolio or LinkedIn (optional)"
            rules={[{ type: "url", message: "Include https:// in your link." }]}
          >
            <Input />
          </Form.Item>
        </>
      )}
      <Form.Item
        name="notes"
        label={role ? "Note (optional)" : "Project overview"}
        rules={
          role
            ? []
            : [
                {
                  required: true,
                  whitespace: true,
                  message: "Add a little about your project.",
                },
              ]
        }
      >
        <Input.TextArea
          rows={role ? 2 : 4}
          placeholder={
            role ? "What interests you about this role?" : "We’re building…"
          }
        />
      </Form.Item>
      {role && (
        <button
          className="attach"
          type="button"
          aria-pressed={sample}
          onClick={() => attach(!sample)}
        >
          <FileText />
          {sample ? "Sample CV.pdf · Remove" : "Attach a sample résumé"}
        </button>
      )}
      <Button
        type="primary"
        htmlType="submit"
        disabled={!!role && !sample}
        shape="round"
      >
        Preview {role ? "application" : "message"} <ArrowRight size={17} />
      </Button>
    </Form>
  );
}

function Home() {
  return (
    <>
      <section className="wrap hero" id="home">
        <div className="intro">
          <Label>Software design & engineering</Label>
          <h1>
            We build digital
            <br />
            products that
            <br />
            feel effortless<span>.</span>
          </h1>
          <p>
            Evoltrix Labs is a software studio building web apps, mobile
            products and AI tools for growing businesses.
          </p>
          <div className="actions">
            <Start />
            <a href="#services" className="textlink">
              Our services <ArrowDown />
            </a>
          </div>
        </div>
        <div className="art">
          <img
            src="./monogram.webp"
            fetchPriority="high"
            alt="Sculpted letter E in crystal and vermilion glass"
            width="1374"
            height="1145"
          />
        </div>
      </section>
      <Clients />
      <Studio />
    </>
  );
}

function Careers() {
  const [filter, set] = useState("All");
  const [expanded, toggle] = useState("");
  const [role, apply] = useState("");
  const list = jobs.filter((j) => filter === "All" || j[0] === filter);
  return (
    <div className="wrap careers">
      <section className="duo careerIntro">
        <div>
          <Label>Careers</Label>
          <h1>
            Work with us<span>.</span>
          </h1>
          <p>
            Design and ship products with a small team. Own a feature, learn
            through code reviews and work directly with the people using it.
          </p>
          <a href="#openings" className="pill">
            Explore roles <ArrowDown />
          </a>
        </div>
        <img
          src="./studio.webp"
          alt="Illustrative scene of designers and developers collaborating"
        />
      </section>
      <section className="block" id="openings">
        <h2>
          Open roles
          <span className="count" aria-live="polite">
            {list.length}
          </span>
        </h2>
        <p className="notice">
          Sample listings from the studio’s careers page. Applications are
          simulated.
        </p>
        <Segmented
          value={filter}
          onChange={(v) => {
            set(v);
            toggle("");
          }}
          options={["All", "Entry", "Mid", "Senior", "Leadership"]}
        />
        {list.map(([level, title, years, detail]) => {
          const id = title + years,
            open = expanded === id;
          return (
            <article key={id} className="job">
              <button
                className="jobTitle"
                aria-expanded={open}
                onClick={() => toggle(open ? "" : id)}
              >
                <span>
                  {title}
                  <small>
                    {level} · {years} experience
                  </small>
                </span>
                <ChevronDown className={open ? "up" : ""} />
              </button>
              {open && (
                <div className="jobInfo">
                  <div>
                    <MapPin /> Remote (India) <BriefcaseBusiness /> Full-time
                  </div>
                  <p>{detail}</p>
                  <button className="pill" onClick={() => apply(title)}>
                    Apply <ArrowUpRight />
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </section>
      <Drawer
        open={!!role}
        title={role}
        size={560}
        onClose={() => apply("")}
        destroyOnHidden
      >
        {role && <Inquiry key={role} role={role} />}
      </Drawer>
    </div>
  );
}

function Privacy() {
  return (
    <article className="wrap privacy block">
      <Label>Independent concept</Label>
      <h1>
        Privacy<span>.</span>
      </h1>
      <h3>What this demo does</h3>
      <p>
        This independent design preview runs in your browser. It has no
        accounts, analytics scripts or application backend. Please use fictional
        information when trying the forms.
      </p>
      <h3>Messages and applications</h3>
      <p>
        Forms check your entries locally. The sample résumé is a visual
        placeholder. The demo cannot access files on your device, send email or
        submit a job application. Refreshing the page clears the demo state.
      </p>
      <h3>Hosting and external links</h3>
      <p>
        The host may log requests when it serves this page. External websites
        have their own privacy policies. For the live studio’s practices, see{" "}
        <a href="https://www.evoltrixlabs.com/privacy">
          Evoltrix Labs’ privacy policy
        </a>
        .
      </p>
    </article>
  );
}
function App() {
  const [page, set] = useState(location.hash.slice(1) || "home");
  useEffect(() => {
    const route = () => {
      if (location.hash !== "#main") set(location.hash.slice(1) || "home");
    };
    window.addEventListener("hashchange", route);
    return () => window.removeEventListener("hashchange", route);
  }, []);
  const careers = ["careers", "openings"].includes(page);
  useLayoutEffect(() => {
    document.title =
      "Evoltrix Labs — " +
      (careers
        ? "Careers"
        : page === "privacy"
          ? "Privacy"
          : "Product design & engineering");
    const target = document.getElementById(page);
    if (target && page !== "home") target.scrollIntoView({ block: "start" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [page, careers]);
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#1b1b1e",
          colorText: "#19191b",
          fontFamily: "Manrope, sans-serif",
          controlHeight: 48,
          borderRadius: 12,
          fontSize: 15,
        },
        components: {
          Modal: { borderRadiusLG: 24 },
          Segmented: { trackBg: "#efefef", itemSelectedColor: "#161616" },
        },
      }}
    >
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header page={page} />
      <main id="main">
        {careers ? <Careers /> : page === "privacy" ? <Privacy /> : <Home />}
      </main>
      <footer>
        <div className="wrap">
          <div>
            <Brand />
            <nav>
              {nav.map(([name, id]) => (
                <a key={id} href={"#" + id}>
                  {name}
                </a>
              ))}
              <a href="#contact">Contact</a>
            </nav>
            <button
              aria-label="Back to top"
              onClick={() => window.scrollTo(0, 0)}
            >
              <ArrowUp />
            </button>
          </div>
          <div>
            <span>
              Independent design concept ·{" "}
              <a href="https://www.evoltrixlabs.com/">Original site</a>
            </span>
            <a href="#privacy">Privacy</a>
          </div>
        </div>
      </footer>
    </ConfigProvider>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
