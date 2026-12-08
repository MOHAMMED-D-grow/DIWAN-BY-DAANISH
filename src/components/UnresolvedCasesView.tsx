import React, { useState } from 'react';
import {
  FileSearch,
  Vote,
  Send,
} from 'lucide-react';
import { UNRESOLVED_CASES } from '../data/aeverwick';
import { ManuscriptDivider } from './OrnamentalSVGs';

export const UnresolvedCasesView: React.FC = () => {
  const [activeCaseId, setActiveCaseId] = useState<string>('case-01');
  const [userTheoryText, setUserTheoryText] = useState<string>('');
  const [submittedTheories, setSubmittedTheories] = useState<
    { id: string; caseId: string; text: string; author: string; timestamp: string }[]
  >(() => {
    try {
      const saved = window.localStorage.getItem('diwan_reader_theories_v1');
      return saved ? JSON.parse(saved) : [
        {
          id: '1',
          caseId: 'case-01',
          text: 'The silver brooch gifted in Saint-Malo in 1578 is decisive evidence. Celestine survived and deliberately abandoned the crown to end the bloodshed.',
          author: 'Reader of Folio VII',
          timestamp: 'Archival Note',
        },
        {
          id: '2',
          caseId: 'case-02',
          text: 'Chancellor Voss was documented entering the Chancery vaults before the blaze, yet whether his mission was to safeguard the sacred rolls or seal them away remains the great enigma.',
          author: 'Inquisitor of the Mere',
          timestamp: 'Archival Note',
        },
      ];
    } catch {
      return [];
    }
  });
  const [submissionSuccess, setSubmissionSuccess] = useState<boolean>(false);
  const [voteCounts, setVoteCounts] = useState<Record<string, number>>({
    'Exile in Brittany': 1420,
    'Last Stand at the Water Gate': 890,
    'The Lealwood Dissolution': 1110,
    'Chancellor Voss’s Vault Action': 1650,
    'Tudor Commando Operation': 940,
    'Accidental Chaos of the Skirmish': 320,
    'The Knight’s Final Resting Place': 2180,
    'A Cenotaph of Honor': 610,
  });

  const activeCase =
    UNRESOLVED_CASES.find((c) => c.id === activeCaseId) || UNRESOLVED_CASES[0];

  const handleVote = (theoryName: string) => {
    setVoteCounts((prev) => ({
      ...prev,
      [theoryName]: (prev[theoryName] || 0) + 1,
    }));
  };

  const handleSubmitTheory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userTheoryText.trim()) return;

    const newTheory = {
      id: Date.now().toString(),
      caseId: activeCase.id,
      text: userTheoryText.trim(),
      author: 'Reader of Diwan by Daanish',
      timestamp: 'Just now',
    };

    const updated = [newTheory, ...submittedTheories];
    setSubmittedTheories(updated);
    try {
      window.localStorage.setItem('diwan_reader_theories_v1', JSON.stringify(updated));
    } catch {
      // ignore
    }

    setUserTheoryText('');
    setSubmissionSuccess(true);
    setTimeout(() => setSubmissionSuccess(false), 4000);
  };

  const caseTheories = submittedTheories.filter((t) => t.caseId === activeCase.id);

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 py-8">
      {/* Header */}
      <div className="text-center space-y-2 mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1A120E] border border-[#C5A059]/40 text-[#C5A059] text-[11px] font-display uppercase tracking-widest">
          <FileSearch className="w-3.5 h-3.5" />
          <span>The Unresolved Dossiers of 1575</span>
        </div>
        <h2 className="font-display text-2xl sm:text-4xl text-[#EAD4A6] tracking-wide">
          UNRESOLVED CASES & READER THEORIES
        </h2>
        <p className="font-serif italic text-sm sm:text-base text-[#C2AB8A] max-w-2xl mx-auto leading-relaxed">
          The official Chancery archives burned, but fragments remain. Review the forensic clues, vote on active historical hypotheses, and record your own deduction.
        </p>
        <ManuscriptDivider className="w-48 h-5 mx-auto text-[#C5A059]/60" />
      </div>

      {/* Case Navigation Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {UNRESOLVED_CASES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setActiveCaseId(c.id)}
            className={`px-4 py-2 text-xs font-display tracking-widest uppercase rounded-xs border transition-colors cursor-pointer flex items-center gap-2 ${
              c.id === activeCaseId
                ? 'bg-[#4A151B] text-[#F5E6CC] border-[#C5A059] shadow-md'
                : 'bg-[#140D0A] text-[#B89F7D] border-[#6B4E2E]/40 hover:border-[#C5A059]/60'
            }`}
          >
            <span className="font-mono text-[10px] text-[#C5A059]">{c.caseNumber}</span>
            <span>{c.title}</span>
          </button>
        ))}
      </div>

      {/* Case Investigation Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Clues & Theory Voting (Col 1-7) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="parchment-dark p-6 sm:p-8 rounded-sm border-2 border-[#C5A059]/50 shadow-xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C5A059]/25 pb-3">
              <div>
                <span className="font-mono text-xs font-bold text-[#E5C287] px-2 py-0.5 bg-[#140D0A] border border-[#C5A059]/30">
                  {activeCase.caseNumber}
                </span>
                <h3 className="font-display text-xl sm:text-2xl text-[#EAD4A6] mt-2">
                  {activeCase.title}
                </h3>
              </div>
              <span className="text-[10px] font-display uppercase tracking-wider text-[#A3E635] px-2 py-0.5 bg-[#1D2B16] border border-[#A3E635]/40">
                {activeCase.status}
              </span>
            </div>

            <p className="font-serif text-sm text-[#D8C7A8] leading-relaxed">
              {activeCase.synopsis}
            </p>

            {/* Forensic Dossier Clues */}
            <div className="space-y-2 pt-2 border-t border-[#6B4E2E]/40">
              <span className="font-display text-xs uppercase tracking-wider text-[#C5A059] block">
                Primary Archival Clues:
              </span>
              <ul className="space-y-2 text-xs font-serif text-[#CDB896]">
                {activeCase.dossierClues.map((clue, idx) => (
                  <li key={idx} className="p-2.5 bg-[#1C120E] border-l-2 border-[#C5A059] flex items-start gap-2">
                    <span className="font-mono text-[10px] text-[#C5A059] shrink-0 font-bold">
                      [CLUE {idx + 1}]
                    </span>
                    <span>{clue}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Voting on Hypotheses */}
            <div className="space-y-3 pt-4 border-t border-[#6B4E2E]/40">
              <span className="font-display text-xs uppercase tracking-wider text-[#C5A059] block">
                Active Hypotheses & Reader Vote:
              </span>
              <div className="space-y-2.5">
                {activeCase.theories.map((th) => {
                  const currentCount = voteCounts[th.name] || th.votes;
                  return (
                    <div
                      key={th.name}
                      className="p-3 bg-[#18110D] border border-[#6B4E2E]/40 rounded-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                    >
                      <div className="space-y-0.5">
                        <strong className="font-display text-[#EAD4A6] block">{th.name}</strong>
                        <p className="font-serif text-[#A88B63] text-[11px]">{th.detail}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleVote(th.name)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#4A151B] hover:bg-[#611C24] text-[#F5E6CC] border border-[#C5A059] text-[11px] font-display uppercase tracking-wider shrink-0 transition-colors cursor-pointer"
                      >
                        <Vote className="w-3.5 h-3.5 text-[#EAD4A6]" />
                        <span>Support ({currentCount})</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Submit Reader Deductions & Community Inquest (Col 8-12) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Submission Form */}
          <div className="parchment-light p-6 rounded-sm border-2 border-[#7A5B37] shadow-xl text-[#1F150E] space-y-4">
            <div className="border-b border-[#7A5B37]/35 pb-2">
              <span className="text-[10px] font-display uppercase tracking-widest text-[#5C4328] block">
                Reader Scriptorium
              </span>
              <h4 className="font-display text-base font-bold text-[#1F150E]">
                Submit Your Deduction
              </h4>
            </div>

            <p className="font-serif text-xs text-[#3D2B1C]">
              Have you pieced together a clue from the chronicles or archives? Inscribe your theory into the permanent reader dossier.
            </p>

            <form onSubmit={handleSubmitTheory} className="space-y-3">
              <textarea
                value={userTheoryText}
                onChange={(e) => setUserTheoryText(e.target.value)}
                placeholder="Inscribe your historical deduction or theory regarding this case..."
                rows={4}
                className="w-full bg-[#F5ECE0] border border-[#7A5B37]/50 rounded-xs p-3 text-xs text-[#1F150E] placeholder-[#785C34] focus:outline-none focus:border-[#5C1D24]"
              />

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#5C1D24] hover:bg-[#78232D] text-[#F5E6CC] text-xs font-display uppercase tracking-widest transition-colors cursor-pointer shadow-md"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit to Archival Dossier</span>
              </button>
            </form>

            {submissionSuccess && (
              <div className="p-2.5 bg-[#E4D5BC] border border-[#5C1D24] text-xs font-serif italic text-[#5C1D24] text-center">
                Your deduction has been registered in the 1575 Chancery codex!
              </div>
            )}
          </div>

          {/* Reader Notes Feed */}
          <div className="bg-[#140D0A] border border-[#6B4E2E]/40 p-5 rounded-sm space-y-3">
            <span className="font-display text-xs uppercase tracking-widest text-[#C5A059] block border-b border-[#6B4E2E]/30 pb-2">
              Reader Inquest Notes ({caseTheories.length})
            </span>
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1 text-xs">
              {caseTheories.map((theory) => (
                <div key={theory.id} className="p-3 bg-[#1A110D] border-l-2 border-[#C5A059] space-y-1">
                  <div className="flex items-center justify-between text-[10px] text-[#A88B63]">
                    <span className="font-display">{theory.author}</span>
                    <span>{theory.timestamp}</span>
                  </div>
                  <p className="font-serif italic text-[#EAD4A6] leading-relaxed">
                    “{theory.text}”
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
