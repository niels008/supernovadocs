import React, { useState } from 'react';
import { Plus, Calendar, Search } from 'lucide-react';
import { PageHeader } from './page-header';
import { SearchField } from './search-field';
import { useLanguage } from '../contexts/language-context';

interface TeamMember {
  id: string;
  name: string;
  persoonsnummer: string;
  functie: string;
  contractData: string;
  lastChange: string;
}

interface TeamOverviewProps {
  onMemberClick: (member: TeamMember) => void;
}

const TEAM_MEMBERS: TeamMember[] = [
  { id: '1', name: 'Amber van den Broek', persoonsnummer: '658291', functie: 'Doktersassistent', contractData: '01-04-2020', lastChange: '01-04-2020' },
  { id: '2', name: 'Amber van den Broek', persoonsnummer: '658291', functie: 'Frietboer', contractData: '01-04-2020', lastChange: '01-04-2020' },
  { id: '3', name: 'Bart Vermeulen', persoonsnummer: '485920', functie: 'Verzorgende IG', contractData: '01-04-2020', lastChange: '01-04-2020' },
  { id: '4', name: 'Thijs van der Wal', persoonsnummer: '285719', functie: 'Hospiceverpleegkundige', contractData: '01-04-2020', lastChange: '01-04-2020' },
  { id: '5', name: 'Laura van Leeuwen', persoonsnummer: '827364', functie: 'Verpleegkundige', contractData: '01-04-2020', lastChange: '01-04-2020' },
  { id: '6', name: 'Sophie Postma', persoonsnummer: '629847', functie: 'Persoonlijk begeleider gehandicaptenzorg', contractData: '01-04-2020', lastChange: '01-04-2020' },
  { id: '7', name: 'Esmee de Wit', persoonsnummer: '392847', functie: 'Verpleegkundig specialist', contractData: '01-04-2020', lastChange: '01-04-2020' },
  { id: '8', name: 'Ilse de Graaf', persoonsnummer: '927364', functie: 'Helpende Zorg en Welzijn', contractData: '01-04-2020', lastChange: '01-04-2020' },
  { id: '9', name: 'Laura Lamp', persoonsnummer: '827364', functie: 'Verpleegkundige', contractData: '01-04-2020', lastChange: '01-04-2020' },
  { id: '10', name: 'Sophie Reinders', persoonsnummer: '629847', functie: 'Persoonlijk begeleider gehandicaptenzorg', contractData: '01-04-2020', lastChange: '01-04-2020' },
];

export const TeamOverview = ({ onMemberClick }: TeamOverviewProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const { t } = useLanguage();

  const filteredMembers = TEAM_MEMBERS.filter(member => 
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.persoonsnummer.includes(searchTerm) ||
    member.functie.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="max-w-[1800px] mx-auto py-10 px-10 space-y-8">
      {/* Page Header */}
      <PageHeader
        title={t('teamOverview.title')}
        action={
          <button className="bg-[#2d7048] hover:bg-[#255d3c] text-white px-6 py-3 rounded-lg font-bold text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer">
            <Plus size={18} />
            <span>{t('teamOverview.scheduleMeeting')}</span>
          </button>
        }
      />

      {/* Main Card */}
      <div className="bg-white rounded-[16px] shadow-elevation-sm border border-[var(--theme-ref-border-moderate)] overflow-hidden">
        {/* Search Bar */}
        <div className="p-8 border-b border-[var(--theme-ref-border-moderate)]">
          <SearchField
            placeholder={t('teamOverview.searchPlaceholder')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-white border-b border-[var(--theme-ref-border-moderate)]">
                <th className="px-8 py-5 text-left text-sm font-bold text-[var(--theme-ref-text-default)] font-['Open_Sans']">{t('teamOverview.name')}</th>
                <th className="px-6 py-5 text-left text-sm font-bold text-[var(--theme-ref-text-default)] font-['Open_Sans']">{t('teamOverview.employeeNumber')}</th>
                <th className="px-6 py-5 text-left text-sm font-bold text-[var(--theme-ref-text-default)] font-['Open_Sans']">{t('teamOverview.function')}</th>
                <th className="px-6 py-5 text-left text-sm font-bold text-[var(--theme-ref-text-default)] font-['Open_Sans']">{t('teamOverview.contractData')}</th>
                <th className="px-6 py-5 text-left text-sm font-bold text-[var(--theme-ref-text-default)] font-['Open_Sans']">{t('teamOverview.lastChange')}</th>
                <th className="px-8 py-5 text-right text-sm font-bold text-[var(--theme-ref-text-default)] font-['Open_Sans']">{t('teamOverview.action')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--theme-ref-border-moderate)]">
              {filteredMembers.map((member, idx) => (
                <tr 
                  key={`${member.id}-${idx}`} 
                  onClick={() => onMemberClick(member)}
                  className={`group hover:bg-[var(--theme-ref-fill-default-muted)] transition-colors cursor-pointer ${idx % 2 === 1 ? 'bg-[#f7f7f7]' : 'bg-white'}`}
                >
                  <td className="px-8 py-4">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold text-[var(--theme-ref-text-default)] font-['Open_Sans']">{member.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-[var(--theme-ref-text-secondary)] font-medium font-['Open_Sans']">{member.persoonsnummer}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-[var(--theme-ref-text-secondary)] font-medium font-['Open_Sans']">{member.functie}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-[var(--theme-ref-text-secondary)] font-medium font-['Open_Sans']">{member.contractData}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-[var(--theme-ref-text-secondary)] font-medium font-['Open_Sans']">{member.lastChange}</span>
                  </td>
                  <td className="px-8 py-4 text-right">
                    <button className="bg-white border border-[#8a8a8a] hover:bg-[var(--theme-ref-fill-default-muted)] text-[var(--theme-ref-text-default)] px-4 py-2 rounded-lg text-xs font-bold shadow-sm transition-all cursor-pointer">
                      {t('teamOverview.scheduleMeeting')}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredMembers.length === 0 && (
          <div className="py-20 text-center space-y-4">
            <div className="inline-flex items-center justify-center size-16 rounded-full bg-[var(--theme-ref-fill-default-muted)] text-[var(--theme-ref-text-secondary)]">
              <Search size={32} />
            </div>
            <p className="text-[var(--theme-ref-text-secondary)] font-medium font-['Open_Sans']">{t('teamOverview.noResults')} "{searchTerm}"</p>
          </div>
        )}
      </div>
    </main>
  );
};