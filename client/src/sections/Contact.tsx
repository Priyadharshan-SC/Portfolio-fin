import React, { useState } from 'react';
import { Mail, Download, Send, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';
import {
  GitHubIcon,
  LinkedInIcon,
  LeetCodeIcon,
  CodeChefIcon,
  HackerRankIcon,
} from '../components/SocialIcons';
import { HardwareWord } from '../components/TechCollageTypography';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'info';
    text: string;
    mailtoUrl?: string;
  } | null>(null);

  const validate = () => {
    const next: { name?: string; email?: string; message?: string } = {};
    if (!formData.name.trim()) next.name = 'Name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = 'Valid email is required';
    }
    if (!formData.message.trim()) next.message = 'Message is required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setFeedback(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setFeedback({ type: 'success', text: data.message || 'Message received!' });
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error('Offline');
      }
    } catch {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      );
      setFeedback({
        type: 'info',
        text: 'Backend API is offline in static preview. Click below to open your email client:',
        mailtoUrl: `mailto:${profile.email}?subject=${subject}&body=${body}`,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="w-full py-20 sm:py-28 px-5 sm:px-10 lg:px-16">
      <div className="w-full">
        <div className="bg-white/95 rounded-3xl p-7 sm:p-10 lg:p-14 shadow-[0_24px_60px_rgba(4,17,31,0.16)] border border-white mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="inline-block acid-tape font-mono font-bold text-xs px-3.5 py-1 rounded-full mb-4 shadow-sm">
                  CHAPTER 07 // CONTACT
                </span>
                <h2 className="font-serif font-extrabold text-5xl sm:text-6xl lg:text-[72px] text-[#15171C] leading-[1.02] mb-5">
                  Have an idea?
                  <br />
                  <em className="italic font-normal text-[#357da8]">Let&apos;s engineer it.</em>
                </h2>
                <p className="text-base sm:text-lg text-[#4A515B] max-w-md leading-relaxed">
                  Open to software developer roles, AI/ML internships, and collaborative technical builds.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center justify-between p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#15171C] transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-[#357da8]" />
                    <span className="text-sm sm:text-base font-semibold text-[#15171C]">
                      {profile.email}
                    </span>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#4A515B] group-hover:text-[#15171C]" />
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <a
                    href={profile.socials[1].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#15171C] text-sm font-semibold text-[#15171C]"
                  >
                    <LinkedInIcon className="w-4 h-4 text-[#357da8]" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={profile.socials[0].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#15171C] text-sm font-semibold text-[#15171C]"
                  >
                    <GitHubIcon className="w-4 h-4 text-[#15171C]" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 p-4 rounded-2xl bg-[#15171C] text-white hover:bg-[#BAFF2D] hover:text-[#15171C] transition-colors text-sm font-semibold shadow-md"
                  >
                    <Download className="w-4 h-4" />
                    <span>Resume</span>
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <a
                    href={profile.socials[2].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#FFA116] text-xs sm:text-sm font-semibold text-[#15171C] transition-colors"
                  >
                    <LeetCodeIcon className="w-4 h-4" />
                    <span>LeetCode</span>
                  </a>
                  <a
                    href={profile.socials[3].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#D97706] text-xs sm:text-sm font-semibold text-[#15171C] transition-colors"
                  >
                    <CodeChefIcon className="w-4 h-4" />
                    <span>CodeChef</span>
                  </a>
                  <a
                    href={profile.socials[4].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#00EA64] text-xs sm:text-sm font-semibold text-[#15171C] transition-colors"
                  >
                    <HackerRankIcon className="w-4 h-4" />
                    <span>HackerRank</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-5"
              >
                {feedback?.type === 'success' && (
                  <div className="p-4 rounded-xl acid-tape text-sm font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{feedback.text}</span>
                  </div>
                )}

                {feedback?.type === 'info' && (
                  <div className="p-4 rounded-xl bg-white border border-slate-300 text-sm text-[#15171C] space-y-2.5">
                    <p>{feedback.text}</p>
                    {feedback.mailtoUrl && (
                      <a
                        href={feedback.mailtoUrl}
                        className="inline-flex items-center gap-2 bg-[#15171C] text-white px-5 py-2.5 rounded-full font-semibold text-xs sm:text-sm"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Open Email Client</span>
                      </a>
                    )}
                  </div>
                )}

                <div>
                  <label htmlFor="c-name" className="block font-mono text-xs uppercase font-bold text-[#4A515B] mb-1.5">
                    Name *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Priyadharshan"
                    className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-300 text-base text-[#15171C] focus:outline-none focus:border-[#15171C]"
                  />
                  {errors.name && <p className="text-red-600 text-xs sm:text-sm mt-1 font-mono">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="c-email" className="block font-mono text-xs uppercase font-bold text-[#4A515B] mb-1.5">
                    Email *
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@domain.com"
                    className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-300 text-base text-[#15171C] focus:outline-none focus:border-[#15171C]"
                  />
                  {errors.email && <p className="text-red-600 text-xs sm:text-sm mt-1 font-mono">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="c-msg" className="block font-mono text-xs uppercase font-bold text-[#4A515B] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Tell me what we can build together..."
                    className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-300 text-base text-[#15171C] focus:outline-none focus:border-[#15171C] resize-none"
                  />
                  {errors.message && <p className="text-red-600 text-xs sm:text-sm mt-1 font-mono">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#15171C] text-white font-semibold text-base py-4 px-6 rounded-full hover:bg-[#BAFF2D] hover:text-[#15171C] transition-colors shadow-lg disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>{loading ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="text-center space-y-5">
          <div className="inline-block">
            <HardwareWord word="INNOVATE" size="footer" />
          </div>
          <p className="font-serif italic font-bold text-4xl sm:text-5xl lg:text-6xl text-white drop-shadow-sm">
            {profile.closingMotto}
          </p>
        </div>
      </div>
    </section>
  );
};
