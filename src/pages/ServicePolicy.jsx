import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaCheckCircle, FaClipboardCheck, FaClock, FaExclamationTriangle, FaMapMarkerAlt, FaShieldAlt, FaWhatsapp } from "react-icons/fa";

const whatsapp = "https://wa.me/26771493735?text=" + encodeURIComponent("Hello Cypher Technologies, I would like a service assessment and quotation.");

const prices = [
  ["iOS Software Restore", "P250–P400", "Recovery-mode procedure, firmware download and software restoration. A restore erases the device and does not remove Activation Lock."],
  ["Restore + Account Recovery Assistance", "P450–P750", "Software restoration and guidance through Apple's official account recovery or eligible support process. Apple controls all approvals and waiting periods."],
  ["Priority Service", "+P150–P300", "Additional charge for priority scheduling and expedited technical work, subject to availability. It cannot shorten a third-party recovery waiting period."],
  ["Home / On-Site Callout", "+P200–P400", "Travel within Gaborone. The exact fee is confirmed in advance based on the location and job requirements."]
];

const steps = [
  ["Tell us what is wrong", "Share the device model, symptoms, screen messages and your location. A preliminary remote check helps us understand the request."],
  ["Receive a diagnosis quote", "If detailed testing is needed, we explain the diagnostic scope and fee before starting. Diagnosis is separate from repair."],
  ["Approve the work", "We provide findings, available options and a quotation. We do not proceed with additional work or charges without your approval."],
  ["Get a clear outcome", "We explain what was completed, what remains unresolved and whether a specialist or third-party provider is needed."]
];

const faqs = [
  ["What if you discover another fault?", "We pause, explain the additional issue and provide options. Any further diagnosis or repair requires your approval and a separate quotation."],
  ["What if Cypher Technologies cannot fix the problem?", "We will explain the limitation and, where practical, recommend a suitable specialist or official support channel. The agreed diagnostic fee and authorised work already completed remain payable."],
  ["Do I pay if the original issue is not fully resolved?", "You pay for the diagnosis and authorised work actually performed under the quotation you accepted. We do not charge for unapproved work."],
  ["Does restoring an iPhone remove Activation Lock?", "No. A restore erases the device and removes the screen passcode by erasing it, but Activation Lock can remain. The original Apple Account or an eligible official Apple resolution may still be required."],
  ["Can you guarantee Apple Account recovery?", "No. Apple controls account recovery decisions and waiting periods. We can guide you through official processes but cannot approve an account, bypass Activation Lock or accelerate Apple's review."],
  ["Will I lose my data?", "A restore erases the device. Data that is not backed up may be permanently lost. We explain the risk and obtain your consent before any erase or restore."]
];

