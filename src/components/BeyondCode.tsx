import { SectionHeading } from './ui/SectionHeading';
import Poetry from './Poetry';
import NatureGallery from './NatureGallery';
import Fireflies from './fx/Fireflies';

export default function BeyondCode() {
  return (
    <section
      id="beyond"
      aria-labelledby="beyond-title"
      className="noise relative isolate overflow-hidden border-y border-wine/30 py-24 md:py-36"
      style={{
        background:
          'radial-gradient(90% 60% at 85% 0%, rgba(143,29,44,0.35), transparent 60%), radial-gradient(70% 50% at 0% 100%, rgba(143,29,44,0.22), transparent 60%), #120A0C',
      }}
    >
      <Fireflies className="-z-10" />
      <div className="shell">
        <SectionHeading
          id="beyond-title"
          title={<>Outside <em>of</em> work</>}
          intro="Two things I care about that have nothing to do with Java: writing, and the natural world."
        />
        <Poetry />
        <NatureGallery />
      </div>
    </section>
  );
}
