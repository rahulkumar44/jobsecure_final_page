import React, { useState } from "react";
import {
  ArrowRight, BadgeCheck, Check, ChevronDown, Clock, FileText, Linkedin,
  Menu, MessageCircle, Mic, Phone, Search, ShieldCheck, Sparkles, Target, Users, X,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import planningImage from "./assets/trust-img.jpg";
import candidateOne from "./assets/t1.webp";
import candidateTwo from "./assets/t2.webp";
import candidateThree from "./assets/t3.webp";
import AdminDashboard from "./admin/AdminDashboard";

const packages = [
  { name: "Starter", price: "₹499", purpose: "A clear foundation for your job search", link: "https://payments.cashfree.com/forms/jobsecure", items: ["ATS-friendly resume rewrite", "LinkedIn headline and About refresh", "Role-targeting checklist", "7-day job-search action plan", "Career playbook access"] },
  { name: "Job Ready", price: "₹999", purpose: "The complete profile-and-interview sprint", link: "https://payments.cashfree.com/forms/jobsecure-pro", popular: true, items: ["Everything in Starter", "Premium resume in two formats", "Full LinkedIn profile optimisation", "Interview preparation material", "One revision round", "Priority WhatsApp support"] },
  { name: "Career Partner", price: "₹1,999", purpose: "Focused, personal support over 90 days", link: "https://payments.cashfree.com/forms/jobsecure-premium", items: ["Everything in Job Ready", "1:1 career strategy call", "Mock interview preparation", "Weekly job-search checkpoints", "Role-specific application strategy", "Phone and WhatsApp support"] },
];

const steps = [
  ["01", "Choose your starting point", "Pick a package, complete your secure checkout, and tell us the role you want next."],
  ["02", "Share your career story", "Send your current resume and details. We identify the strengths worth leading with."],
  ["03", "Build your job-ready profile", "Get practical improvements to your resume, LinkedIn, and application approach."],
  ["04", "Apply with a plan", "Use your roadmap, preparation material, and support to keep your search moving."],
];

const faqs = [
  ["Is JobSecure a job portal?", "No. Job portals list jobs. JobSecure helps you prepare a stronger profile, target roles more clearly, and approach applications and interviews with practical support."],
  ["Can you guarantee me a job or interview?", "No genuine career service can guarantee a job offer. We promise the specific deliverables in your package and focused support to help you present yourself better."],
  ["Who is this for?", "It is designed for freshers, career returners, and early-career professionals who need stronger job-search materials and a clearer plan."],
  ["How do I get started after payment?", "After checkout, you share your current resume and goals. We will guide you through the next information needed for your selected package."],
  ["Can I ask questions before choosing a package?", "Yes. Use the WhatsApp button or request a callback below. We can help you choose the package that fits your current stage."],
];

function PackageCard({ plan }) {
  return (
    <article className={"package-card " + (plan.popular ? "package-card--popular" : "")}>
      {plan.popular && <span className="popular">Most chosen</span>}
      <p className="kicker">{plan.name}</p>
      <h3>{plan.purpose}</h3>
      <p className="package-price">{plan.price}<small>one-time</small></p>
      <a className="button package-button" href={plan.link} target="_blank" rel="noreferrer">Choose {plan.name}<ArrowRight size={17} /></a>
      <p className="included-label">What’s included</p>
      <ul>{plan.items.map((item) => <li key={item}><Check size={17} />{item}</li>)}</ul>
    </article>
  );
}

function EnquiryForm() {
  const [state, setState] = useState("idle");
  const [message, setMessage] = useState("");
  async function handleSubmit(event) {
    event.preventDefault();
    setState("sending");
    setMessage("");
    const form = event.currentTarget;
    try {
      const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:4000";
      const payload = Object.fromEntries(new FormData(form));
      const response = await fetch(apiUrl + "/enroll", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!response.ok) throw new Error("We could not send your request. Please use WhatsApp instead.");
      form.reset();
      setState("sent");
      setMessage("Thank you — we’ll contact you shortly.");
    } catch (error) {
      setState("idle");
      setMessage(error.message);
    }
  }
  return (
    <form className="enquiry-card" onSubmit={handleSubmit}>
      <p className="form-kicker"><Sparkles size={17} />Free package guidance</p>
      <h2>Not sure where to begin?</h2>
      <p>Tell us your current stage and we’ll help you choose a practical next step.</p>
      <label>Full name<input required minLength="3" name="full_name" placeholder="Your name" /></label>
      <label>Email address<input required type="email" name="email" placeholder="you@example.com" /></label>
      <label>WhatsApp number<input required name="phone" inputMode="numeric" pattern="[0-9]{10}" placeholder="10-digit mobile number" /></label>
      <label>Support package<select name="selected_package" defaultValue="Not sure yet"><option>Not sure yet</option>{packages.map((plan) => <option key={plan.name}>{plan.name}</option>)}</select></label>
      <label className="consent"><input required name="consent" type="checkbox" value="yes" />I agree that JobSecure may use these details to respond to my request.</label>
      <button className="button form-button" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Request a callback"}<ArrowRight size={17} /></button>
      {message && <p className={state === "sent" ? "form-message success" : "form-message error"}>{message}</p>}
    </form>
  );
}

export default function App() {
  if (window.location.pathname === "/admin" || window.location.hash === "#admin") return <AdminDashboard />;
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <div className="site">
      <header className="nav">
        <a className="brand" href="#top" aria-label="JobSecure home"><span>J</span>JobSecure</a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Primary navigation">
          <a href="#difference" onClick={closeMenu}>Why us</a><a href="#process" onClick={closeMenu}>How it works</a><a href="#packages" onClick={closeMenu}>Packages</a><a href="#faq" onClick={closeMenu}>FAQs</a><a className="nav-button" href="#packages" onClick={closeMenu}>Get job ready</a>
        </nav>
        <button className="menu-toggle" type="button" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </header>
      <main id="top">
        <section className="hero">
          <div className="hero-copy hero-copy--animated">
            <p className="eyebrow"><BadgeCheck size={16} />Career support for your next role</p>
            <h1>Your next job search deserves more than another application.</h1>
            <p className="hero-text">JobSecure helps you turn your experience into a focused resume, a stronger LinkedIn presence, and a practical plan for applying and preparing.</p>
            <div className="hero-actions"><a className="button" href="#packages">Explore packages<ArrowRight size={18} /></a><a className="quiet-link" href="#process">How support works<ChevronDown size={17} /></a></div>
            <div className="hero-proof"><span><ShieldCheck />Secure checkout</span><span><MessageCircle />Human support</span><span><Target />Role-focused guidance</span></div>
          </div>
          <div className="hero-media hero-media--animated">
            <div className="hero-shape" /><img className="hero-person" src={candidateThree} alt="Indian job seeker preparing for her next career opportunity" />
            <div className="readiness-card"><div><Sparkles size={19} /><span>Job-readiness plan</span></div><strong>Profile → strategy → confidence</strong><p>Built around the role you want next.</p></div>
            <div className="support-chip"><MessageCircle size={18} /><span>Guidance when you need it</span></div>
          </div>
        </section>
        <section className="portal-strip"><div><Search size={22} /><p><strong>A job portal shows opportunities.</strong><br />JobSecure helps you become ready for them.</p></div><a href="#difference">See the difference<ArrowRight size={17} /></a></section>
        <section className="section difference-section" id="difference">
          <div className="section-heading"><p className="kicker">A more personal kind of support</p><h2>Tools are useful. A plan built around you is better.</h2><p>We pair practical career materials with a clear job-search process. You always know what to improve, what to apply for, and what to prepare next.</p></div>
          <div className="difference-grid">
            <article className="difference-card"><div className="icon-box"><FileText /></div><h3>Role-first resume work</h3><p>Your experience is shaped around the roles you want—not a generic template.</p></article>
            <article className="difference-card"><div className="icon-box"><Linkedin /></div><h3>Better online presence</h3><p>Make your LinkedIn profile clearer, more discoverable, and easier for recruiters to understand.</p></article>
            <article className="difference-card"><div className="icon-box"><Search /></div><h3>A calmer search strategy</h3><p>Replace scattered applications with simple targets, checklists, and next actions.</p></article>
            <article className="difference-card"><div className="icon-box"><Mic /></div><h3>Interview confidence</h3><p>Prepare your stories, common HR questions, and the conversations that matter most.</p></article>
          </div>
        </section>
        <section className="human-section">
          <div className="human-collage" aria-label="Job seekers from different career paths">
            <img className="collage-main" src={planningImage} alt="Professionals planning their work" /><img className="collage-one" src={candidateOne} alt="Job seeker building their career" /><img className="collage-two" src={candidateTwo} alt="Early-career professional" />
          </div>
          <div className="human-copy"><p className="kicker">Made for real career journeys</p><h2>Different starting points. One clearer next step.</h2><p>Whether you are applying for your first role, returning after a break, or trying to move into a better opportunity, your profile and plan need to reflect where you are now.</p><div className="audience-list"><p><Check />Freshers building their first professional profile</p><p><Check />Early-career professionals ready for a stronger role</p><p><Check />Career returners who need a confident re-entry plan</p></div><a className="text-arrow" href="#contact">Talk through your situation<ArrowRight size={17} /></a></div>
        </section>
        <section className="section process-section" id="process">
          <div className="section-heading centered"><p className="kicker">Simple from the first step</p><h2>A job-ready process you can actually follow.</h2></div>
          <div className="process-grid">{steps.map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
        </section>
        <section className="support-band"><div><p className="kicker">What makes the support useful</p><h2>Clear deliverables. Practical help. No empty promises.</h2></div><div className="support-points"><p><Clock />A clear next step after enrolment</p><p><Users />Human guidance when you have questions</p><p><ShieldCheck />Transparent package inclusions</p></div></section>
        <section className="section packages-section" id="packages">
          <div className="section-heading centered"><p className="kicker">Choose your support level</p><h2>Start small, or get a career partner by your side.</h2><p>Every package is designed for a different level of support. Choose the one that matches your current stage.</p></div>
          <div className="packages-grid">{packages.map((plan) => <PackageCard key={plan.name} plan={plan} />)}</div>
          <p className="package-disclaimer"><ShieldCheck size={17} />We do not promise jobs or interview calls. We promise the clear, focused support listed in your package.</p>
        </section>
        <section className="section faq-section" id="faq">
          <div className="faq-intro"><p className="kicker">Questions, answered clearly</p><h2>Before you invest in your next step.</h2><p>Good career support should feel transparent. If you still have questions, we are one message away.</p><a className="whatsapp-link" href="https://wa.me/918892747258" target="_blank" rel="noreferrer"><MessageCircle size={20} />Chat on WhatsApp</a></div>
          <div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={19} /></summary><p>{answer}</p></details>)}</div>
        </section>
        <section className="contact-section" id="contact">
          <div className="contact-copy"><p className="kicker">Let’s make this easier</p><h2>Ready to give your job search a stronger direction?</h2><p>Choose a package when you are ready, or ask for help deciding. A stronger next move starts with an honest plan.</p><div className="contact-actions"><a className="call-link" href="tel:8892747258"><Phone size={18} />Call 8892747258</a><a className="text-arrow" href="#packages">View package details<ArrowRight size={17} /></a></div></div>
          <EnquiryForm />
        </section>
      </main>
      <footer><div><a className="brand" href="#top"><span>J</span>JobSecure</a><p>Practical job-readiness and career support for your next opportunity.</p></div><div className="footer-links"><a href="#difference">Why JobSecure</a><a href="#packages">Packages</a><a href="#faq">FAQs</a><a href="#contact">Contact</a></div><p className="copyright">© {new Date().getFullYear()} JobSecure. All rights reserved.</p></footer>
      <div className="mobile-contact-bar" aria-label="Quick contact options">
        <a className="mobile-call" href="tel:8892747258"><Phone size={19} /><span>Call now</span></a>
        <a className="mobile-whatsapp" href="https://wa.me/918892747258" target="_blank" rel="noreferrer"><FaWhatsapp size={20} /><span>WhatsApp</span></a>
      </div>
    </div>
  );
}
