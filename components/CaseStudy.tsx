"use client";
import { useRef } from "react";
import type { CaseStudyContent } from "@/lib/caseStudies";

type Props = { title: string; kind: string; url: string; image: string; tech: string[]; study: CaseStudyContent };

export default function CaseStudy({ title, kind, url, image, tech, study }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();

  const list = (items: string[]) => (
    <ul className="case-list">{items.map((i) => <li key={i}>{i}</li>)}</ul>
  );

  return (
    <>
      <button type="button" className="btn small" onClick={() => ref.current?.showModal()}>
        View Case Study
      </button>

      {/* closes with Esc, the × button, or a click outside */}
      <dialog ref={ref} className="case" aria-label={`${title} case study`} onClick={(e) => e.target === ref.current && close()}>
        <div className="case-box">
          <button type="button" className="case-close" onClick={close} aria-label="Close case study">×</button>
          <img className="case-img" src={image} alt="" />
          <div className="case-body">
            <p className="case-kind">{kind}</p>
            <h2>{title}</h2>

            {study.problem && (<section><h4>The problem</h4><p>{study.problem}</p></section>)}
            {study.contribution.length > 0 && (<section><h4>My contribution</h4>{list(study.contribution)}</section>)}
            {tech.length > 0 && (
              <section>
                <h4>Technologies</h4>
                <ul className="tags small">{tech.map((t) => <li key={t}>{t}</li>)}</ul>
              </section>
            )}
            {study.architecture.length > 0 && (
              <section>
                <h4>Architecture</h4>
                <ol className="case-flow">{study.architecture.map((a) => <li key={a}>{a}</li>)}</ol>
              </section>
            )}
            {study.results.length > 0 && (<section><h4>Results</h4>{list(study.results)}</section>)}

            <a className="btn" href={url} target="_blank" rel="noopener noreferrer">Visit live site ↗</a>
          </div>
        </div>
      </dialog>
    </>
  );
}