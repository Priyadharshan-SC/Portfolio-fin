import React, { useEffect, useState } from 'react';
import { ExternalLink, Activity } from 'lucide-react';
import { codingPlatforms, verifiedGithubLanguages } from '../data/codingProfiles';
import {
  GitHubIcon,
  LeetCodeIcon,
  CodeChefIcon,
  HackerRankIcon,
} from '../components/SocialIcons';

const PLATFORM_STYLES: Record<
  'leetcode' | 'codechef' | 'hackerrank',
  {
    accent: string;
    iconBox: string;
    icon: React.ReactNode;
  }
> = {
  leetcode: {
    accent: 'border-l-[#FFA116]',
    iconBox: 'bg-[#FFFBEB] text-[#15171C] border border-[#FDE68A]',
    icon: <LeetCodeIcon className="w-6 h-6" />,
  },
  codechef: {
    accent: 'border-l-[#D97706]',
    iconBox: 'bg-[#FEF3C7] text-[#78350F] border border-[#FCD34D]',
    icon: <CodeChefIcon className="w-6 h-6" />,
  },
  hackerrank: {
    accent: 'border-l-[#00EA64]',
    iconBox: 'bg-[#ECFDF5] text-[#15171C] border border-[#6EE7B7]',
    icon: <HackerRankIcon className="w-6 h-6" />,
  },
};

export const CodingProfiles: React.FC = () => {
  const [gh, setGh] = useState({ repos: 15, followers: 4, gists: 1, live: false });

  useEffect(() => {
    fetch('https://api.github.com/users/Priyadharshan-SC')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.public_repos === 'number') {
          setGh({
            repos: data.public_repos,
            followers: data.followers ?? 4,
            gists: data.public_gists ?? 1,
            live: true,
          });
        }
      })
      .catch(() => {});
  }, []);

  const maxCount = Math.max(...verifiedGithubLanguages.map((l) => l.count));

  return (
    <section id="coding-profiles" className="w-full py-20 sm:py-28 px-5 sm:px-10 lg:px-16">
      <div className="w-full max-w-[1440px] mx-auto">
        <div className="mb-10">
          <span className="inline-block acid-tape font-mono font-bold text-xs px-3.5 py-1 rounded-full mb-3 shadow-sm">
            CHAPTER 06 // CODING IDENTITY
          </span>
          <h2 className="font-serif font-bold text-4xl sm:text-6xl lg:text-7xl text-[#15171C]">
            Developer{' '}
            <span className="inline-block italic font-normal px-3.5 py-0.5 rounded-2xl bg-white/80 backdrop-blur-sm border border-white shadow-sm">
              Telemetry
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Dark Terminal GitHub Card */}
          <div className="lg:col-span-7 bg-[#15171C] text-white rounded-3xl p-7 sm:p-10 shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-white/15">
                <div className="flex items-center gap-3.5">
                  <span
                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: '#BAFF2D', color: '#15171C' }}
                  >
                    <GitHubIcon className="w-6 h-6" />
                  </span>
                  <div>
                    <h3 className="font-serif font-bold text-2xl sm:text-3xl text-white">
                      GitHub // Priyadharshan-SC
                    </h3>
                    <span className="font-mono text-xs sm:text-sm" style={{ color: '#BAFF2D' }}>
                      {gh.live ? '● Live Public API' : '● Public Snapshot'}
                    </span>
                  </div>
                </div>
                <a
                  href={codingPlatforms[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/30 text-xs sm:text-sm font-mono text-white hover:bg-[#BAFF2D] hover:text-[#15171C] hover:border-[#BAFF2D] transition-colors"
                >
                  <span>Visit Profile</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                {codingPlatforms[0].abstract}
              </p>

              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                  <p
                    className="font-serif font-bold text-3xl sm:text-4xl"
                    style={{ color: '#BAFF2D' }}
                  >
                    {gh.repos}
                  </p>
                  <p className="font-mono text-xs text-slate-300 mt-1">Public Repos</p>
                </div>
                <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                  <p className="font-serif font-bold text-3xl sm:text-4xl text-white">
                    {gh.followers}
                  </p>
                  <p className="font-mono text-xs text-slate-300 mt-1">Followers</p>
                </div>
                <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                  <p className="font-serif font-bold text-3xl sm:text-4xl text-white">
                    {gh.gists}
                  </p>
                  <p className="font-mono text-xs text-slate-300 mt-1">Public Gists</p>
                </div>
              </div>

              <div className="space-y-3.5 mb-7">
                <div className="flex items-center gap-2 font-mono text-xs sm:text-sm text-slate-300">
                  <Activity className="w-4 h-4" style={{ color: '#BAFF2D' }} />
                  <span>Repository Language Distribution</span>
                </div>
                {verifiedGithubLanguages.map((lang) => (
                  <div key={lang.name}>
                    <div className="flex justify-between font-mono text-xs sm:text-sm text-slate-200 mb-1.5">
                      <span>{lang.name}</span>
                      <span>{lang.count} repos</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${(lang.count / maxCount) * 100}%`,
                          backgroundColor: '#BAFF2D',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-white/15 flex flex-wrap gap-2">
              {codingPlatforms[0].focusAreas.map((r) => (
                <span
                  key={r}
                  className="font-mono text-xs sm:text-sm px-3.5 py-1.5 rounded-full bg-white/10 text-white"
                >
                  {r}
                </span>
              ))}
            </div>
          </div>

          {/* Right Branded Cards: LeetCode, CodeChef, HackerRank */}
          <div className="lg:col-span-5 space-y-5">
            {codingPlatforms.slice(1).map((cp) => {
              const style =
                PLATFORM_STYLES[cp.id as 'leetcode' | 'codechef' | 'hackerrank'];
              return (
                <div
                  key={cp.id}
                  className={`bg-white rounded-3xl p-6 sm:p-7 shadow-[0_14px_34px_rgba(4,17,31,0.12)] border border-white border-l-4 ${style.accent} hover:-translate-y-0.5 transition-all`}
                >
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${style.iconBox}`}
                      >
                        {style.icon}
                      </span>
                      <div>
                        <h3 className="font-serif font-bold text-2xl text-[#15171C] leading-none mb-1">
                          {cp.name}
                        </h3>
                        <span className="font-mono text-xs font-semibold text-[#357da8]">
                          {cp.handle}
                        </span>
                      </div>
                    </div>

                    <a
                      href={cp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#15171C] text-white hover:bg-[#BAFF2D] hover:text-[#15171C] font-mono text-xs font-bold transition-colors shrink-0"
                    >
                      <span>Profile</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <p className="text-sm text-[#4A515B] leading-relaxed mb-4">
                    {cp.abstract}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {cp.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="font-mono text-xs font-medium px-3 py-1 rounded-full bg-slate-100 text-[#15171C]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
