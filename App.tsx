/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Users, 
  BarChart3, 
  Calendar, 
  ChevronRight, 
  Shield, 
  Zap, 
  Target, 
  Map as MapIcon,
  Info,
  CheckCircle2,
  X
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { cn } from './lib/utils';

// --- Types ---
type Tab = 'home' | 'tournaments' | 'analysis' | 'register';

interface Tournament {
  id: string;
  name: string;
  prizePool: string;
  date: string;
  status: 'open' | 'ongoing' | 'completed';
  teamsJoined: number;
  maxTeams: number;
}

interface TeamStats {
  name: string;
  kills: number;
  points: number;
  booyahs: number;
}

// --- Mock Data ---
const TOURNAMENTS: Tournament[] = [
  { id: '1', name: 'ZV Free Fire Pro League S1', prizePool: '₹50,000', date: '2024-04-15', status: 'open', teamsJoined: 42, maxTeams: 48 },
  { id: '2', name: 'ZV Underdog Scrims', prizePool: '₹5,000', date: '2024-04-10', status: 'open', teamsJoined: 12, maxTeams: 24 },
  { id: '3', name: 'ZV Elite Invitational', prizePool: '₹1,00,000', date: '2024-03-20', status: 'completed', teamsJoined: 18, maxTeams: 18 },
];

const PERFORMANCE_DATA = [
  { match: 'M1', kills: 12, points: 24 },
  { match: 'M2', kills: 8, points: 15 },
  { match: 'M3', kills: 15, points: 32 },
  { match: 'M4', kills: 5, points: 10 },
  { match: 'M5', kills: 20, points: 45 },
];

const LEADERBOARD: TeamStats[] = [
  { name: 'ZV Alpha', kills: 45, points: 120, booyahs: 3 },
  { name: 'Team X-Force', kills: 38, points: 95, booyahs: 1 },
  { name: 'GodLike FF', kills: 42, points: 92, booyahs: 2 },
  { name: 'Underworld', kills: 30, points: 75, booyahs: 0 },
  { name: 'Vortex Gaming', kills: 25, points: 68, booyahs: 1 },
];

const MAP_STATS = [
  { name: 'Bermuda', value: 45 },
  { name: 'Purgatory', value: 25 },
  { name: 'Kalahari', value: 20 },
  { name: 'Alpine', value: 10 },
];

const COLORS = ['#F27D26', '#E4E3E0', '#8E9299', '#141414'];

// --- Components ---

const Navbar = ({ activeTab, setActiveTab }: { activeTab: Tab, setActiveTab: (t: Tab) => void }) => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-[#151619]/90 backdrop-blur-md border-b border-white/10">
    <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('home')}>
        <div className="w-10 h-10 bg-[#F27D26] rounded-lg flex items-center justify-center transform -skew-x-12">
          <Shield className="text-white w-6 h-6 transform skew-x-12" />
        </div>
        <span className="font-bold text-xl tracking-tighter text-white uppercase italic">ZV Tourneys</span>
      </div>
      
      <div className="hidden md:flex items-center gap-8">
        {(['home', 'tournaments', 'analysis'] as Tab[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "text-xs font-bold uppercase tracking-widest transition-colors",
              activeTab === tab ? "text-[#F27D26]" : "text-white/60 hover:text-white"
            )}
          >
            {tab}
          </button>
        ))}
        <button 
          onClick={() => setActiveTab('register')}
          className="bg-[#F27D26] text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#d66a1d] transition-all transform hover:scale-105"
        >
          Register Now
        </button>
      </div>
    </div>
  </nav>
);

const SectionHeader = ({ title, subtitle, icon: Icon }: { title: string, subtitle: string, icon: any }) => (
  <div className="mb-12">
    <div className="flex items-center gap-3 mb-2">
      <Icon className="text-[#F27D26] w-5 h-5" />
      <span className="text-[#F27D26] text-xs font-bold uppercase tracking-[0.3em]">{subtitle}</span>
    </div>
    <h2 className="text-4xl md:text-5xl font-black text-white uppercase italic tracking-tighter leading-none">
      {title}
    </h2>
  </div>
);

