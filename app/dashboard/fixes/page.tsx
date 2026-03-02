'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, Wrench, Terminal, Globe, GitBranch, Zap } from 'lucide-react'

const fixes = [
  {
    id: 1,
    category: 'Install',
    icon: Terminal,
    title: 'npm install fails with peer deps',
    description: 'Getting peer dependency errors when running npm install.',
    solution: 'Run npm install --legacy-peer-deps or delete node_modules & package-lock.json then retry.',
    tags: ['npm', 'install', 'node'],
  },
  {
    id: 2,
    category: 'Local Dev',
    icon: Terminal,
    title: 'Port 3000 already in use',
    description: 'Error: listen EADDRINUSE: address already in use :::3000',
    solution: 'Run npx kill-port 3000 or use npm run dev -- -p 3001',
    tags: ['port', 'local', 'dev'],
  },
  {
    id: 3,
    category: 'Local Dev',
    icon: Terminal,
    title: 'Blank page at localhost:3000',
    description: 'The page shows blank or an error screen after running npm run dev.',
    solution: 'Check your app/page.tsx exists and exports a default component. Check the terminal for red errors.',
    tags: ['blank', 'localhost', 'page'],
  },
  {
    id: 4,
    category: 'Claude',
    icon: Zap,
    title: 'Claude output is missing files',
    description: 'Claude only gave partial code, not all the files you need.',
    solution: 'Ask Claude: "Continue — show me the remaining files you didn\'t include." Repeat if needed.',
    tags: ['claude', 'ai', 'prompt'],
  },
  {
    id: 5,
    category: 'Claude',
    icon: Zap,
    title: 'Code has TypeScript errors',
    description: 'TypeScript errors appear after pasting Claude\'s code.',
    solution: 'Copy the exact error from the terminal and paste it back to Claude with: "Fix this TypeScript error: [error]"',
    tags: ['typescript', 'error', 'claude'],
  },
  {
    id: 6,
    category: 'Deploy',
    icon: GitBranch,
    title: 'Vercel build fails on deploy',
    description: 'Build succeeds locally but fails on Vercel.',
    solution: 'Check Vercel build logs. Add any missing env vars. Run next build locally to reproduce.',
    tags: ['vercel', 'build', 'deploy'],
  },
  {
    id: 7,
    category: 'Deploy',
    icon: GitBranch,
    title: 'git push rejected',
    description: 'Error: failed to push some refs to remote',
    solution: 'Run: git pull origin main --rebase then git push. If first push: git push -u origin main',
    tags: ['git', 'push', 'github'],
  },
  {
    id: 8,
    category: 'Domain',
    icon: Globe,
    title: 'Domain not working after DNS changes',
    description: 'I added DNS records but the domain still shows old site or error.',
    solution: 'DNS propagation takes up to 48 hours. Check with whatsmydns.net. Clear your browser cache.',
    tags: ['domain', 'dns', 'namecheap'],
  },
  {
    id: 9,
    category: 'Domain',
    icon: Globe,
    title: 'SSL certificate error on custom domain',
    description: 'Browser shows "Not Secure" or SSL error on your custom domain.',
    solution: 'In Vercel, remove the domain and re-add it. SSL provisions automatically within 15 minutes.',
    tags: ['ssl', 'https', 'domain'],
  },
  {
    id: 10,
    category: 'Local Dev',
    icon: Terminal,
    title: 'Images not loading locally',
    description: 'Images show broken icon or 404 in the local preview.',
    solution: 'Make sure images are in the /public folder. Reference them as src="/image.png" not relative paths.',
    tags: ['images', 'public', 'local'],
  },
]

const categories = ['All', 'Install', 'Local Dev', 'Claude', 'Deploy', 'Domain']

const categoryColors: Record<string, string> = {
  Install: 'bg-purple-500/10 text-purple-400 border-purple-500/25',
  'Local Dev': 'bg-blue-500/10 text-blue-400 border-blue-500/25',
  Claude: 'bg-orange-500/10 text-orange-400 border-orange-500/25',
  Deploy: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25',
  Domain: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/25',
}

