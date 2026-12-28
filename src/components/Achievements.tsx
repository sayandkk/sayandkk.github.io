import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, BookOpen, Zap, Star, Package, Award } from 'lucide-react';

const stats = [
  { n: '10+', l: 'Projects', icon: Zap },
  // { n: '+', l: 'Repos', icon: Package },
  // { n: '12+', l: 'Technologies', icon: Star },
  { n: '2+', l: 'Hackathons', icon: Trophy },
];

const achievements = [
  {
    icon: Trophy,
    accent: 'border-amber-500/30 dark:border-yellow-500/30 bg-amber-500/5 dark:bg-yellow-500/5',
    iconBg: 'bg-amber-500/10 dark:bg-yellow-500/10 border-amber-500/20 dark:border-yellow-500/20',
    iconColor: 'text-amber-600 dark:text-yellow-400',
    dot: 'bg-amber-500 dark:bg-yellow-500',
    tag: 'Competition · 2024',
    title: 'TechPulse Hackathon — 1st Place',
    desc: 'Ranked 1st among 200+ participants. Built an innovative real-time collaboration tool, judged on technical depth, design, and business viability.',
    link: 'https://www.linkedin.com/posts/sayand-kk_techpulsehackathon-kissanx-beyond-activity-7297671539133489153-b4py/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADJGN2sBbBwyhm-sKHT4EwhkWM1ZDauh7Bg',
  },
  {
    icon: BookOpen,
    accent: 'border-cyan-500/30 bg-cyan-500/5',
    iconBg: 'bg-cyan-500/10 border-cyan-500/20',
    iconColor: 'text-cyan-600 dark:text-cyan-400',
    dot: 'bg-cyan-500',
    tag: 'Research · 2024',
    title: 'Research Publication',
    desc: 'Co-authored "EMG Signal Analysis for Muscle Activity Recognition" presented at an international medical engineering conference.',
    link: 'https://www.linkedin.com/posts/sayand-kk_research-emganalysis-machinelearning-activity-7284203505219772416--SfC?utm_source=share&utm_medium=member_desktop&rcm=ACoAADJGN2sBbBwyhm-sKHT4EwhkWM1ZDauh7Bg',
  },
  {
    icon: Award,
    accent: 'border-emerald-500/30 bg-emerald-500/5',
    iconBg: 'bg-emerald-500/10 border-emerald-500/20',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    dot: 'bg-emerald-500',
    tag: 'Internship · Feb 2024 – Feb 2025',
    title: 'Completed 1-Year Research Internship — Aster Medcity',
    desc: 'Successfully completed a full 1-year research internship at Aster Medcity, Kochi. Built an EMG-based prosthetic arm control system using machine learning to classify muscle signals for gesture recognition.',
    link: 'https://www.linkedin.com/posts/sayand-kk_emgproject-machinelearning-prostheticarm-activity-7324663646737850368-sued',
  },
];

const Achievements: React.FC = () => (
  <section id="achievements" className="py-24 px-6 border-t border-zinc-200/80 dark:border-zinc-800/80">
    <div className="max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        viewport={{ once: true }}
        className="mb-14"
      >
        <span className="section-num">05</span>
        <span className="label">Recognition</span>
        <h2 className="text-4xl md:text-5xl font-extrabold text-zinc-900 dark:text-zinc-100">
          By the<br />
          <span className="text-emerald-500 dark:text-emerald-400">Numbers.</span>
        </h2>
      </motion.div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {stats.map(({ n, l, icon: Icon }, i) => (
          <motion.div
            key={l}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.07, duration: 0.4 }}
            viewport={{ once: true }}
            className="card-dark p-5 flex flex-col gap-3 hover:border-emerald-500/50 dark:hover:border-emerald-800 transition-colors duration-200 group"
          >
            <Icon size={18} className="text-emerald-500 group-hover:scale-110 transition-transform duration-200" />
            <div>
              <div className="text-3xl font-black text-zinc-900 dark:text-zinc-100 leading-none mb-1">{n}</div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">{l}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Achievement cards */}
      <div className="grid md:grid-cols-2 gap-4">
        {achievements.map((a, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            viewport={{ once: true }}
            className={`rounded-2xl border p-6 ${a.accent} transition-all duration-200 hover:shadow-md`}
          >
            <div className="flex items-start gap-4">
              <div className={`w-11 h-11 rounded-xl border flex items-center justify-center flex-shrink-0 ${a.iconBg}`}>
                <a.icon size={20} className={a.iconColor} />
              </div>
              <div>
                <p className={`text-xs font-mono font-semibold mb-2 flex items-center gap-2 ${a.iconColor}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${a.dot}`} />
                  {a.tag}
                </p>
                <h3 className="font-bold text-zinc-900 dark:text-zinc-100 mb-2 text-sm">{a.title}</h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mb-3">{a.desc}</p>
                {a.link && (
                  <a
                    href={a.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-xs font-semibold flex items-center gap-1 hover:underline ${a.iconColor}`}
                  >
                    View Post ↗
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Achievements;
