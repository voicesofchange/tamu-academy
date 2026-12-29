import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { useAuth } from '@/lib/AuthContext';

const CONTENT = {
  heading: 'Your next learning experience starts here.',
  explore: 'Explore Courses',
  createAccount: 'Create Free Account',
  myCourses: 'Continue to My Courses',
};

export default function HomeFinalCTA() {
  const { content: c } = useTranslatedContent('home-final-cta-v2', CONTENT);
  const { isAuthenticated } = useAuth();
  // Signed-in learners continue to their courses instead of signing up.
  const paths = [
    { label: c.explore, to: '/courses', primary: true },
    isAuthenticated
      ? { label: c.myCourses, to: '/my-courses', primary: false }
      : { label: c.createAccount, to: '/register', primary: false },
  ];

  return (
    <section
      style={{
        padding: 'clamp(5rem, 10vw, 8rem) clamp(1.5rem, 6vw, 6rem)',
        textAlign: 'center',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        style={{ maxWidth: '640px', margin: '0 auto' }}
      >
        <h2 className="font-heading" style={{ color: '#f8f0df', fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', fontWeight: 400, lineHeight: 1.2, margin: '0 0 1.75rem' }}>
          {c.heading}
        </h2>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
          {paths.map(({ label, to, primary }) => (
            <Link
              key={label}
              to={to}
              className="font-body tamu-tap"
              style={{
                display: 'inline-flex', alignItems: 'center',
                color: primary ? '#24150f' : '#e8b85b',
                backgroundColor: primary ? '#e8b85b' : 'transparent',
                fontSize: 'max(0.72rem, var(--tamu-text-floor, 0px))', letterSpacing: '0.18em', textTransform: 'uppercase',
                textDecoration: 'none', fontWeight: 500,
                border: primary ? '1px solid #e8b85b' : '1px solid rgba(232,184,91,0.4)',
                borderRadius: '2px', padding: '0.65rem 1.3rem',
              }}
            >
              {label}
            </Link>
          ))}
        </div>
      </motion.div>
    </section>
  );
}