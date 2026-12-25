import { profile } from '../data/profile';
import { Logo } from './ui/Logo';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-white">
      <div className="shell flex min-h-[80px] items-center justify-between gap-6 py-5 lg:min-h-[100px]">
        <a href="#top" aria-label="Back to top">
          <Logo light withName={false} />
        </a>
        <div className="text-right text-sm leading-[1.45] text-muted sm:text-base">
          <p>© {year} {profile.name}</p>
          <p>Built with React</p>
        </div>
      </div>
    </footer>
  );
}
