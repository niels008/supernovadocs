import svgPaths from "./svg-7d979cinsv";

function Wrapper() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Wrapper">
      <div className="absolute inset-[0_-1.58%_-1.59%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.2522 16.2543">
          <g id="Wrapper">
            <path d={svgPaths.pa182b80} id="Icon" stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function DynIconSearch() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Dyn-icon-search">
      <Wrapper />
    </div>
  );
}

function Text() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-h-px min-w-px relative" data-name="Text">
      <p className="flex-[1_0_0] font-['Open_Sans:Regular',sans-serif] h-[19px] leading-[normal] min-h-px min-w-px not-italic overflow-hidden relative text-[#252626] text-[14px] text-ellipsis whitespace-nowrap">Search here</p>
    </div>
  );
}

function PSearch() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-[32px] min-w-px relative rounded-[16px]" data-name="P_Search">
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="flex flex-row items-center min-h-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center min-h-[inherit] px-[16px] py-[6px] relative w-full">
          <DynIconSearch />
          <Text />
        </div>
      </div>
    </div>
  );
}

function ContentBlockHeader() {
  return (
    <div className="bg-[#116fae] content-stretch flex h-[64px] items-center overflow-clip px-[32px] relative rounded-tl-[8px] rounded-tr-[8px] shrink-0 w-[416px]" data-name="Content block header">
      <PSearch />
    </div>
  );
}

function HeaderMenuTest() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="HeaderMenuTest">
      <ContentBlockHeader />
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px relative" data-name="Content">
      <div className="flex flex-col font-['Ubuntu:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">Autorisatie</p>
      </div>
    </div>
  );
}

function Wrapper1() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Wrapper">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Wrapper">
          <path d={svgPaths.p32199800} id="icon" stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function DynIcon24ChevronDown() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[24px]" data-name="dyn-icon-24-chevron-down">
      <Wrapper1 />
    </div>
  );
}

function NotificationDot() {
  return <div className="-translate-x-1/2 absolute bg-[#ca7900] left-[calc(50%-75px)] opacity-0 rounded-[99px] size-[8px] top-[6px]" data-name="Notification dot" />;
}

function Body() {
  return (
    <div className="h-[48px] relative rounded-[12px] shrink-0 w-full" data-name="Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[12px] relative size-full">
          <Content />
          <DynIcon24ChevronDown />
          <NotificationDot />
        </div>
      </div>
    </div>
  );
}

function Autorisatie() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative rounded-[12px] shrink-0 w-full" data-name="#autorisatie">
      <Body />
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px relative" data-name="Content">
      <div className="flex flex-col font-['Ubuntu:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">Configuratie</p>
      </div>
    </div>
  );
}

function Wrapper2() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Wrapper">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Wrapper">
          <path d={svgPaths.p32199800} id="icon" stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function DynIcon24ChevronDown1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative size-[24px]" data-name="dyn-icon-24-chevron-down">
      <Wrapper2 />
    </div>
  );
}

function NotificationDot1() {
  return <div className="-translate-x-1/2 absolute bg-[#ca7900] left-[calc(50%-75px)] opacity-0 rounded-[99px] size-[8px] top-[6px]" data-name="Notification dot" />;
}

function Body1() {
  return (
    <div className="h-[48px] relative rounded-tl-[12px] rounded-tr-[12px] shrink-0 w-full" data-name="Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[12px] relative size-full">
          <Content1 />
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none rotate-180">
              <DynIcon24ChevronDown1 />
            </div>
          </div>
          <NotificationDot1 />
        </div>
      </div>
    </div>
  );
}

function ToggleStarBorder() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="toggle/star_border">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="toggle/star_border" />
      </svg>
    </div>
  );
}

function FavToggle() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center max-w-[24px] opacity-0 p-[8px] relative shrink-0" data-name="Fav toggle">
      <ToggleStarBorder />
    </div>
  );
}

function SubMenuItem() {
  return (
    <div className="h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="sub menu item 01">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[4px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#252626] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden">Configuratie declaraties</p>
          </div>
          <FavToggle />
        </div>
      </div>
    </div>
  );
}

