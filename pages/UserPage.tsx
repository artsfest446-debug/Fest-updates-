
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppData } from '../hooks/useAppData';
import { Team, TeamName, Program } from '../types';
import { LOGO_URL } from '../assets/logo';
import { Trophy, Users, Shield } from 'lucide-react';

// FIX: Changed type from JSX.Element to React.ReactElement to resolve namespace error.
const teamColors: { [key in TeamName]: { bg: string; text: string; icon: React.ReactElement } } = {
  [TeamName.Fuerza]: { bg: 'bg-red-500', text: 'text-red-200', icon: <Shield className="w-8 h-8" /> },
  [TeamName.Valor]: { bg: 'bg-green-500', text: 'text-green-200', icon: <Users className="w-8 h-8" /> },
  [TeamName.Imperio]: { bg: 'bg-yellow-500', text: 'text-yellow-200', icon: <Trophy className="w-8 h-8" /> },
};

// FIX: Typed the component with React.FC to correctly handle the 'key' prop in lists.
const TeamScoreCard: React.FC<{ team: Team, rank: number }> = ({ team, rank }) => {
  const colorInfo = teamColors[team.id] || { bg: 'bg-gray-500', text: 'text-gray-200', icon: <div /> };
  
  return (
    <div className={`relative overflow-hidden rounded-2xl shadow-lg p-6 flex flex-col justify-between transform hover:scale-105 transition-transform duration-300 ${colorInfo.bg}`}>
      <div className={`absolute -right-4 -bottom-4 opacity-20 ${colorInfo.text}`}>
        {React.cloneElement(colorInfo.icon, { className: 'w-32 h-32' })}
      </div>
      <div className="relative z-10">
        <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold text-white">{team.name}</h3>
            <span className="text-5xl font-bold text-white opacity-50">#{rank}</span>
        </div>
        <p className="text-6xl font-bold text-white mt-4">{team.score}</p>
        <p className={`mt-1 font-semibold ${colorInfo.text}`}>Points</p>
      </div>
    </div>
  );
};

const ProgramGrid = ({ title, programs }: { title: string, programs: Program[] }) => {
  if (programs.length === 0) return null;
  
  return (
    <section>
      <h2 className="text-3xl font-bold text-center mb-8">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {programs.map((program) => (
          <Link to={`/program/${program.id}`} key={program.id} className="block">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-center h-full hover:bg-white/20 transition-colors duration-300 cursor-pointer flex flex-col justify-center items-center">
              <h3 className="text-xl font-semibold text-blue-200">{program.name}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default function UserPage() {
  const { data } = useAppData();
  const navigate = useNavigate();
  const sortedTeams = [...data.teams].sort((a, b) => b.score - a.score);

  const onStagePrograms = data.programs.filter(p => p.category === 'on-stage');
  const offStagePrograms = data.programs.filter(p => p.category === 'off-stage' || !p.category);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#224481] to-[#1a356a]">
      <header className="relative mb-[-3rem]">
        <div className="bg-white rounded-b-3xl shadow-xl text-center pt-6 pb-12">
            <img src={LOGO_URL} alt="Logo" className="w-52 h-52 mx-auto mb-4" />
            <p className="text-gray-600 text-xl">{data.siteContent.mainSubtitle}</p>
        </div>
      </header>

      <div className="relative z-10 container mx-auto px-4 pt-8 text-white">
        <div 
          className="absolute inset-0 bg-no-repeat bg-center opacity-[0.03] pointer-events-none"
          style={{ backgroundImage: `url(${LOGO_URL})`, backgroundSize: '500px 500px', mixBlendMode: 'overlay' }}
        ></div>

        <section className="mb-12 pt-12">
          <h2 className="text-3xl font-bold text-center mb-8">{data.siteContent.standingsTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {sortedTeams.map((team, index) => (
              <TeamScoreCard key={team.id} team={team} rank={index + 1} />
            ))}
          </div>
        </section>

        <div className="space-y-12">
          <ProgramGrid title="On-Stage Programs" programs={onStagePrograms} />
          <ProgramGrid title="Off-Stage Programs" programs={offStagePrograms} />
        </div>

        <footer className="text-center mt-12 py-4 text-sm text-blue-300">
          <Link to="/blog" className="opacity-80 hover:opacity-100 transition-opacity">Blog</Link>
          <span className="opacity-50 mx-2">|</span>
          <Link to="/contact" className="opacity-80 hover:opacity-100 transition-opacity">Contact Us</Link>
          <p className="mt-4 opacity-50">
            © 2024 കൂട്ട്കെട്ട് Fest.
            <Link to="/admin" className="ml-2 opacity-50 hover:opacity-100 transition-opacity">Admin</Link>
          </p>
        </footer>
      </div>
    </div>
  );
}