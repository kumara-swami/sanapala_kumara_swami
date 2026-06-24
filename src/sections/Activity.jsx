import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import sharedStyles from '../styles/Shared.module.css';
import styles from './Activity.module.css';

function generateContributions() {
  const weeks = 52;
  const days = 7;
  const data = [];
  for (let w = 0; w < weeks; w++) {
    const week = [];
    for (let d = 0; d < days; d++) {
      const isWeekday = d >= 1 && d <= 5;
      const random = Math.random();
      let level;
      if (isWeekday) {
        if (random < 0.12) level = 0;
        else if (random < 0.3) level = 1;
        else if (random < 0.55) level = 2;
        else if (random < 0.8) level = 3;
        else level = 4;
      } else {
        if (random < 0.35) level = 0;
        else if (random < 0.6) level = 1;
        else if (random < 0.8) level = 2;
        else level = 3;
      }
      week.push(level);
    }
    data.push(week);
  }
  return data;
}

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function Activity() {
  const contributions = useMemo(() => generateContributions(), []);
  const totalContributions = useMemo(() => {
    return contributions.flat().reduce((sum, level) => sum + level * 2, 0);
  }, [contributions]);

  return (
    <section className={styles.activitySection}>
      <div className={sharedStyles.sectionContainer}>
        <AnimatedSection>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className={`${sharedStyles.sectionTitle} mb-2`}>Engineering Activity</h2>
              <p className={sharedStyles.sectionDescription}>
                {totalContributions} contributions in the last year
              </p>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className={`${sharedStyles.premiumCard} p-5 sm:p-8 overflow-x-auto`}>
            <div className="flex mb-2 ml-8 min-w-[700px]">
              {months.map((month) => (
                <span key={month} className="text-[10px] text-text-subtle font-mono" style={{ width: `${100 / 12}%` }}>
                  {month}
                </span>
              ))}
            </div>

            <div className="flex gap-0 min-w-[700px]">
              <div className="flex flex-col gap-[3px] mr-2 shrink-0">
                {['', 'Mon', '', 'Wed', '', 'Fri', ''].map((label, i) => (
                  <span key={i} className="text-[10px] text-text-subtle font-mono h-[12px] leading-[12px]">
                    {label}
                  </span>
                ))}
              </div>

              <div className="flex gap-[3px] flex-1">
                {contributions.map((week, wi) => (
                  <div key={wi} className="flex flex-col gap-[3px]">
                    {week.map((level, di) => (
                      <motion.div
                        key={`${wi}-${di}`}
                        className={`w-[12px] h-[12px] rounded-[3px] ${styles['contrib' + level]} cursor-default`}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: (wi * 7 + di) * 0.0006, duration: 0.15 }}
                        whileHover={{ scale: 1.6, borderRadius: '4px' }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-1.5 mt-5 min-w-[700px]">
              <span className="text-[11px] text-text-muted mr-1">Less</span>
              {[0, 1, 2, 3, 4].map((level) => (
                <div key={level} className={`w-[12px] h-[12px] rounded-[3px] ${styles['contrib' + level]}`} />
              ))}
              <span className="text-[11px] text-text-muted ml-1">More</span>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