export default function ServicePolicy() {
  useEffect(() => {
    document.title = "Service Policy & Pricing | Cypher Technologies";
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = "Read Cypher Technologies' service policy, diagnosis and repair terms, iPhone software restoration prices, call-out fees and client approval process in Gaborone and Tlokweng, Botswana.";
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = "https://cyphertech.co.zw/service-policy/";
  }, []);

  return (
    <main className="min-h-screen bg-[#05020a] text-white">
      <header className="border-b border-white/10 bg-[#05020a]/90 px-5 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link to="/" className="font-black tracking-wide text-white">CYPHER<span className="text-cyan-300">TECH</span></Link>
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-cyan-200 hover:text-white"><FaArrowLeft /> Back to website</Link>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-white/10 px-5 py-16 sm:py-24">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-6xl">
          <p className="text-xs font-black uppercase tracking-[.25em] text-cyan-300">Client information · Botswana</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight sm:text-6xl">Professional service.<br /><span className="text-cyan-300">Transparent terms.</span></h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300">We believe in honest technical assessments, clear quotations and professional service. We will explain what we can do, what needs specialist attention and what depends on a third party before you approve the work.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={whatsapp} target="_blank" rel="noreferrer" className="btn btn-primary"><FaWhatsapp /> Request an assessment</a>
            <a href="#pricing" className="btn btn-outline">View service pricing</a>
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm text-gray-400"><FaMapMarkerAlt className="text-cyan-300" /> Serving Gaborone and Tlokweng, Botswana</p>
        </div>
      </section>

      <section className="px-5 py-14">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex items-center gap-3"><FaClipboardCheck className="text-2xl text-cyan-300" /><div><p className="text-xs font-bold uppercase tracking-widest text-cyan-300">How every job works</p><h2 className="text-3xl font-black">From assessment to sign-off</h2></div></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, detail], index) => <article key={title} className="card p-5"><span className="text-sm font-black text-cyan-300">0{index + 1}</span><h3 className="mt-4 text-lg font-black">{title}</h3><p className="mt-3 text-sm leading-7 text-gray-400">{detail}</p></article>)}
          </div>
        </div>
      </section>

      <section id="pricing" className="border-y border-white/10 bg-white/[.025] px-5 py-14">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">Published service rates</p>
          <h2 className="mt-3 text-3xl font-black sm:text-4xl">Clear pricing in Botswana pula</h2>
          <p className="mt-4 max-w-3xl leading-7 text-gray-400">The following are our advertised price ranges for the listed iPhone software services. The final quotation is confirmed after the initial assessment and before work begins.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {prices.map(([name, price, detail]) => <article key={name} className="card p-6"><div className="flex flex-wrap items-start justify-between gap-3"><h3 className="max-w-[16rem] text-lg font-black">{name}</h3><span className="rounded-lg border border-cyan-300/30 bg-cyan-300/10 px-3 py-2 text-lg font-black text-cyan-200">{price}</span></div><p className="mt-4 text-sm leading-7 text-gray-400">{detail}</p></article>)}
          </div>
          <p className="mt-5 text-xs leading-6 text-gray-500">Prices are in BWP. Call-out fees depend on the destination within the service area and are agreed before travel. Parts, additional repairs and work outside the listed scope are quoted separately.</p>
        </div>
      </section>

      <section className="px-5 py-14">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">Fair service commitment</p>
            <h2 className="mt-3 text-3xl font-black">What happens if the issue cannot be fixed?</h2>
            <p className="mt-4 leading-7 text-gray-400">Sometimes an assessment reveals a separate fault, a specialist-level repair or a restriction controlled by a manufacturer or another provider. We will not pretend otherwise or carry out work you have not approved.</p>
            <div className="mt-6 rounded-2xl border border-cyan-300/20 bg-cyan-300/[.06] p-5">
              <div className="flex items-center gap-3"><FaShieldAlt className="text-xl text-cyan-300" /><h3 className="font-black">No surprise work</h3></div>
              <p className="mt-3 text-sm leading-7 text-gray-300">If the scope changes, we stop and explain the findings. You decide whether to continue, pause or seek another opinion. We only charge for the diagnosis and authorised work agreed in advance.</p>
            </div>
          </div>
          <div className="grid gap-4">
            <article className="card p-5"><h3 className="flex items-center gap-2 font-black"><FaCheckCircle className="text-cyan-300" /> Resolved</h3><p className="mt-2 text-sm leading-7 text-gray-400">The agreed service is completed and the result is explained to you.</p></article>
            <article className="card p-5"><h3 className="flex items-center gap-2 font-black"><FaExclamationTriangle className="text-amber-300" /> Partially completed</h3><p className="mt-2 text-sm leading-7 text-gray-400">We document what was completed, what remains and why. The agreed fee for authorised work performed remains payable.</p></article>
            <article className="card p-5"><h3 className="flex items-center gap-2 font-black"><FaClock className="text-cyan-300" /> Requires a specialist or third party</h3><p className="mt-2 text-sm leading-7 text-gray-400">We explain the limitation and, where practical, direct you to an appropriate specialist or official support channel.</p></article>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[.025] px-5 py-14">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">Before work starts</p>
          <h2 className="mt-3 text-3xl font-black">Client responsibilities & service terms</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {[
              ["Diagnosis is separate", "A preliminary remote check is not a full technical diagnosis. Where detailed testing is needed, we quote the diagnosis fee before starting."],
              ["Approval comes first", "We provide the findings and quotation. No additional work, parts or charges are added without your approval."],
              ["Payment covers agreed work", "The client pays the agreed diagnostic fee and authorised labour or services actually performed, even if a fault proves unrepairable or needs a specialist. Unapproved work is not charged."],
              ["Home visits are prepaid", "A home or on-site call-out fee is confirmed and paid before the technician travels. It covers the agreed travel and visit, not a guarantee of repair."],
              ["Data and backups", "Some procedures, especially iPhone restores, erase data. The client is responsible for confirming a suitable backup where possible and must consent before an erase or restore."],
              ["Ownership and access", "Clients must be authorised to request work on the device and provide relevant proof of ownership or authority when reasonably required. Never share account passwords or verification codes with the technician."],
              ["Third-party decisions", "Apple, manufacturers, networks and other providers control their own account, warranty and approval processes. We cannot guarantee or accelerate those decisions."],
              ["Changes and referrals", "If a new fault changes the scope, we pause and issue a revised quotation. We may decline work outside our capability and recommend a specialist."]
            ].map(([title, detail]) => <article key={title} className="card p-5"><h3 className="font-black text-white">{title}</h3><p className="mt-2 text-sm leading-7 text-gray-400">{detail}</p></article>)}
          </div>
        </div>
      </section>

      <section className="px-5 py-14">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">Common questions</p>
          <h2 className="mt-3 text-3xl font-black">Before you book</h2>
          <div className="mt-7 divide-y divide-white/10 border-y border-white/10">
            {faqs.map(([question, answer]) => <details key={question} className="py-5"><summary className="cursor-pointer list-none pr-6 font-bold text-white marker:hidden">{question}<span className="float-right text-cyan-300">+</span></summary><p className="mt-3 max-w-3xl text-sm leading-7 text-gray-400">{answer}</p></details>)}
          </div>
          <div className="mt-10 rounded-2xl border border-cyan-300/20 bg-[#071022] p-6 sm:p-8">
            <h2 className="text-2xl font-black">Need help with a device?</h2>
            <p className="mt-3 leading-7 text-gray-400">Send us the device model, a description of the issue and your location. We will advise on the next step and confirm any applicable assessment or call-out fee before proceeding.</p>
            <a href={whatsapp} target="_blank" rel="noreferrer" className="btn btn-primary mt-6"><FaWhatsapp /> Chat with Cypher Technologies</a>
          </div>
        </div>
      </section>
      <footer className="border-t border-white/10 px-5 py-7 text-center text-xs text-gray-500">© {new Date().getFullYear()} Cypher Technologies · <Link to="/" className="text-cyan-200 hover:underline">cyphertech.co.zw</Link></footer>
    </main>
  );
}