function ToggleStarBorder1() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="toggle/star_border">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="toggle/star_border" />
      </svg>
    </div>
  );
}

function FavToggle1() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center max-w-[24px] opacity-0 p-[8px] relative shrink-0" data-name="Fav toggle">
      <ToggleStarBorder1 />
    </div>
  );
}

function SubMenuItem1() {
  return (
    <div className="h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="sub menu item 02">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[4px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#252626] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden">Configuratie Flex Benefits</p>
          </div>
          <FavToggle1 />
        </div>
      </div>
    </div>
  );
}

function ToggleStarBorder2() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="toggle/star_border">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="toggle/star_border" />
      </svg>
    </div>
  );
}

function FavToggle2() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center max-w-[24px] opacity-0 p-[8px] relative shrink-0" data-name="Fav toggle">
      <ToggleStarBorder2 />
    </div>
  );
}

function SubMenuItem2() {
  return (
    <div className="h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="sub menu item 03">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[4px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#252626] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden">Configuratie gespreksformulieren HR cyclus</p>
          </div>
          <FavToggle2 />
        </div>
      </div>
    </div>
  );
}

function ToggleStarBorder3() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="toggle/star_border">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="toggle/star_border" />
      </svg>
    </div>
  );
}

function FavToggle3() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center max-w-[24px] opacity-0 p-[8px] relative shrink-0" data-name="Fav toggle">
      <ToggleStarBorder3 />
    </div>
  );
}

function SubMenuItem3() {
  return (
    <div className="h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="sub menu item 04">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[4px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#252626] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden">Configuratie gewerkte dagen</p>
          </div>
          <FavToggle3 />
        </div>
      </div>
    </div>
  );
}

function ToggleStarBorder4() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="toggle/star_border">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="toggle/star_border" />
      </svg>
    </div>
  );
}

function FavToggle4() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center max-w-[24px] opacity-0 p-[8px] relative shrink-0" data-name="Fav toggle">
      <ToggleStarBorder4 />
    </div>
  );
}

function SubMenuItem4() {
  return (
    <div className="h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="sub menu item 05">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[4px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#252626] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden">Configuratie HR Assistant</p>
          </div>
          <FavToggle4 />
        </div>
      </div>
    </div>
  );
}

function ToggleStarBorder5() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="toggle/star_border">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="toggle/star_border" />
      </svg>
    </div>
  );
}

function FavToggle5() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center max-w-[24px] opacity-0 p-[8px] relative shrink-0" data-name="Fav toggle">
      <ToggleStarBorder5 />
    </div>
  );
}

function SubMenuItem5() {
  return (
    <div className="h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="sub menu item 06">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[4px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#252626] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden">Configuratie huisstijl</p>
          </div>
          <FavToggle5 />
        </div>
      </div>
    </div>
  );
}

function ToggleStarBorder6() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="toggle/star_border">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="toggle/star_border" />
      </svg>
    </div>
  );
}

function FavToggle6() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center max-w-[24px] opacity-0 p-[8px] relative shrink-0" data-name="Fav toggle">
      <ToggleStarBorder6 />
    </div>
  );
}

function SubMenuItem6() {
  return (
    <div className="h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="sub menu item 07">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[4px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#252626] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden">Configuratie links Mijn Youforce</p>
          </div>
          <FavToggle6 />
        </div>
      </div>
    </div>
  );
}

function ToggleStarBorder7() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="toggle/star_border">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="toggle/star_border" />
      </svg>
    </div>
  );
}

function FavToggle7() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center max-w-[24px] opacity-0 p-[8px] relative shrink-0" data-name="Fav toggle">
      <ToggleStarBorder7 />
    </div>
  );
}

function SubMenuItem7() {
  return (
    <div className="h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="sub menu item 08">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[4px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#252626] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden">Configuratie Personeelsdossier</p>
          </div>
          <FavToggle7 />
        </div>
      </div>
    </div>
  );
}

function ToggleStarBorder8() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="toggle/star_border">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="toggle/star_border" />
      </svg>
    </div>
  );
}

function FavToggle8() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center max-w-[24px] opacity-0 p-[8px] relative shrink-0" data-name="Fav toggle">
      <ToggleStarBorder8 />
    </div>
  );
}

