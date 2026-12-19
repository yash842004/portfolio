import { profile } from '../../data/profile';

export function Logo({ withName = true }: { withName?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <span
        aria-hidden="true"
        className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-[9px] border border-[#3A3A40] bg-card font-display text-[0.95rem] font-bold text-fg"
      >
        {profile.initials}
        <span className="absolute inset-x-0 bottom-0 h-[2px] bg-accent" />
      </span>
      {withName && (
        <span className="font-display text-[1.05rem] font-semibold tracking-tight text-fg">{profile.name}</span>
      )}
    </span>
  );
}