export default function FixesPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const filtered = useMemo(() => {
    return fixes.filter((f) => {
      const matchCat = category === 'All' || f.category === category
      const q = query.toLowerCase()
      const matchQ =
        !q ||
        f.title.toLowerCase().includes(q) ||
        f.description.toLowerCase().includes(q) ||
        f.tags.some((t) => t.includes(q))
      return matchCat && matchQ
    })
  }, [query, category])

  return (
    <div className="px-8 py-8 max-w-3xl mx-auto">
      {/* Header */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center gap-3 mb-2">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #FF6A00, #FFB347)' }}
          >
            <Wrench size={16} className="text-white" />
          </div>
          <div>
            <h1 className="font-display font-bold text-2xl text-[#EDEFF2]">Fixes & Troubleshooting</h1>
            <p className="text-[#9AA4B2] text-sm">Common problems, solved.</p>
          </div>
        </div>
      </motion.div>

      {/* Search + filter */}
      <motion.div
        className="mb-6 flex flex-col gap-3"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
      >
        {/* Search */}
        <div className="relative">
          <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5A6478]" />
          <input
            type="text"
            placeholder="Search issues... (e.g. npm, vercel, domain)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="input-base pl-10"
          />
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setCategory(cat)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className={`px-3 py-1.5 rounded-xl text-xs font-display font-medium border transition-all ${
                category === cat
                  ? 'bg-orange-500/15 text-orange-400 border-orange-500/30'
                  : 'bg-[#0B0F14] text-[#9AA4B2] border-[#1B2430] hover:border-orange-500/25 hover:text-[#EDEFF2]'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Results count */}
      <motion.p
        className="text-xs font-mono text-[#5A6478] mb-4"
        key={filtered.length}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        {filtered.length} issue{filtered.length !== 1 ? 's' : ''} found
      </motion.p>

      {/* Fix cards */}
      <div className="flex flex-col gap-3">
        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-16 text-center"
          >
            <div className="text-3xl mb-3">🔍</div>
            <p className="font-display font-medium text-[#EDEFF2]">No results found</p>
            <p className="text-sm text-[#5A6478] mt-1">Try different keywords or clear the filter</p>
          </motion.div>
        ) : (
          filtered.map((fix, i) => {
            const Icon = fix.icon
            return (
              <motion.div
                key={fix.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.35 }}
                whileHover={{ y: -2 }}
                className="rounded-xl2 border border-[#1B2430] bg-[#0B0F14] p-5 shine-effect cursor-default"
                style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.3)' }}
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-8 h-8 rounded-xl bg-[#07080A] border border-[#1B2430] flex items-center justify-center flex-shrink-0">
                    <Icon size={14} className="text-orange-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${categoryColors[fix.category]}`}>
                        {fix.category}
                      </span>
                    </div>
                    <h3 className="font-display font-semibold text-sm text-[#EDEFF2]">{fix.title}</h3>
                  </div>
                </div>

                <div className="ml-11">
                  <p className="text-xs text-[#9AA4B2] mb-3 leading-relaxed">{fix.description}</p>

                  <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3">
                    <p className="text-[10px] font-mono text-emerald-500 mb-1 uppercase tracking-wider">Solution</p>
                    <p className="text-xs text-[#EDEFF2] leading-relaxed font-mono">{fix.solution}</p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {fix.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-[#5A6478] border border-[#1B2430]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })
        )}
      </div>

      {/* Bottom CTA */}
      <motion.div
        className="mt-10 p-5 rounded-xl2 border border-orange-500/20 bg-orange-500/5 text-center"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.4 }}
      >
        <p className="text-sm font-display font-medium text-[#EDEFF2] mb-1">Still stuck?</p>
        <p className="text-xs text-[#9AA4B2]">Reach out to your PlinthOS cohort lead for live support.</p>
      </motion.div>
    </div>
  )
}
