import { logoSources as logo } from "@/content/logo";
import type { ReactNode } from "react";
import type { MockupKind } from "@/content/applications";

const Logo = ({ paper }: { paper?: boolean }) => (
  <img className="mock__logo" src={paper ? logo.horizontalPaper : logo.horizontal} alt="Tensact Lab" />
);
const Lines = ({ n = 3 }: { n?: number }) => (
  <span className="mock__lines" aria-hidden="true">{Array.from({ length: n }, (_, i) => <i key={i} />)}</span>
);

const mockups: Record<MockupKind, ReactNode> = {
  website: (<div className="mock"><div className="mock__bar"><Logo /><span>Research · Projects</span></div><p className="mock__title">Research first.</p><Lines n={2} /><span className="mock__button">Read the research</span></div>),
  publication: (<div className="mock mock--page"><p className="label">Research paper</p><p className="mock__title">Paper title in plain words</p><p className="meta">Author name · Year</p><Lines n={4} /><Logo /></div>),
  documentation: (<div className="mock mock--docs"><div className="mock__side"><img src={logo.mark} alt="" /><Lines n={5} /></div><div><p className="mock__title">Getting started</p><Lines n={2} /><pre>$ install package</pre></div></div>),
  social: (<div className="mock mock--square surface--deep"><img className="mock__mark" src={logo.markPaper} alt="Tensact Lab" /><p className="mock__title">New research note.</p><p className="meta">Topic goes here</p></div>),
  slides: (<div className="mock mock--slide surface--deep"><Logo paper /><p className="mock__title">Talk title</p><p className="meta">Speaker name · Date</p></div>),
  document: (<div className="mock mock--page"><Logo /><p className="meta">Date</p><p>Dear recipient,</p><Lines n={6} /><p className="meta">Name, role</p></div>),
  announcement: (<div className="mock surface--tan"><p className="label">Announcement · Date</p><p className="mock__title">A plain headline about the work.</p><Lines n={2} /><Logo /></div>),
  certificate: (<div className="mock mock--certificate"><img className="mock__mark" src={logo.mark} alt="Tensact Lab" /><p className="label">Certificate of contribution</p><p className="mock__title">Recipient name</p><p className="meta">Contribution · Date</p></div>),
  partnership: (<div className="mock mock--partner"><div className="cobrand"><Logo /><span className="cobrand__rule" /><span className="partner-slot">Partner logo</span></div><p className="meta">Joint material</p></div>),
};

export function ApplicationShowcase({ kind, note }: { kind: MockupKind; note: string }) {
  return (
    <figure className="showcase">
      <div className="mock-stage">{mockups[kind]}</div>
      <figcaption className="meta">Demonstration. {note}</figcaption>
    </figure>
  );
}
