import { profile } from '../../data/profile';

export function Logo({ withName = true, light = false }: { withName?: boolean; light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <span
        aria-hidden="true"
        className={`grid h-10 w-10 place-items-center rounded-[10px] rounded-bl-none text-[1rem] font-extrabold ${
          light ? 'bg-white text-ink' : 'bg-ink text-white'
        }`}
      >
        {profile.initials}
      </span>
      {withName && (
        <span className={`text-[1.125rem] font-bold tracking-[-0.02em] ${light ? 'text-white' : 'text-ink'}`}>
          {profile.name}
        </span>
      )}
    </span>
  );
}
