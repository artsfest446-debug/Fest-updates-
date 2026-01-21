
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppData } from '../hooks/useAppData';
import { Winner } from '../types';
import { LOGO_URL } from '../assets/logo';
import { Award, User, Star, ArrowLeft } from 'lucide-react';

const WinnerCard = ({ winner, prize, color }: { winner?: Winner, prize: string, color: string }) => {
  if (!winner) {
    return (
      <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-center border-2 border-dashed border-white/20">
        <h3 className={`text-2xl font-bold ${color}`}>{prize}</h3>
        <p className="text-blue-200 mt-4">Results not yet announced</p>
      </div>
    );
  }

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-xl p-6">
      <h3 className={`text-2xl font-bold ${color} mb-4 flex items-center gap-2`}>
        <Award /> {prize}
      </h3>
      <div className="space-y-3 text-lg">
        <p className="flex items-center gap-2"><User className="text-blue-300"/> <strong>Winner:</strong> {winner.name}</p>
        <p className="flex items-center gap-2"><Star className="text-blue-300"/> <strong>Team:</strong> {winner.team}</p>
        <p className="flex items-center gap-2"><Star className="text-blue-300"/> <strong>Grade:</strong> {winner.grade}</p>
        <p className="flex items-center gap-2"><Star className="text-blue-300"/> <strong>Points:</strong> {winner.point}</p>
      </div>
    </div>
  );
};

export default function ProgramDetailPage() {
  const { programId } = useParams<{ programId: string }>();
  const { data } = useAppData();
  const program = data.programs.find(p => p.id === programId);

  if (!program) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-[#224481] to-[#1a356a] text-white p-4">
        <h2 className="text-2xl mb-4">Program not found.</h2>
        <Link to="/" className="bg-[#246bef] px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
          Go back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#224481] to-[#1a356a] text-white">
        <div 
            className="absolute inset-0 bg-no-repeat bg-center opacity-[0.03] pointer-events-none"
            style={{ backgroundImage: `url(${LOGO_URL})`, backgroundSize: '500px 500px', mixBlendMode: 'overlay' }}
        ></div>
      <div className="relative z-10 container mx-auto px-4 py-8">
        <Link to="/" className="inline-flex items-center gap-2 text-blue-300 hover:text-white mb-8 transition-colors">
          <ArrowLeft size={20} />
          Back to Results
        </Link>
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold">{program.name}</h1>
          <p className="text-blue-200 text-lg mt-2">Results</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <WinnerCard winner={program.firstPrize} prize="1st Prize" color="text-yellow-400" />
          <WinnerCard winner={program.secondPrize} prize="2nd Prize" color="text-gray-300" />
          <WinnerCard winner={program.thirdPrize} prize="3rd Prize" color="text-orange-400" />
        </div>
      </div>
    </div>
  );
}