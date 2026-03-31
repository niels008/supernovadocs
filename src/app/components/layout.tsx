import React, { useState, useRef, useEffect } from 'react';
import { Home, Globe, User, ChevronDown } from 'lucide-react';
import svgPaths from "../../imports/svg-6vhj2x5s08";
import { useLanguage } from '../contexts/language-context';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'default';
  size?: 'small' | 'large';
  icon?: React.ReactNode;
}

const Button = ({ 
  children, 
  variant = 'default', 
  size = 'small', 
  icon,
  className = '', 
  ...props 
}: ButtonProps) => {
  const baseStyles = "inline-flex items-center justify-center gap-2 font-['Open_Sans'] font-bold rounded-[8px] transition-all active:scale-95 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer";
  
  const sizeStyles = {
    small: "h-[32px] px-4 text-xs",
    large: "h-[48px] px-6 text-sm"
  };

  const variantStyles = {
    primary: "bg-[var(--theme-ref-fill-primary-enabled)] text-[var(--theme-ref-text-inverse)] hover:bg-[var(--theme-ref-fill-primary-hover)] border-none shadow-elevation-sm",
    secondary: "bg-transparent text-[var(--theme-ref-text-emphasis)] border-2 border-[var(--theme-ref-border-primary-enabled)] hover:bg-[var(--theme-ref-fill-default-hover)]",
    tertiary: "bg-transparent text-[var(--theme-ref-text-emphasis)] shadow-none hover:underline px-0 border-none",
    default: "bg-[var(--theme-ref-fill-default-enabled)] text-[var(--theme-ref-text-default)] border border-[var(--theme-ref-border-default-enabled)] hover:bg-[var(--theme-ref-fill-default-hover)]"
  };

  return (
    <button 
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </button>
  );
};

interface LayoutProps {
  children: React.ReactNode;
  activeView?: 'dashboard' | 'team';
  onViewChange?: (view: 'dashboard' | 'team') => void;
  onHomeClick?: () => void;
}