function SubMenuItem8() {
  return (
    <div className="h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="sub menu item 09">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[4px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#252626] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden">Configuratie profiel</p>
          </div>
          <FavToggle8 />
        </div>
      </div>
    </div>
  );
}

function ToggleStarBorder9() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="toggle/star_border">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="toggle/star_border" />
      </svg>
    </div>
  );
}

function FavToggle9() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center max-w-[24px] opacity-0 p-[8px] relative shrink-0" data-name="Fav toggle">
      <ToggleStarBorder9 />
    </div>
  );
}

function SubMenuItem9() {
  return (
    <div className="h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="sub menu item 10">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[4px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#252626] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden">Configuratie Salaris Simulator</p>
          </div>
          <FavToggle9 />
        </div>
      </div>
    </div>
  );
}

function ToggleStarBorder10() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="toggle/star_border">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="toggle/star_border" />
      </svg>
    </div>
  );
}

function FavToggle10() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center max-w-[24px] opacity-0 p-[8px] relative shrink-0" data-name="Fav toggle">
      <ToggleStarBorder10 />
    </div>
  );
}

function SubMenuItem10() {
  return (
    <div className="h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="sub menu item 11">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[4px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#252626] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden">Configuratie verlof</p>
          </div>
          <FavToggle10 />
        </div>
      </div>
    </div>
  );
}

function ToggleStarBorder11() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="toggle/star_border">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="toggle/star_border" />
      </svg>
    </div>
  );
}

function FavToggle11() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center max-w-[24px] opacity-0 p-[8px] relative shrink-0" data-name="Fav toggle">
      <ToggleStarBorder11 />
    </div>
  );
}

function SubMenuItem11() {
  return (
    <div className="h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="sub menu item 12">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[4px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#252626] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden">Configuratie vervanging</p>
          </div>
          <FavToggle11 />
        </div>
      </div>
    </div>
  );
}

function ToggleStarBorder12() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="toggle/star_border">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="toggle/star_border" />
      </svg>
    </div>
  );
}

function FavToggle12() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center max-w-[24px] opacity-0 p-[8px] relative shrink-0" data-name="Fav toggle">
      <ToggleStarBorder12 />
    </div>
  );
}

function SubMenuItem12() {
  return (
    <div className="h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="sub menu item 13">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[4px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#252626] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden">Configuratie vragen bibliotheek HR cyclus</p>
          </div>
          <FavToggle12 />
        </div>
      </div>
    </div>
  );
}

function ToggleStarBorder13() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="toggle/star_border">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="toggle/star_border" />
      </svg>
    </div>
  );
}

function FavToggle13() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center max-w-[24px] opacity-0 p-[8px] relative shrink-0" data-name="Fav toggle">
      <ToggleStarBorder13 />
    </div>
  );
}

function SubMenuItem13() {
  return (
    <div className="h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="sub menu item 14">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[4px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#252626] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden">Configuratie Youforce</p>
          </div>
          <FavToggle13 />
        </div>
      </div>
    </div>
  );
}

function ToggleStarBorder14() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="toggle/star_border">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="toggle/star_border" />
      </svg>
    </div>
  );
}

function FavToggle14() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center max-w-[24px] opacity-0 p-[8px] relative shrink-0" data-name="Fav toggle">
      <ToggleStarBorder14 />
    </div>
  );
}

function SubMenuItem14() {
  return (
    <div className="h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="sub menu item 15">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[4px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#252626] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden">Configuratie ziekteverzuim</p>
          </div>
          <FavToggle14 />
        </div>
      </div>
    </div>
  );
}

function SubmenuContainer() {
  return (
    <div className="relative shrink-0 w-full" data-name="SubmenuContainer">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center px-[12px] relative w-full">
          <SubMenuItem />
          <SubMenuItem1 />
          <SubMenuItem2 />
          <SubMenuItem3 />
          <SubMenuItem4 />
          <SubMenuItem5 />
          <SubMenuItem6 />
          <SubMenuItem7 />
          <SubMenuItem8 />
          <SubMenuItem9 />
          <SubMenuItem10 />
          <SubMenuItem11 />
          <SubMenuItem12 />
          <SubMenuItem13 />
          <SubMenuItem14 />
        </div>
      </div>
    </div>
  );
}

