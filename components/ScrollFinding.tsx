'use client';

import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { Finding } from '@/lib/data';
import PearsonAngle from './PearsonAngle';
import ChartWrapper from './ChartWrapper';

interface ScrollFindingProps {
  finding: Finding & { chapterTitle: string; chapterSlug: string };
  index: number;
}

export default function ScrollFinding({ finding, index }: ScrollFindingProps) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.25,
  });

  const variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      ref={ref}
      className="min-h-screen flex items-center bg-slate-900 border-t border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-6 py-20 w-full">
        {/* Finding number */}
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={variants}
          transition={{ duration: 0.5, delay: 0 }}
          className="mb-8"
        >
          <span className="text-teal-500 text-sm font-semibold uppercase tracking-widest">
            Finding {index + 1} · {finding.chapterTitle}
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Stat + Headline + Pearson Angle */}
          <div>
            <motion.div
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={variants}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-6"
            >
              <div className="text-7xl sm:text-8xl font-black text-white leading-none tabular-nums mb-3">
                {finding.stat}
              </div>
              <p className="text-slate-400 text-base">{finding.statLabel}</p>
            </motion.div>

            <motion.h2
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={variants}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-2xl sm:text-3xl font-bold text-white leading-snug mb-8"
            >
              {finding.headline}
            </motion.h2>

            <motion.div
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={variants}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <PearsonAngle text={finding.pearsonAngle} />
            </motion.div>
          </div>

          {/* Right: Chart or detail */}
          <motion.div
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={variants}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="bg-slate-800/60 rounded-2xl p-6 border border-slate-700"
          >
            {finding.chartData && finding.chartData.length > 0 ? (
              <>
                <p className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-4">
                  Data
                </p>
                <ChartWrapper
                  type={finding.chartType}
                  data={finding.chartData}
                  height={260}
                  color="#14b8a6"
                />
              </>
            ) : (
              <div className="flex items-center justify-center h-52">
                <p className="text-slate-500 text-sm italic">See full report for data</p>
              </div>
            )}
            <p className="text-slate-500 text-xs mt-4 leading-relaxed">{finding.detail}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
