import { profile } from '../data/profile.js';

// Red name seal (判子) — the site's logo. Text runs vertically, like a real hanko.
export default function Hanko({ big = false }) {
  return (
    <span className={`hanko${big ? ' hanko--big' : ''}`} lang="ja" aria-hidden="true">
      {profile.seal}
    </span>
  );
}
