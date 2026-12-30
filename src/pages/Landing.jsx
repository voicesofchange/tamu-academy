import React, { Suspense, lazy, useState } from 'react';
import PageMeta from '@/components/seo/PageMeta';
import TopNav from '@/components/landing/TopNav';
import HomeDiscovery from '@/components/landing/HomeDiscovery';
import HomeProofStats from '@/components/landing/HomeProofStats';
import HomeHowItWorks from '@/components/landing/HomeHowItWorks';
import GettingStartedVideos from '@/components/media/GettingStartedVideos';
import HomeLearningAreas from '@/components/landing/HomeLearningAreas';
import HomeLearnerVoices from '@/components/landing/HomeLearnerVoices';
import HomeFinalCTA from '@/components/landing/HomeFinalCTA';
import SiteFooter from '@/components/landing/SiteFooter';

// Temporary public front door. While the academy and its first learning
// pathway remain in development, the root homepage renders a focused,
// editorial coming-soon surface (LaunchLanding). The original full homepage
// is preserved below and is restored by setting LAUNCH_MODE to false.
// Loaded on demand so its Tamu Guide chat and markdown renderer stay out of
// the main bundle while LAUNCH_MODE is off.
const LaunchLanding = lazy(() => import('@/components/landing/LaunchLanding'));
import { LAUNCH_MODE } from '@/lib/site-mode';

export default function Landing() {
  // The learning-area filter is shared by the course grid and the learning
  // areas section, which sets it and scrolls back to the grid.
  const [area, setArea] = useState('all');
  const showArea = (id) => {
    setArea(id);
    const grid = document.getElementById('home-courses');
    if (grid) {
      const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      grid.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
  };

  if (LAUNCH_MODE) {
    return <Suspense fallback={null}><LaunchLanding /></Suspense>;
  }

  return (
    <div
      style={{
        backgroundColor: '#24150f',
        minHeight: '100vh',
        width: '100%',
        overflowX: 'hidden',
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <PageMeta
        title="Tamu Academy | Free Online Courses"
        description="Learn freely. Think globally. Explore free, self-paced, research-informed courses in economics, sustainable development, public policy, technology, wellbeing, history and leadership, with QR-verifiable certificates."
        path="/"
      />
      <TopNav />
      <main id="tamu-main" tabIndex={-1} style={{ outline: 'none' }}>
        {/* 1. Short action hero with search, then the course grid
               with its learning-area filter, on parchment */}
        <HomeDiscovery area={area} onAreaChange={setArea} />
        {/* 2. Live figures */}
        <HomeProofStats />
        {/* 3. The four learner steps */}
        <HomeHowItWorks />
        <GettingStartedVideos />
        {/* 4. The five learning areas; each filters the grid above */}
        <HomeLearningAreas onSelect={showArea} />
        {/* 5. Learner voices, only when approved stories exist */}
        <HomeLearnerVoices />
        {/* 6. Final call to action */}
        <HomeFinalCTA />
      </main>
      <SiteFooter />
    </div>
  );
}