export const Layout = ({ children, activeView = 'dashboard', onViewChange, onHomeClick }: LayoutProps) => {
  const { language, setLanguage, t } = useLanguage();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const settingsRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (settingsRef.current && !settingsRef.current.contains(event.target as Node)) {
        setIsSettingsOpen(false);
      }
    };

    if (isSettingsOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isSettingsOpen]);
  
  return (
    <div className="min-h-screen bg-[var(--theme-ref-fill-default-muted)] font-['Open_Sans',sans-serif]">
      {/* Top Navbar */}
      <nav className="bg-[var(--theme-ref-fill-default-enabled)] border-b border-[var(--theme-ref-border-moderate)] h-16 px-6 flex items-center justify-between sticky top-0 z-30 shadow-elevation-sm">
        <div className="flex items-center gap-10">
          <div className="h-8 flex items-center">
            <svg width="144" height="32" viewBox="0 0 144 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-auto">
              <path d="M38.2062 28.0242L45.8668 16C44.8486 14.3515 49.6001 21.8182 35.6849 0H20.4122H0.048584L10.2304 16L20.4122 32H35.6849L38.2062 28.0242ZM25.5031 16L28.0728 11.9758L30.6425 16L28.0728 20.0242L25.5031 16Z" fill="#F4CD4E"/>
              <path d="M35.6848 0L28.0242 11.9758L30.5939 16H45.8666C44.7999 14.3515 49.5514 21.8182 35.6848 0Z" fill="#009F93"/>
              <path d="M30.5941 16.0004L28.0244 20.0247L35.6365 32.0004C49.6002 10.0368 44.7517 17.6489 45.8184 16.0004H30.5941Z" fill="#0E7F88"/>
              <path d="M28.0242 11.9758L20.4121 0H35.6848L28.0242 11.9758Z" fill="#8CB501"/>
              <path d="M35.6364 32.0002H20.4121L28.0242 20.0244L35.6364 32.0002Z" fill="#EF564B"/>
              <path d="M25.503 16H25.4545H10.2302L20.412 32L28.0242 20.0242L25.503 16Z" fill="#F97C00"/>
              <path d="M20.4121 0H0L10.1818 16L10.2303 15.9515V16H25.4545H25.503L28.0242 11.9758L20.4121 0Z" fill="#F4CD4E"/>
              <text x="56" y="23" className="font-['Ubuntu'] font-bold text-[18px]" fill="#252626">Youforce</text>
            </svg>
          </div>
          <div className="h-full flex items-center">
            <div 
              onClick={onHomeClick}
              className="h-full flex items-center gap-3 px-4 cursor-pointer text-[var(--theme-ref-text-default)] hover:text-[var(--theme-ref-text-emphasis)] transition-colors group"
            >
              <div className="text-current opacity-60 group-hover:opacity-100 group-hover:text-[var(--theme-ref-text-emphasis)]">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d={svgPaths.p1750af80} fill="currentColor" />
                </svg>
              </div>
              <span className="font-semibold">{t('nav.home')}</span>
            </div>
          </div>
        </div>
        
        {/* Personal Settings with Language Dropdown */}
        <div className="relative flex items-center gap-2" ref={settingsRef}>
          <div 
            onClick={() => setIsSettingsOpen(!isSettingsOpen)}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="size-8 rounded-full border border-[var(--theme-ref-border-moderate)] flex items-center justify-center text-[var(--theme-ref-text-secondary)]">
              <User size={18} />
            </div>
            <ChevronDown size={16} className={`text-[var(--theme-ref-text-secondary)] transition-transform ${isSettingsOpen ? 'rotate-180' : ''}`} />
          </div>
          
          {isSettingsOpen && (
            <div className="absolute right-0 top-full mt-2 bg-[var(--theme-ref-fill-default-enabled)] border border-[var(--theme-ref-border-moderate)] shadow-elevation-sm rounded-lg overflow-hidden min-w-[200px] z-50">
              <div className="py-2">
                <div 
                  onClick={() => {
                    setLanguage('nl');
                    setIsSettingsOpen(false);
                  }}
                  className={`flex items-center gap-3 px-4 py-3 hover:bg-[var(--theme-ref-fill-default-hover)] cursor-pointer transition-colors ${language === 'nl' ? 'bg-[var(--theme-ref-fill-info-weak)]' : ''}`}
                >
                  <Globe size={16} className="text-[var(--theme-ref-text-secondary)]" />
                  <span className="text-sm font-['Open_Sans'] text-[var(--theme-ref-text-default)]">Nederlands</span>
                  {language === 'nl' && (
                    <div className="ml-auto w-2 h-2 rounded-full bg-[var(--theme-ref-fill-primary-enabled)]" />
                  )}
                </div>
                <div 
                  onClick={() => {
                    setLanguage('en');
                    setIsSettingsOpen(false);
                  }}
                  className={`flex items-center gap-3 px-4 py-3 hover:bg-[var(--theme-ref-fill-default-hover)] cursor-pointer transition-colors ${language === 'en' ? 'bg-[var(--theme-ref-fill-info-weak)]' : ''}`}
                >
                  <Globe size={16} className="text-[var(--theme-ref-text-secondary)]" />
                  <span className="text-sm font-['Open_Sans'] text-[var(--theme-ref-text-default)]">English</span>
                  {language === 'en' && (
                    <div className="ml-auto w-2 h-2 rounded-full bg-[var(--theme-ref-fill-primary-enabled)]" />
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Sub Header */}
      <div className="bg-[var(--theme-ref-fill-default-enabled)] border-b border-[var(--theme-ref-border-moderate)] h-12 px-10 flex items-center gap-10 text-sm font-medium text-[var(--theme-ref-text-default)] sticky top-16 z-20">
        <span className="cursor-pointer hover:text-[var(--theme-ref-text-emphasis)]">{t('nav.hrCycle')}</span>
        <button 
          onClick={() => onViewChange?.('dashboard')}
          className={`h-full flex items-center px-1 transition-all cursor-pointer ${
            activeView === 'dashboard' 
            ? 'text-[var(--theme-ref-text-emphasis)] border-b-2 border-[var(--theme-ref-text-emphasis)] font-bold' 
            : 'hover:text-[var(--theme-ref-text-emphasis)]'
          }`}
        >
          {t('nav.talentMatrix')}
        </button>
        <button 
          onClick={() => onViewChange?.('team')}
          className={`h-full flex items-center px-1 transition-all cursor-pointer ${
            activeView === 'team' 
            ? 'text-[var(--theme-ref-text-emphasis)] border-b-2 border-[var(--theme-ref-text-emphasis)] font-bold' 
            : 'hover:text-[var(--theme-ref-text-emphasis)] opacity-50'
          }`}
        >
          {t('nav.yourTeam')}
        </button>
      </div>

      {children}
    </div>
  );
};