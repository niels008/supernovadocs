import React from 'react';
import { ArrowLeft, Plus, User, MoreVertical, Calendar } from 'lucide-react';
import { PageHeader } from './page-header';

interface MemberDetailProps {
  member: {
    id: string;
    name: string;
    persoonsnummer: string;
    functie: string;
    contractData: string;
    lastChange: string;
  };
  onBack: () => void;
}

const PREVIOUS_CONVERSATIONS = [
  { id: '1', title: 'Jaargesprek 2024', status: 'Geen gesprek', date: '01-04-2020', statusColor: 'destructive' },
  { id: '2', title: 'Jaargesprek 2024', status: 'Geen gesprek', date: '01-04-2020', statusColor: 'destructive' },
  { id: '3', title: 'Jaargesprek 2024', status: 'Nog in te vullen', date: '01-04-2020', statusColor: 'default' },
  { id: '4', title: 'Jaargesprek 2024', status: 'Nog in te vullen', date: '01-04-2020', statusColor: 'default' },
];

export const MemberDetail = ({ member, onBack }: MemberDetailProps) => {
  return (
    <main className="max-w-[1800px] mx-auto py-10 px-10 space-y-8">
      {/* Navigation and Title */}
      <div className="space-y-4">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-[var(--theme-ref-text-emphasis)] hover:underline text-sm font-medium cursor-pointer transition-all"
        >
          <ArrowLeft size={16} />
          <span>Terug naar Gespreksoverzicht mijn team</span>
        </button>
        
        <PageHeader
          title={member.name}
          subtitle={`${member.functie} • ${member.persoonsnummer}`}
          variant="secondary"
          action={
            <button className="bg-[#2d7048] hover:bg-[#255d3c] text-white px-6 py-3 rounded-lg font-bold text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer">
              <Plus size={18} />
              <span>Gesprek plannen</span>
            </button>
          }
        />
      </div>

      {/* Conversations Card */}
      <div className="bg-white rounded-[16px] shadow-elevation-sm border border-[var(--theme-ref-border-moderate)] overflow-hidden">
        <div className="p-8 border-b border-[var(--theme-ref-border-moderate)]">
          <h2 className="text-lg font-bold text-[var(--theme-ref-text-default)] font-['Open_Sans']">
            Eerdere gesprekken
          </h2>
          <p className="text-sm text-[var(--theme-ref-text-secondary)] font-['Open_Sans']">
            Overzicht van alle gevoerde en geplande gesprekken
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-white border-b border-[var(--theme-ref-border-moderate)]">
                <th className="px-8 py-5 text-left text-sm font-bold text-[var(--theme-ref-text-default)] font-['Open_Sans']">Type gesprek</th>
                <th className="px-6 py-5 text-left text-sm font-bold text-[var(--theme-ref-text-default)] font-['Open_Sans']">Status</th>
                <th className="px-6 py-5 text-left text-sm font-bold text-[var(--theme-ref-text-default)] font-['Open_Sans']">Datum</th>
                <th className="px-8 py-5 text-right text-sm font-bold text-[var(--theme-ref-text-default)] font-['Open_Sans']">Actie</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--theme-ref-border-moderate)]">
              {PREVIOUS_CONVERSATIONS.map((conv, idx) => (
                <tr 
                  key={conv.id} 
                  className={`group hover:bg-[var(--theme-ref-fill-default-muted)] transition-colors ${idx % 2 === 1 ? 'bg-[#f7f7f7]' : 'bg-white'}`}
                >
                  <td className="px-8 py-4">
                    <span className="text-sm font-semibold text-[var(--theme-ref-text-default)] font-['Open_Sans']">{conv.title}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className={`inline-flex px-3 py-1 rounded-full text-xs font-bold border ${
                      conv.statusColor === 'destructive' 
                        ? 'bg-[#ffedef] border-[#cc334c] text-[#a12036]' 
                        : 'bg-[var(--theme-ref-fill-default-muted)] border-[var(--theme-ref-border-moderate)] text-[var(--theme-ref-text-default)]'
                    }`}>
                      {conv.status}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-[var(--theme-ref-text-secondary)] font-medium font-['Open_Sans']">{conv.date}</span>
                  </td>
                  <td className="px-8 py-4 text-right">
                    <button className="bg-white border border-[#8a8a8a] hover:bg-[var(--theme-ref-fill-default-muted)] text-[var(--theme-ref-text-default)] px-4 py-2 rounded-lg text-xs font-bold shadow-sm transition-all cursor-pointer">
                      Gesprek plannen
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
};