import { LuBookOpenCheck, LuCheckCircle2, LuMessageCircle, LuShieldCheck } from "react-icons/lu";
import { servicePromises } from "../data/site";
import SectionTitle from "./SectionTitle";

const promiseIcons = {
  "Clear communication": LuMessageCircle,
  "Security by design": LuShieldCheck,
  "Systems your team can run": LuBookOpenCheck,
  "Honest scoping": LuCheckCircle2,
};

export default function WhyChooseUs() {
  return (
    <section className="section-shell cypher-why-section">
      <div className="mx-auto max-w-7xl px-5">
        <div className="cypher-why-intro">
          <SectionTitle
            label="WHY CYPHER TECHNOLOGIES"
            title="The difference is in how we work."
            copy="Good technology is only part of the answer. The way we plan, build, secure and support it matters just as much."
          />
          <p className="cypher-why-aside">BUILT ON STANDARDS.<br />MEASURED BY RESULTS.</p>
        </div>

        <div className="cypher-why-stack">
          {servicePromises.map(([title, copy], index) => {
            const Icon = promiseIcons[title] || LuCheckCircle2;
            return (
              <article
                key={title}
                className="cypher-why-card"
                style={{ "--why-index": index }}
              >
                <div className="cypher-why-card-topline">
                  <span>CY / 0{index + 1}</span>
                  <span>WHY CHOOSE CYPHER</span>
                </div>
                <div className="cypher-why-card-content">
                  <div className="cypher-why-number">0{index + 1}</div>
                  <div className="cypher-why-copy">
                    <span className="cypher-why-icon"><Icon /></span>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </div>
                  <span className="cypher-why-arrow" aria-hidden="true">↗</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