const TournamentCard = ({ tournament, onRegister }: { tournament: Tournament, onRegister: () => void }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-[#1C1D21] border border-white/5 p-6 rounded-2xl relative overflow-hidden group"
  >
    <div className="absolute top-0 right-0 p-4">
      <span className={cn(
        "text-[10px] font-bold uppercase px-3 py-1 rounded-full",
        tournament.status === 'open' ? "bg-green-500/20 text-green-400" : 
        tournament.status === 'ongoing' ? "bg-yellow-500/20 text-yellow-400" : "bg-red-500/20 text-red-400"
      )}>
        {tournament.status}
      </span>
    </div>
    
    <div className="mb-6">
      <h3 className="text-xl font-bold text-white mb-1 group-hover:text-[#F27D26] transition-colors">{tournament.name}</h3>
      <div className="flex items-center gap-4 text-white/40 text-xs">
        <div className="flex items-center gap-1"><Calendar size={12} /> {tournament.date}</div>
        <div className="flex items-center gap-1"><Trophy size={12} /> {tournament.prizePool}</div>
      </div>
    </div>

    <div className="space-y-4">
      <div>
        <div className="flex justify-between text-[10px] font-bold uppercase text-white/60 mb-1">
          <span>Slots Filled</span>
          <span>{tournament.teamsJoined}/{tournament.maxTeams}</span>
        </div>
        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${(tournament.teamsJoined / tournament.maxTeams) * 100}%` }}
            className="h-full bg-[#F27D26]"
          />
        </div>
      </div>

      <button 
        disabled={tournament.status !== 'open'}
        onClick={onRegister}
        className={cn(
          "w-full py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all",
          tournament.status === 'open' 
            ? "bg-white text-black hover:bg-[#F27D26] hover:text-white" 
            : "bg-white/5 text-white/20 cursor-not-allowed"
        )}
      >
        {tournament.status === 'open' ? 'Join Tournament' : 'Registration Closed'}
      </button>
    </div>
  </motion.div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [isRegistered, setIsRegistered] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="space-y-24">
            {/* Hero Section */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 z-0">
                <img 
                  src="https://picsum.photos/seed/freefire/1920/1080?blur=5" 
                  className="w-full h-full object-cover opacity-20"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0A0B0D] via-transparent to-[#0A0B0D]" />
              </div>

              <div className="relative z-10 text-center px-4">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <span className="text-[#F27D26] font-bold tracking-[0.5em] uppercase text-sm mb-6 block">ZV Esports Presents</span>
                  <h1 className="text-7xl md:text-9xl font-black text-white uppercase italic tracking-tighter leading-[0.85] mb-8">
                    DOMINATE<br />THE <span className="text-[#F27D26]">ARENA</span>
                  </h1>
                  <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                    <button 
                      onClick={() => setActiveTab('tournaments')}
                      className="bg-[#F27D26] text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:scale-105 transition-transform flex items-center gap-2"
                    >
                      Browse Tournaments <ChevronRight size={18} />
                    </button>
                    <button 
                      onClick={() => setActiveTab('analysis')}
                      className="border border-white/20 text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-white/10 transition-colors"
                    >
                      View Analysis
                    </button>
                  </div>
                </motion.div>
              </div>

              {/* Stats Bar */}
              <div className="absolute bottom-0 left-0 right-0 bg-white/5 backdrop-blur-xl border-t border-white/10 py-8">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
                  {[
                    { label: 'Tournaments', value: '150+' },
                    { label: 'Total Prize', value: '₹10L+' },
                    { label: 'Active Teams', value: '2,500' },
                    { label: 'Live Viewers', value: '50K+' },
                  ].map((stat, i) => (
                    <div key={i} className="text-center">
                      <div className="text-2xl font-black text-white italic">{stat.value}</div>
                      <div className="text-[10px] font-bold uppercase text-white/40 tracking-widest">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Features */}
            <section className="max-w-7xl mx-auto px-4">
              <SectionHeader title="Why ZV Tourneys?" subtitle="The Platform" icon={Zap} />
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { icon: Shield, title: 'Anti-Cheat System', desc: 'Advanced monitoring to ensure fair play for all participants.' },
                  { icon: Target, title: 'Pro Analysis', desc: 'Detailed heatmaps and kill stats for every match played.' },
                  { icon: Users, title: 'Community', desc: 'Connect with top Free Fire players and form elite squads.' },
                ].map((feature, i) => (
                  <div key={i} className="bg-[#1C1D21] p-8 rounded-3xl border border-white/5 hover:border-[#F27D26]/30 transition-colors">
                    <feature.icon className="text-[#F27D26] w-10 h-10 mb-6" />
                    <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        );

      case 'tournaments':
        return (
          <div className="max-w-7xl mx-auto px-4 pt-32 pb-24">
            <SectionHeader title="Active Tournaments" subtitle="Competitions" icon={Trophy} />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {TOURNAMENTS.map((t) => (
                <TournamentCard key={t.id} tournament={t} onRegister={() => setActiveTab('register')} />
              ))}
            </div>
          </div>
        );

      case 'analysis':
        return (
          <div className="max-w-7xl mx-auto px-4 pt-32 pb-24 space-y-12">
            <SectionHeader title="Tournament Analysis" subtitle="Data Center" icon={BarChart3} />
            
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Chart */}
              <div className="lg:col-span-2 bg-[#1C1D21] p-8 rounded-3xl border border-white/5">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-lg font-bold text-white uppercase italic">Team Performance Trend</h3>
                  <div className="flex gap-2">
                    <div className="flex items-center gap-1 text-[10px] text-white/40"><div className="w-2 h-2 bg-[#F27D26] rounded-full" /> Kills</div>
                    <div className="flex items-center gap-1 text-[10px] text-white/40"><div className="w-2 h-2 bg-white rounded-full" /> Points</div>
                  </div>
                </div>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={PERFORMANCE_DATA}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                      <XAxis dataKey="match" stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#151619', border: '1px solid #ffffff10', borderRadius: '8px' }}
                        itemStyle={{ fontSize: '12px' }}
                      />
                      <Line type="monotone" dataKey="kills" stroke="#F27D26" strokeWidth={3} dot={{ fill: '#F27D26' }} />
                      <Line type="monotone" dataKey="points" stroke="#ffffff" strokeWidth={3} dot={{ fill: '#ffffff' }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Map Stats */}
              <div className="bg-[#1C1D21] p-8 rounded-3xl border border-white/5">
                <h3 className="text-lg font-bold text-white uppercase italic mb-8">Map Popularity</h3>
                <div className="h-[200px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={MAP_STATS}
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {MAP_STATS.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-6 space-y-2">
                  {MAP_STATS.map((map, i) => (
                    <div key={i} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                        <span className="text-white/60">{map.name}</span>
                      </div>
                      <span className="text-white font-bold">{map.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Leaderboard */}
            <div className="bg-[#1C1D21] rounded-3xl border border-white/5 overflow-hidden">
              <div className="p-8 border-b border-white/5 flex items-center justify-between">
                <h3 className="text-lg font-bold text-white uppercase italic">Season Leaderboard</h3>
                <button className="text-[10px] font-bold uppercase text-[#F27D26] tracking-widest hover:underline">View Full Standings</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] font-bold uppercase text-white/40 tracking-widest border-b border-white/5">
                      <th className="px-8 py-4">Rank</th>
                      <th className="px-8 py-4">Team Name</th>
                      <th className="px-8 py-4">Kills</th>
                      <th className="px-8 py-4">Booyahs</th>
                      <th className="px-8 py-4 text-right">Total Points</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {LEADERBOARD.map((team, i) => (
                      <tr key={i} className="hover:bg-white/5 transition-colors group">
                        <td className="px-8 py-6 font-black italic text-white/40 group-hover:text-[#F27D26]">#{i + 1}</td>
                        <td className="px-8 py-6 font-bold text-white">{team.name}</td>
                        <td className="px-8 py-6 text-white/60 font-mono">{team.kills}</td>
                        <td className="px-8 py-6 text-white/60 font-mono">{team.booyahs}</td>
                        <td className="px-8 py-6 text-right font-black text-[#F27D26]">{team.points}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'register':
        return (
          <div className="max-w-2xl mx-auto px-4 pt-32 pb-24">
            <SectionHeader title="Team Registration" subtitle="Join the fight" icon={Users} />
            
            {isRegistered ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-500/10 border border-green-500/20 p-12 rounded-3xl text-center"
              >
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="text-white w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Registration Successful!</h3>
                <p className="text-white/60 mb-8">Your team has been successfully registered for the ZV Free Fire Pro League S1. Check your email for further instructions.</p>
                <button 
                  onClick={() => setIsRegistered(false)}
                  className="text-[#F27D26] font-bold uppercase text-xs tracking-widest hover:underline"
                >
                  Register another team
                </button>
              </motion.div>
            ) : (
              <form 
                onSubmit={(e) => { e.preventDefault(); setIsRegistered(true); }}
                className="bg-[#1C1D21] p-8 md:p-12 rounded-3xl border border-white/5 space-y-8"
              >
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase text-white/40 tracking-widest">Team Name</label>
                      <input required type="text" placeholder="e.g. ZV Alpha" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#F27D26] outline-none transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase text-white/40 tracking-widest">Team Leader Name</label>
                      <input required type="text" placeholder="Your Name" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#F27D26] outline-none transition-colors" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase text-white/40 tracking-widest">Contact Email</label>
                    <input required type="email" placeholder="leader@example.com" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#F27D26] outline-none transition-colors" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase text-white/40 tracking-widest">Discord Tag</label>
                    <input required type="text" placeholder="username#0000" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#F27D26] outline-none transition-colors" />
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-bold uppercase text-white/40 tracking-widest">Squad Members (UIDs)</label>
                    <div className="grid grid-cols-2 gap-4">
                      <input required type="text" placeholder="Player 1 UID" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-[#F27D26] outline-none" />
                      <input required type="text" placeholder="Player 2 UID" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-[#F27D26] outline-none" />
                      <input required type="text" placeholder="Player 3 UID" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-[#F27D26] outline-none" />
                      <input required type="text" placeholder="Player 4 UID" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-[#F27D26] outline-none" />
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit"
                    className="w-full bg-[#F27D26] text-white py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-[#d66a1d] transition-all transform active:scale-95"
                  >
                    Complete Registration
                  </button>
                  <p className="text-center text-[10px] text-white/30 mt-4">By registering, you agree to ZV Esports tournament rules and terms of service.</p>
                </div>
              </form>
            )}
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0B0D] text-white selection:bg-[#F27D26] selection:text-white">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-[#151619] border-t border-white/5 py-16 mt-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-[#F27D26] rounded-lg flex items-center justify-center transform -skew-x-12">
                  <Shield className="text-white w-5 h-5 transform skew-x-12" />
                </div>
                <span className="font-bold text-lg tracking-tighter text-white uppercase italic">ZV Tourneys</span>
              </div>
              <p className="text-white/40 text-sm max-w-sm leading-relaxed">
                The ultimate destination for Free Fire competitive gaming. Join ZV Esports and take your skills to the next level with pro-grade tournaments and analysis.
              </p>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-6">Quick Links</h4>
              <ul className="space-y-4 text-sm text-white/40">
                <li><button onClick={() => setActiveTab('tournaments')} className="hover:text-[#F27D26] transition-colors">Tournaments</button></li>
                <li><button onClick={() => setActiveTab('analysis')} className="hover:text-[#F27D26] transition-colors">Analysis</button></li>
                <li><button className="hover:text-[#F27D26] transition-colors">Rules</button></li>
                <li><button className="hover:text-[#F27D26] transition-colors">Support</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-6">Follow Us</h4>
              <div className="flex gap-4">
                {['Instagram', 'YouTube', 'Discord', 'Twitter'].map((social) => (
                  <a key={social} href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#F27D26] transition-all group">
                    <Info className="w-5 h-5 text-white/40 group-hover:text-white" />
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[10px] font-bold uppercase text-white/20 tracking-widest">© 2024 ZV Esports. All rights reserved.</p>
            <div className="flex gap-8 text-[10px] font-bold uppercase text-white/20 tracking-widest">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