function List1() {
  return (
    <div className="content-stretch flex flex-col items-center py-[8px] relative rounded-bl-[16px] rounded-br-[16px] shrink-0 w-full" data-name="List">
      <SubmenuContainer />
    </div>
  );
}

function MenuItemNewMenu() {
  return (
    <div className="bg-[#f7f7f7] content-stretch flex flex-col items-start justify-center relative rounded-[12px] shrink-0 w-full" data-name="menu item new menu 02">
      <Body1 />
      <List1 />
    </div>
  );
}

function Content2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px relative" data-name="Content">
      <div className="flex flex-col font-['Ubuntu:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">{`Dossier & Documenten`}</p>
      </div>
    </div>
  );
}

function Wrapper3() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Wrapper">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Wrapper">
          <path d={svgPaths.p32199800} id="icon" stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function DynIcon24ChevronDown2() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[24px]" data-name="dyn-icon-24-chevron-down">
      <Wrapper3 />
    </div>
  );
}

function NotificationDot2() {
  return <div className="-translate-x-1/2 absolute bg-[#ca7900] left-[calc(50%-75px)] opacity-0 rounded-[99px] size-[8px] top-[6px]" data-name="Notification dot" />;
}

function Body2() {
  return (
    <div className="h-[48px] relative rounded-[12px] shrink-0 w-full" data-name="Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[12px] relative size-full">
          <Content2 />
          <DynIcon24ChevronDown2 />
          <NotificationDot2 />
        </div>
      </div>
    </div>
  );
}

function Dossierdocumenten() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative rounded-[12px] shrink-0 w-full" data-name="#dossierdocumenten">
      <Body2 />
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px relative" data-name="Content">
      <div className="flex flex-col font-['Ubuntu:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">Gebruikersbeheer</p>
      </div>
    </div>
  );
}

function Wrapper4() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Wrapper">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Wrapper">
          <path d={svgPaths.p32199800} id="icon" stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function DynIcon24ChevronDown3() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[24px]" data-name="dyn-icon-24-chevron-down">
      <Wrapper4 />
    </div>
  );
}

function NotificationDot3() {
  return <div className="-translate-x-1/2 absolute bg-[#ca7900] left-[calc(50%-75px)] opacity-0 rounded-[99px] size-[8px] top-[6px]" data-name="Notification dot" />;
}

function Body3() {
  return (
    <div className="h-[48px] relative rounded-[12px] shrink-0 w-full" data-name="Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[12px] relative size-full">
          <Content3 />
          <DynIcon24ChevronDown3 />
          <NotificationDot3 />
        </div>
      </div>
    </div>
  );
}

function Gebruikersbeheer() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative rounded-[12px] shrink-0 w-full" data-name="#gebruikersbeheer">
      <Body3 />
    </div>
  );
}

function Content4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px relative" data-name="Content">
      <div className="flex flex-col font-['Ubuntu:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">{`HR & Arbeidsvoorwaarden`}</p>
      </div>
    </div>
  );
}

function Wrapper5() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Wrapper">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Wrapper">
          <path d={svgPaths.p32199800} id="icon" stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function DynIcon24ChevronDown4() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[24px]" data-name="dyn-icon-24-chevron-down">
      <Wrapper5 />
    </div>
  );
}

function NotificationDot4() {
  return <div className="-translate-x-1/2 absolute bg-[#ca7900] left-[calc(50%-75px)] opacity-0 rounded-[99px] size-[8px] top-[6px]" data-name="Notification dot" />;
}

function Body4() {
  return (
    <div className="h-[48px] relative rounded-[12px] shrink-0 w-full" data-name="Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[12px] relative size-full">
          <Content4 />
          <DynIcon24ChevronDown4 />
          <NotificationDot4 />
        </div>
      </div>
    </div>
  );
}

function Hrarbeidsvoorwaarden() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative rounded-[12px] shrink-0 w-full" data-name="#hrarbeidsvoorwaarden">
      <Body4 />
    </div>
  );
}

