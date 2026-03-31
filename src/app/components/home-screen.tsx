import React, { useState, useMemo, useEffect, useRef } from 'react';
import svgPaths from "../../imports/svg-6vhj2x5s08";
import svgPathsHr from "../../imports/svg-9sgzm7reqa";
import imgWhitelabeling from "figma:asset/c55bfdb0d0d261b5225422a11dab5e703bfe7640.png";
import imgBackgroundImage from "figma:asset/b8a7e0028a6e222440a65d397cefc2b1880c0411.png";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ChevronDown, Star, HelpCircle, User, Clock, ChevronRight, MoreVertical, Globe } from 'lucide-react';
import { toast } from "sonner";
import { SearchField } from './search-field';
import { useLanguage } from '../contexts/language-context';

type PortalMode = 'hr-others' | 'personal' | 'admin';

interface MenuItem {
  nameKey: string;
  subItems: string[];
}

interface Notification {
  titleKey: string;
  descKey: string;
  time: string;
  unread: boolean;
  hasChevron: boolean;
  link?: string;
}

export const HomeScreen = ({ onNavigate }: { onNavigate?: (view: any) => void }) => {
  const { language, setLanguage, t } = useLanguage();
  const [portalMode, setPortalMode] = useState<PortalMode>('hr-others');
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const [menuSearch, setMenuSearch] = useState('');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const settingsRef = useRef<HTMLDivElement>(null);
  
  // State for favorites per mode - use translation keys
  const [favoritesState, setFavoritesState] = useState<{ [key in PortalMode]: string[] }>({
    personal: ['menu.personal.leave'],
    'hr-others': ['menu.hr.occupancyOverview'],
    admin: ['menu.hr.occupancyOverview', 'menu.hr.checkExpenses', 'menu.hr.employeeCard']
  });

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

  const adminMenuItems: MenuItem[] = [
    { 
      nameKey: "menu.admin.authorization", 
      subItems: [
        "menu.admin.authorizationPersonnelFile",
        "menu.admin.authorizationManagement",
        "menu.admin.roleAssignmentHistory",
        "menu.admin.manageReplacement"
      ] 
    },
    { 
      nameKey: "menu.admin.configuration", 
      subItems: [
        "menu.admin.configExpenses",
        "menu.admin.configFlexibleBenefits",
        "menu.admin.configHRCycleForms",
        "menu.admin.configWorkedDays",
        "menu.admin.configHouseStyle",
        "menu.admin.configPersonnelFile",
        "menu.admin.configHomeProcesses",
        "menu.admin.configProfile",
        "menu.admin.configSalarySimulator",
        "menu.admin.configLeave",
        "menu.admin.configReplacement",
        "menu.admin.configHRCycleQuestions",
        "menu.admin.configTalentMatrix",
        "menu.admin.configYouforce",
        "menu.admin.configYouforceAssistant",
        "menu.admin.configAbsence"
      ] 
    },
    { 
      nameKey: "menu.admin.filesDocuments", 
      subItems: [
        "menu.admin.payslipMailOverview",
        "menu.admin.templateManagement"
      ] 
    },
    { 
      nameKey: "menu.admin.userManagement", 
      subItems: [
        "menu.admin.userManagementMain",
        "menu.admin.downloadUserOverview",
        "menu.admin.createUserOverviews",
        "menu.admin.bulkDeleteUsers",
        "menu.admin.orgStructureHistory",
        "menu.admin.bulkUserManagementLog"
      ] 
    },
    { 
      nameKey: "menu.admin.hrBenefits", 
      subItems: [
        "menu.admin.sendInboxNotifications",
        "menu.admin.workflows"
      ] 
    },
    { 
      nameKey: "menu.admin.hrCorePayroll", 
      subItems: [
        "menu.admin.fileExchange",
        "menu.admin.paymentManager",
        "menu.admin.taxFiling",
        "menu.admin.pensionFilingAPG",
        "menu.admin.forecast",
        "menu.admin.salary",
        "menu.admin.salarySetup",
        "menu.admin.specificationManager",
        "menu.admin.upa"
      ] 
    },
    { 
      nameKey: "menu.admin.integrations", 
      subItems: [
        "menu.admin.fileAPIManagement"
      ] 
    },
    { 
      nameKey: "menu.admin.reports", 
      subItems: [
        "menu.admin.authorizationMI",
        "menu.admin.talentSuiteReportSettings",
        "menu.admin.talentSuiteReports"
      ] 
    },
    { 
      nameKey: "menu.admin.absence", 
      subItems: [
        "menu.admin.onboardingAbsenceManagement",
        "menu.admin.siviMessages",
        "menu.admin.uwvDigiZSM",
        "menu.admin.absenceManagement"
      ] 
    }
  ];

  const hrOthersMenuItems: MenuItem[] = [
    { 
      nameKey: "menu.hr.validation", 
      subItems: ["menu.hr.bigRegisterValidation", "menu.hr.skjRegisterValidation"] 
    },
    { 
      nameKey: "menu.hr.absence", 
      subItems: [
        "menu.hr.reportRecovered", "menu.hr.reportSick", "menu.hr.absenceManagement", "menu.hr.absenceTasks", 
        "menu.hr.absenceOverview", "menu.hr.requestMaternityLeave", "menu.hr.correctMaternityLeave", 
        "menu.hr.deleteMaternityLeave", "menu.hr.recordActualBirthDate"
      ] 
    },
    { 
      nameKey: "menu.hr.expenses", 
      subItems: ["menu.hr.checkExpenses", "menu.hr.expensesOverview"] 
    },
    { 
      nameKey: "menu.hr.employeeData", 
      subItems: ["menu.hr.myTeam", "menu.hr.employeeCard", "menu.hr.personnelFile"] 
    },
    { 
      nameKey: "menu.hr.employeeDevelopment", 
      subItems: [
        "menu.hr.trainingManagement", 
        "menu.hr.hrCycleOverview",
        "menu.hr.talentMatrix"
      ] 
    },
    { 
      nameKey: "menu.hr.contractChanges", 
      subItems: [
        "menu.hr.extendConvertTemp", "menu.hr.changeContract", 
        "menu.hr.changePNILAgreement", "menu.hr.digitalSigningDemo", "menu.hr.digitalSignature"
      ] 
    },
    { 
      nameKey: "menu.hr.leaveVacation", 
      subItems: ["menu.hr.leave", "menu.hr.occupancyOverview", "menu.hr.leaveOverview", "menu.hr.assignLeaveScheme", "menu.hr.leaveBalancePerDept"] 
    },
    { 
      nameKey: "menu.hr.onboarding", 
      subItems: ["menu.hr.newEmployee", "menu.hr.recruitmentSelection", "menu.hr.newEmployeeShort", "menu.hr.done"] 
    },
    { 
      nameKey: "menu.hr.pendingRequests", 
      subItems: ["menu.hr.archive", "menu.hr.done", "menu.hr.leave", "menu.hr.checkExpenses"] 
    },
    { 
      nameKey: "menu.hr.hrCorePayroll", 
      subItems: ["menu.hr.hrCore", "menu.hr.salaryFile", "menu.hr.hrCoreNext", "menu.hr.orgStructure"] 
    },
    { 
      nameKey: "menu.hr.reports", 
      subItems: ["menu.hr.absenceOverview", "menu.hr.adHocReports", "menu.hr.reportsMain"] 
    },
    { 
      nameKey: "menu.hr.replacement", 
      subItems: ["menu.hr.replacementOverview", "menu.hr.setReplacement"] 
    },
    { 
      nameKey: "menu.hr.selfServiceWf", 
      subItems: ["menu.hr.workflows"] 
    },
    { 
      nameKey: "menu.hr.usefulLinks", 
      subItems: ["menu.hr.vismaRaet", "menu.hr.recruitmentSelection"] 
    }
  ];

  const personalMenuItems: MenuItem[] = [
    { 
      nameKey: "menu.personal.expenses", 
      subItems: [
        "menu.personal.submitKilometerClaim", "menu.personal.submitCostClaim", "menu.personal.expensesOverview", 
        "menu.personal.submitWorkedDays", "menu.personal.babs", "menu.personal.availabilityServicePicket", 
        "menu.personal.outsideWorkWindowCompensation", "menu.personal.irregularityAllowance", "menu.personal.specialOverworkRegulation", 
        "menu.personal.timeForTime", "menu.personal.submitClaim"
      ] 
    },
    { 
      nameKey: "menu.personal.leave", 
      subItems: [
        "menu.personal.leave", "menu.personal.leaveOverview", "menu.personal.occupancyOverview", "menu.personal.buyLeaveDays", 
        "menu.personal.careLeave", "menu.personal.requestSavingsLeave", "menu.personal.requestExtraLeave", 
        "menu.personal.adjustPaidParentalLeave", "menu.personal.requestPaidParentalLeave", 
        "menu.personal.partnerPaternityLeave", "menu.personal.parentalLeaveGovernment", "menu.personal.takeParentalLeave"
      ] 
    },
    { 
      nameKey: "menu.personal.salary", 
      subItems: ["menu.personal.salaryFile", "menu.personal.calculateSalary"] 
    },
    { 
      nameKey: "menu.personal.flexibleWorkConditions", 
      subItems: [
        "menu.personal.buyLeaveDays", "menu.personal.bike", "menu.personal.trainingStudyCosts", "menu.personal.homeWorkplace", 
        "menu.personal.reimbursementTravelCosts", "menu.personal.unionContribution", "menu.personal.flexibleWorkConditions", 
        "menu.personal.partialABPChoicePension", "menu.personal.requestGenerationPact", "menu.personal.done"
      ] 
    },
    { 
      nameKey: "menu.personal.absence", 
      subItems: ["menu.personal.personalAbsence", "menu.personal.reportSick", "menu.personal.reportRecovered", "menu.personal.requestMaternityLeave", "menu.personal.correctMaternityLeave"] 
    },
    { 
      nameKey: "menu.personal.dossier", 
      subItems: [
        "menu.personal.personnelFile", "menu.personal.requestEmployerStatementHousing", "uploadDiplomaCertificate", 
        "uploadDeclareBIG", "uploadDeclareVOG", "employeeFile"
      ] 
    },
    { 
      nameKey: "menu.personal.personalDevelopment", 
      subItems: ["menu.personal.trainingStudyCosts", "uploadDiplomaCertificate", "trainingManagement", "hrCycleOverview"] 
    },
    { 
      nameKey: "menu.personal.myData", 
      subItems: [
        "menu.personal.personalData", "menu.personal.contactData", "menu.personal.addressData", "menu.personal.emergencyContacts", 
        "menu.personal.paymentData", "menu.personal.childData", "menu.personal.leaseCar", "menu.personal.changeWorkPattern", 
        "menu.personal.done", "menu.personal.archive", "menu.personal.workflows", "uploadDeclareSKJ"
      ] 
    },
    { 
      nameKey: "menu.personal.usefulLinks", 
      subItems: ["menu.personal.communityYouforce"] 
    }
  ];

  const personalNotifications: Notification[] = [
    { titleKey: "home.annualReviewAvailable", descKey: "home.reviewDocumentWithManager", time: "1 uur", unread: true, hasChevron: true },
    { titleKey: "home.expenseClaimApproved", descKey: "home.expenseClaimProcessed", time: "1 dag", unread: true, hasChevron: true },
    { titleKey: "home.checkExpenseClaim", descKey: "home.expenseClaimRejected", time: "1 week", unread: true, hasChevron: true },
    { titleKey: "home.leaveRequestRejected", descKey: "home.checkLeaveRequest", time: "3 weken", unread: true, hasChevron: true },
    { titleKey: "home.vogApproved", descKey: "home.vogPaymentAndDossier", time: "3 weken", unread: false, hasChevron: true },
  ];

  const hrOthersNotifications: Notification[] = [
    { titleKey: "home.newCAOAvailable", descKey: "home.viewCAOAtUsefulLinks", time: "10 min", unread: true, hasChevron: false },
    { titleKey: "home.fillTalentMatrix", descKey: "home.fillTalentMatrixForTeam", time: "12 min", unread: true, hasChevron: true, link: "dashboard" },
    { titleKey: "home.annualReviewNaomi", descKey: "home.fillReviewFormWithNaomi", time: "15 min", unread: true, hasChevron: true },
    { titleKey: "home.contractRenewal", descKey: "home.jannieContractEnds", time: "36 min", unread: true, hasChevron: true },
    { titleKey: "home.checkExpenseClaim", descKey: "home.harryExpenseClaim", time: "1 uur", unread: false, hasChevron: true },
    { titleKey: "home.checkExpenseClaim", descKey: "home.freddyExpenseClaim", time: "1 week", unread: false, hasChevron: true },
  ];

  const notifications = portalMode === 'personal' ? personalNotifications : hrOthersNotifications;

  const filteredMenuItems = useMemo(() => {
    let baseItems;
    if (portalMode === 'hr-others') baseItems = hrOthersMenuItems;
    else if (portalMode === 'personal') baseItems = personalMenuItems;
    else baseItems = adminMenuItems;

    if (!menuSearch) return baseItems;

    return baseItems.filter(item => {
      const matchCategory = item.nameKey.toLowerCase().includes(menuSearch.toLowerCase());
      const matchSubItems = item.subItems.some(sub => sub.toLowerCase().includes(menuSearch.toLowerCase()));
      return matchCategory || matchSubItems;
    });
  }, [portalMode, menuSearch, hrOthersMenuItems, adminMenuItems, personalMenuItems]);

  const toggleFavorite = (itemName: string) => {
    setFavoritesState(prev => {
      const currentFavs = prev[portalMode];
      const isFav = currentFavs.includes(itemName);
      
      let newFavs;
      if (isFav) {
        newFavs = currentFavs.filter(f => f !== itemName);
        toast.success(`\"${itemName}\" ${t('home.removedFromFavorites')}`);
      } else {
        if (currentFavs.length >= 7) {
          toast.error(t('home.maxFavorites'));
          return prev;
        }
        newFavs = [...currentFavs, itemName];
        toast.success(`\"${itemName}\" ${t('home.addedToFavorites')}`);
      }
      
      return {
        ...prev,
        [portalMode]: newFavs
      };
    });
  };

  const userName = 'Agnes';
  const currentFavorites = favoritesState[portalMode];

  return (
    <div className="flex flex-col min-h-screen bg-[var(--theme-ref-fill-default-muted)] font-['Open_Sans',sans-serif]">
      {/* Navigation Header */}
      <header className="bg-white h-16 border-b border-[var(--theme-ref-border-moderate)] flex items-center justify-between px-6 sticky top-0 z-50">
        <div className="flex items-center gap-10 h-full">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <div className="h-8 w-11 relative">
               <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45.8704 32.0004">
                  <path d={svgPaths.p247de400} fill="#F4CD4E" />
                  <path d={svgPaths.p13fd8300} fill="#009F93" />
                  <path d={svgPaths.p3d185680} fill="#0E7F88" />
                  <path d={svgPaths.p2a30a100} fill="#8CB501" />
                  <path d={svgPaths.p185b3e00} fill="#EF564B" />
                  <path d={svgPaths.p34400f0} fill="#F97C00" />
                  <path d={svgPaths.p3121e880} fill="#F4CD4E" />
              </svg>
            </div>
            <span className="text-[20px] font-semibold text-[var(--theme-ref-text-default)]">Youforce</span>
          </div>

          {/* Nav Links */}
          <div className="h-full flex items-center">
             <div className="h-full border-b-4 border-[var(--theme-ref-text-emphasis)] flex items-center gap-3 px-4">
                <div className="text-[var(--theme-ref-text-emphasis)]">
                   <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d={svgPaths.p1750af80} fill="currentColor" />
                   </svg>
                </div>
                <span className="text-[var(--theme-ref-text-emphasis)] font-semibold">Home</span>
             </div>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <HelpCircle size={24} className="text-[var(--theme-ref-text-secondary)] cursor-pointer" />
          
          <div className="bg-[#dadada] p-0.5 rounded-xl flex items-center gap-2">
            <button 
              onClick={() => { setPortalMode('hr-others'); setMenuSearch(''); setExpandedItem(null); }}
              className={`px-3 py-1.5 text-sm font-semibold transition-all rounded-lg ${portalMode === 'hr-others' ? 'bg-white shadow-sm border border-[var(--theme-ref-border-moderate)]' : ''} text-[var(--theme-ref-text-default)]`}
            >
              {t('home.hrForOthers')}
            </button>
            <button 
              onClick={() => { setPortalMode('personal'); setMenuSearch(''); setExpandedItem(null); }}
              className={`px-3 py-1.5 text-sm font-semibold transition-all rounded-lg ${portalMode === 'personal' ? 'bg-white shadow-sm border border-[var(--theme-ref-border-moderate)]' : ''} text-[var(--theme-ref-text-default)]`}
            >
              {t('home.personal')}
            </button>
            <button 
              onClick={() => { setPortalMode('admin'); setMenuSearch(''); setExpandedItem(null); }}
              className={`px-3 py-1.5 text-sm font-semibold transition-all rounded-lg ${portalMode === 'admin' ? 'bg-white shadow-sm border border-[var(--theme-ref-border-moderate)]' : ''} text-[var(--theme-ref-text-default)]`}
            >
              {t('home.admin')}
            </button>
          </div>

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
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full flex flex-col items-center py-8">
        <div className="w-full max-w-[1248px] flex gap-12 items-start justify-center">
          
          {/* Left Column (880px) */}
          <div className="w-[880px] flex flex-col gap-10">
            {/* Banner Section */}
            <section className="relative w-full h-[200px] rounded-lg overflow-hidden shadow-elevation-sm shrink-0">
              <div className="absolute inset-0 z-0">
                <ImageWithFallback 
                  src={imgBackgroundImage} 
                  alt="Banner background" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="absolute left-6 top-1/2 -translate-y-1/2 z-20 bg-white p-4 rounded-lg shadow-elevation-sm flex items-center gap-2">
                <span className="text-[20px] text-[var(--theme-ref-text-default)]">{t('home.goodAfternoon')}</span>
                <span className="text-[20px] font-semibold text-[var(--theme-ref-text-default)]">{userName}</span>
              </div>
            </section>

            {/* Grid Row: Favorieten & Menu */}
            <div className="flex gap-12 items-start">
              {/* Favorieten Block */}
              <section className="w-[416px] rounded-lg overflow-hidden shadow-elevation-sm bg-white border border-[var(--theme-ref-border-moderate)] shrink-0">
                <div className="bg-[var(--theme-ref-fill-brand-primary)] px-8 py-5">
                  <h2 className="text-white text-[20px]">
                    {t('home.favorites')} ({currentFavorites.length}/7)
                  </h2>
                </div>
                <div className="p-4 flex flex-col min-h-[120px]">
                  {currentFavorites.map((item, index) => (
                    <div 
                      key={index} 
                      onClick={() => toggleFavorite(item)}
                      className="flex items-center justify-between py-3 px-4 hover:bg-[var(--theme-ref-fill-default-hover)] rounded-lg transition-colors group cursor-pointer"
                    >
                      <span className="text-[var(--theme-ref-text-default)]">{t(item)}</span>
                      <Star size={20} className="text-[var(--theme-ref-text-brand-primary)] fill-[var(--theme-ref-text-brand-primary)] transition-transform group-hover:scale-110" />
                    </div>
                  ))}
                  {currentFavorites.length === 0 && (
                    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                      <Star size={32} className="text-[var(--theme-ref-border-moderate)] mb-2" />
                      <p className="text-[var(--theme-ref-text-secondary)] text-sm italic">
                        {t('home.noFavorites')}
                      </p>
                    </div>
                  )}
                </div>
              </section>

              {/* Menu Block */}
              <section className="w-[416px] rounded-lg overflow-hidden shadow-elevation-sm bg-white border border-[var(--theme-ref-border-moderate)] shrink-0">
                <div className="bg-[var(--theme-ref-fill-brand-primary)] px-8 py-4">
                  <SearchField 
                    value={menuSearch}
                    onChange={(e) => setMenuSearch(e.target.value)}
                    placeholder="Search here"
                    fullWidth
                  />
                </div>
                <div className="p-2 h-[476px] overflow-y-auto custom-scrollbar flex flex-col gap-2">
                  {filteredMenuItems.map((item, index) => {
                    const isExpanded = menuSearch ? true : expandedItem === item.nameKey;
                    const hasNotification = portalMode === 'admin' && item.nameKey === 'menu.admin.absence';
                    
                    return (
                      <div key={index} className="flex flex-col">
                        <div 
                          onClick={() => setExpandedItem(isExpanded ? null : item.nameKey)}
                          className={`flex items-center justify-between p-3 hover:bg-[var(--theme-ref-fill-default-muted)] rounded-xl transition-colors cursor-pointer ${isExpanded ? 'bg-[var(--theme-ref-fill-default-muted)] rounded-b-none' : ''}`}
                        >
                          <div className="flex-1 flex items-center gap-3">
                            <span className={`text-[var(--theme-ref-text-default)] ${isExpanded ? 'font-bold' : ''}`}>
                              {t(item.nameKey)}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                             <ChevronDown 
                                size={20} 
                                className={`text-[var(--theme-ref-text-secondary)] transition-transform ${isExpanded ? 'rotate-180' : ''}`} 
                              />
                              {hasNotification && (
                                null
                              )}
                          </div>
                        </div>
                        {isExpanded && item.subItems.length > 0 && (
                          <div className="bg-[var(--theme-ref-fill-default-muted)] rounded-b-xl pb-4 px-3 flex flex-col gap-2">
                            {item.subItems
                              .filter(sub => t(sub).toLowerCase().includes(menuSearch.toLowerCase()))
                              .map((subItem, subIndex) => {
                                const isSubFav = currentFavorites.includes(subItem);
                                return (
                                  <div 
                                    key={subIndex} 
                                    onClick={() => {
                                      if ((subItem === "menu.admin.configTalentMatrix" || subItem === "Talent Matrix (9grid)") && onNavigate) {
                                        // Vanuit Beheer menu: ga naar configuratie pagina
                                        // Vanuit HR voor anderen menu: ga naar dashboard
                                        onNavigate(portalMode === 'admin' ? 'talentmatrix' : 'dashboard');
                                      } else if ((subItem === "menu.hr.talentMatrix" || subItem === "9-Grid") && onNavigate) {
                                        onNavigate('dashboard');
                                      } else if ((subItem === "menu.hr.hrCycleOverview" || subItem === "menu.hr.myTeam") && onNavigate) {
                                        onNavigate('team');
                                      }
                                    }}
                                    className="flex items-center justify-between py-2 px-6 hover:bg-[var(--theme-ref-fill-default-hover)] rounded-lg group cursor-pointer"
                                  >
                                    <span 
                                      className="flex-1 text-sm text-[var(--theme-ref-text-default)]"
                                    >
                                      {t(subItem)}
                                    </span>
                                    <Star 
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        toggleFavorite(subItem);
                                      }}
                                      size={14} 
                                      className={`${isSubFav ? 'text-[var(--theme-ref-text-brand-primary)] fill-[var(--theme-ref-text-brand-primary)]' : 'text-[var(--theme-ref-text-secondary)] opacity-0 group-hover:opacity-100'} transition-all`} 
                                    />
                                  </div>
                                );
                              })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                  {filteredMenuItems.length === 0 && (
                    <div className="p-8 text-center text-[var(--theme-ref-text-secondary)] text-sm italic">
                      {t('home.noResults')} "{menuSearch}"
                    </div>
                  )}
                </div>
              </section>
            </div>
          </div>

          {/* Right Column: Inbox (320px) */}
          {portalMode !== 'admin' && (
            <section className="w-[320px] rounded-lg overflow-hidden shadow-elevation-sm bg-white border border-[var(--theme-ref-border-moderate)] flex flex-col shrink-0 self-stretch">
              {/* Inbox Header */}
              <div className="bg-[var(--theme-ref-fill-brand-primary)] px-8 py-5 flex items-center justify-between relative">
                <h2 className="text-white text-[20px]">{t('home.inbox')}</h2>
                <div className="flex items-center gap-2 text-white">
                  <div className="bg-[var(--theme-ref-fill-warning-strong)] w-[9px] h-[9px] rounded-full mt-0.5"></div>
                  <span className="font-semibold text-[16px]">
                    {notifications.filter(n => n.unread).length} {t('home.unread')}
                  </span>
                  <ChevronDown size={16} className="rotate-180" />
                </div>
              </div>

              {/* Filters / Segmented Control */}
              <div className="p-4 bg-white border-b border-[var(--theme-ref-border-moderate)]">
                <div className="bg-[var(--theme-ref-border-strong)] p-1 rounded-xl flex items-center w-full gap-2">
                  <button className="flex-1 bg-white shadow-sm rounded-lg py-2 text-sm font-bold text-[var(--theme-ref-text-default)]">{t('home.allNotifications')}</button>
                  <button className="flex-1 py-2 text-sm font-bold text-[var(--theme-ref-text-secondary)]">{t('home.tasks')}</button>
                </div>
              </div>

              {/* Inbox List */}
              <div className="flex-1 overflow-y-auto max-h-[716px] custom-scrollbar bg-white">
                {notifications.map((notif, idx) => (
                  <div key={idx} className="flex flex-col">
                    {idx > 0 && <div className="mx-4 border-t border-[var(--theme-ref-border-moderate)]"></div>}
                    <div 
                      onClick={() => {
                        if (notif.link && onNavigate) {
                          onNavigate(notif.link);
                        }
                      }}
                      className="p-4 hover:bg-[var(--theme-ref-fill-default-muted)] transition-colors cursor-pointer group flex gap-4"
                    >
                      <div className="flex-1 space-y-1">
                        <div className="flex items-start justify-between">
                          <h3 className="text-[16px] font-semibold text-[var(--theme-ref-text-default)] leading-[24px] pr-2">{t(notif.titleKey)}</h3>
                          <div className="flex items-center gap-1 shrink-0 pt-1">
                            {notif.unread && <div className="w-[9px] h-[9px] bg-[var(--theme-ref-fill-warning-moderate)] rounded-full"></div>}
                            <span className="text-[14px] text-[var(--theme-ref-text-link)] leading-[18px] whitespace-nowrap">{notif.time}</span>
                            {notif.hasChevron && <ChevronRight size={16} className="text-[var(--theme-ref-text-link-hover)]" />}
                            <MoreVertical size={18} className="text-[var(--theme-ref-text-secondary)]" />
                          </div>
                        </div>
                        <p className="text-[14px] text-[var(--theme-ref-text-default)] leading-[18px] opacity-80">{t(notif.descKey)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 flex flex-col justify-center items-center bg-[var(--theme-ref-fill-default-muted)] gap-6">
          
      </footer>
    </div>
  );
};