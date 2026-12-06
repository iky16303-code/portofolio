import { lazy, Suspense, useEffect, useState } from 'react';
import './lanyard-upgrade.css';

const Lanyard = lazy(() => import('./components/ThreeLanyard.jsx'));

export default function App() {
  const [compact, setCompact] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 640px)').matches
  );

  useEffect(() => {
    const query = window.matchMedia('(max-width: 640px)');
    const update = () => setCompact(query.matches);
    query.addEventListener?.('change', update);
    return () => query.removeEventListener?.('change', update);
  }, []);

  return (
    <Suspense fallback={<div className="lanyard-loading">Menyiapkan kartu 3D…</div>}>
      <Lanyard
        frontImage="./card-front.svg"
        backImage="./card-back.svg"
        imageFit="contain"
        orientation="portrait"
        finish="glossy"
        cardColor="#0b1c14"
        size={compact ? 0.48 : 0.58}
        anchor="center"
        strapLength={0.76}
        strapWidth={0.78}
        strapColor="#173b29"
        metal="gold"
        gravity={1.12}
        damping={0.76}
        elasticity={0.32}
        breeze={0.012}
        interactive
        intro
      />
    </Suspense>
  );
}