function Content5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px relative" data-name="Content">
      <div className="flex flex-col font-['Ubuntu:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">{`HR Core & Payroll`}</p>
      </div>
    </div>
  );
}

function Wrapper6() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Wrapper">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Wrapper">
          <path d={svgPaths.p32199800} id="icon" stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function DynIcon24ChevronDown5() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[24px]" data-name="dyn-icon-24-chevron-down">
      <Wrapper6 />
    </div>
  );
}

function NotificationDot5() {
  return <div className="-translate-x-1/2 absolute bg-[#ca7900] left-[calc(50%-75px)] opacity-0 rounded-[99px] size-[8px] top-[6px]" data-name="Notification dot" />;
}

function Body5() {
  return (
    <div className="h-[48px] relative rounded-[12px] shrink-0 w-full" data-name="Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[12px] relative size-full">
          <Content5 />
          <DynIcon24ChevronDown5 />
          <NotificationDot5 />
        </div>
      </div>
    </div>
  );
}

function Hrcorepayroll() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative rounded-[12px] shrink-0 w-full" data-name="#hrcorepayroll">
      <Body5 />
    </div>
  );
}

function Content6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px relative" data-name="Content">
      <div className="flex flex-col font-['Ubuntu:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">Rapportages</p>
      </div>
    </div>
  );
}

function Wrapper7() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Wrapper">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Wrapper">
          <path d={svgPaths.p32199800} id="icon" stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function DynIcon24ChevronDown6() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[24px]" data-name="dyn-icon-24-chevron-down">
      <Wrapper7 />
    </div>
  );
}

function NotificationDot6() {
  return <div className="-translate-x-1/2 absolute bg-[#ca7900] left-[calc(50%-75px)] opacity-0 rounded-[99px] size-[8px] top-[6px]" data-name="Notification dot" />;
}

function Body6() {
  return (
    <div className="h-[48px] relative rounded-[12px] shrink-0 w-full" data-name="Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[12px] relative size-full">
          <Content6 />
          <DynIcon24ChevronDown6 />
          <NotificationDot6 />
        </div>
      </div>
    </div>
  );
}

function Rapportages() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative rounded-[12px] shrink-0 w-full" data-name="#rapportages">
      <Body6 />
    </div>
  );
}

function Content7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px relative" data-name="Content">
      <div className="flex flex-col font-['Ubuntu:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">Verzuim</p>
      </div>
    </div>
  );
}

function Wrapper8() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Wrapper">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Wrapper">
          <path d={svgPaths.p32199800} id="icon" stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function DynIcon24ChevronDown7() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[24px]" data-name="dyn-icon-24-chevron-down">
      <Wrapper8 />
    </div>
  );
}

function NotificationDot7() {
  return <div className="-translate-x-1/2 absolute bg-[#ca7900] left-[calc(50%-75px)] opacity-0 rounded-[99px] size-[8px] top-[6px]" data-name="Notification dot" />;
}

function Body7() {
  return (
    <div className="h-[48px] relative rounded-[12px] shrink-0 w-full" data-name="Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[12px] relative size-full">
          <Content7 />
          <DynIcon24ChevronDown7 />
          <NotificationDot7 />
        </div>
      </div>
    </div>
  );
}

function Verzuim() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative rounded-[12px] shrink-0 w-full" data-name="#verzuim">
      <Body7 />
    </div>
  );
}

function List() {
  return (
    <div className="bg-white h-[476px] relative rounded-bl-[8px] rounded-br-[8px] shrink-0 w-full" data-name="List">
      <div className="overflow-x-clip overflow-y-auto size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-start p-[8px] relative size-full">
          <Autorisatie />
          <MenuItemNewMenu />
          <Dossierdocumenten />
          <Gebruikersbeheer />
          <Hrarbeidsvoorwaarden />
          <Hrcorepayroll />
          <Rapportages />
          <Verzuim />
        </div>
      </div>
    </div>
  );
}

export default function MenuContainerAdmin() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[8px] size-full" data-name="Menu container - admin">
      <HeaderMenuTest />
      <List />
    </div>
  );
}