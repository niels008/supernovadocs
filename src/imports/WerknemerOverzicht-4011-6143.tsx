import svgPaths from "./svg-qrd437of94";
import imgArrowLeftPng from "figma:asset/3a56174b8fd76c30142acfa5332fb480909ee68c.png";

function ArrowLeftPng() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="arrow-left.png">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgArrowLeftPng} />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col items-start pl-[8px] relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#116fae] text-[14px] whitespace-nowrap">
        <p className="leading-[24px]">Terug naar Gespreksoverzichtoverzicht mijn team</p>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Link">
      <ArrowLeftPng />
      <Container />
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start justify-center relative shrink-0">
      <Link />
      <div className="flex flex-col font-['Ubuntu:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#116fae] text-[24px] w-[1342px]" style={{ fontFeatureSettings: "\'ss04\'" }}>
        <p className="leading-[normal] whitespace-pre-wrap">Amber van den Broek</p>
      </div>
    </div>
  );
}

function ButtonStandardConfirmatory() {
  return (
    <div className="bg-[#2d7048] h-[48px] relative rounded-[8px] shrink-0" data-name="Button standard confirmatory">
      <div className="content-stretch flex gap-[8px] h-full items-center justify-center overflow-clip px-[16px] relative rounded-[inherit]">
        <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-white whitespace-nowrap">
          <p className="leading-[normal]">Gesprek plannen</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#2d7048] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_2px_4px_0px_rgba(49,98,69,0.16)]" />
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute bg-[#f7f7f7] content-stretch flex items-center justify-between left-[36px] py-[32px] top-0 w-[1848px]">
      <Frame16 />
      <ButtonStandardConfirmatory />
    </div>
  );
}

function Divider() {
  return (
    <div className="h-0 relative shrink-0 w-full" data-name="Divider">
      <div className="absolute inset-[-1px_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1222 1">
          <g id="Divider">
            <line id="Divider_2" stroke="var(--stroke-0, #DADADA)" x2="1222" y1="0.5" y2="0.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function BadgeLabel() {
  return (
    <div className="bg-[#ffedef] content-stretch flex flex-[1_0_0] gap-[4px] items-center justify-center min-h-px min-w-px px-[12px] py-[4px] relative rounded-[4px]" data-name="Badge / Label">
      <div aria-hidden="true" className="absolute border border-[#cc334c] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#a12036] text-[13px] text-center whitespace-nowrap">
        <p className="leading-[normal]">Geen gesprek</p>
      </div>
    </div>
  );
}

function Celllllll() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center max-h-[32px] min-h-[32px] relative shrink-0 w-[150px]" data-name="Celllllll">
      <BadgeLabel />
    </div>
  );
}

function ButtonStandardConfirmatory1() {
  return (
    <div className="bg-white h-[32px] min-w-[128px] relative rounded-[8px] shrink-0" data-name="Button standard confirmatory">
      <div className="content-stretch flex gap-[8px] h-full items-center justify-center min-w-[inherit] overflow-clip px-[16px] relative rounded-[inherit]">
        <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[14px] text-center whitespace-nowrap">
          <p className="leading-[normal]">Gesprek plannen</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_2px_4px_0px_rgba(37,38,38,0.08)]" />
    </div>
  );
}

function Celllllll1() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center max-h-[32px] min-h-[32px] relative shrink-0 w-[150px]" data-name="Celllllll">
      <ButtonStandardConfirmatory1 />
    </div>
  );
}

function IconTextFrame() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-center min-h-px min-w-px relative" data-name="Icon text frame">
      <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#252626] text-[16px]">
        <p className="leading-[24px] whitespace-pre-wrap">Jaargesprek 2024</p>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Celllllll />
      </div>
      <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[16px] w-[160px]">
        <p className="leading-[24px] whitespace-pre-wrap">01-04-2020</p>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Celllllll1 />
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="relative shrink-0 w-full" data-name="text">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[32px] relative w-full">
          <IconTextFrame />
        </div>
      </div>
    </div>
  );
}

function Divider1() {
  return (
    <div className="h-0 relative shrink-0 w-full" data-name="Divider">
      <div className="absolute inset-[-1px_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1222 1">
          <g id="Divider">
            <line id="Divider_2" stroke="var(--stroke-0, #DADADA)" x2="1222" y1="0.5" y2="0.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function AllemedewerkersRowTable() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[16px] items-start justify-center relative shrink-0 w-full" data-name="Allemedewerkers-Row-table">
      <Divider />
      <Text />
      <Divider1 />
    </div>
  );
}

function Divider2() {
  return (
    <div className="h-0 relative shrink-0 w-full" data-name="Divider">
      <div className="absolute inset-[-1px_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1222 1">
          <g id="Divider">
            <line id="Divider_2" stroke="var(--stroke-0, #DADADA)" x2="1222" y1="0.5" y2="0.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function BadgeLabel1() {
  return (
    <div className="bg-[#ffedef] content-stretch flex flex-[1_0_0] gap-[4px] items-center justify-center min-h-px min-w-px px-[12px] py-[4px] relative rounded-[4px]" data-name="Badge / Label">
      <div aria-hidden="true" className="absolute border border-[#cc334c] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#a12036] text-[13px] text-center whitespace-nowrap">
        <p className="leading-[normal]">Geen gesprek</p>
      </div>
    </div>
  );
}

function Celllllll2() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center max-h-[32px] min-h-[32px] relative shrink-0 w-[150px]" data-name="Celllllll">
      <BadgeLabel1 />
    </div>
  );
}

function ButtonStandardConfirmatory2() {
  return (
    <div className="bg-white h-[32px] min-w-[128px] relative rounded-[8px] shrink-0" data-name="Button standard confirmatory">
      <div className="content-stretch flex gap-[8px] h-full items-center justify-center min-w-[inherit] overflow-clip px-[16px] relative rounded-[inherit]">
        <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[14px] text-center whitespace-nowrap">
          <p className="leading-[normal]">Gesprek plannen</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_2px_4px_0px_rgba(37,38,38,0.08)]" />
    </div>
  );
}

function Celllllll3() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center max-h-[32px] min-h-[32px] relative shrink-0 w-[150px]" data-name="Celllllll">
      <ButtonStandardConfirmatory2 />
    </div>
  );
}

function IconTextFrame1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-center min-h-px min-w-px relative" data-name="Icon text frame">
      <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#252626] text-[16px]">
        <p className="leading-[24px] whitespace-pre-wrap">Jaargesprek 2024</p>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Celllllll2 />
      </div>
      <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[16px] w-[160px]">
        <p className="leading-[24px] whitespace-pre-wrap">01-04-2020</p>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Celllllll3 />
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="relative shrink-0 w-full" data-name="text">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[32px] relative w-full">
          <IconTextFrame1 />
        </div>
      </div>
    </div>
  );
}

function Divider3() {
  return (
    <div className="h-0 relative shrink-0 w-full" data-name="Divider">
      <div className="absolute inset-[-1px_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1222 1">
          <g id="Divider">
            <line id="Divider_2" stroke="var(--stroke-0, #DADADA)" x2="1222" y1="0.5" y2="0.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function AllemedewerkersRowTable1() {
  return (
    <div className="bg-[#f2f2f2] content-stretch flex flex-col gap-[16px] items-start justify-center relative shrink-0 w-full" data-name="Allemedewerkers-Row-table">
      <Divider2 />
      <Text1 />
      <Divider3 />
    </div>
  );
}

function Divider4() {
  return (
    <div className="h-0 relative shrink-0 w-full" data-name="Divider">
      <div className="absolute inset-[-1px_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1222 1">
          <g id="Divider">
            <line id="Divider_2" stroke="var(--stroke-0, #DADADA)" x2="1222" y1="0.5" y2="0.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function BadgeLabel2() {
  return (
    <div className="bg-[rgba(255,255,255,0.08)] content-stretch flex flex-[1_0_0] gap-[4px] items-center justify-center min-h-px min-w-px px-[12px] py-[4px] relative rounded-[4px]" data-name="Badge / Label">
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[13px] text-center whitespace-nowrap">
        <p className="leading-[normal]">Nog in te vullen</p>
      </div>
    </div>
  );
}

function Celllllll4() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center max-h-[32px] min-h-[32px] relative shrink-0 w-[150px]" data-name="Celllllll">
      <BadgeLabel2 />
    </div>
  );
}

function ButtonStandardConfirmatory3() {
  return (
    <div className="bg-white h-[32px] min-w-[128px] relative rounded-[8px] shrink-0" data-name="Button standard confirmatory">
      <div className="content-stretch flex gap-[8px] h-full items-center justify-center min-w-[inherit] overflow-clip px-[16px] relative rounded-[inherit]">
        <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[14px] text-center whitespace-nowrap">
          <p className="leading-[normal]">Gesprek plannen</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_2px_4px_0px_rgba(37,38,38,0.08)]" />
    </div>
  );
}

function Celllllll5() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center max-h-[32px] min-h-[32px] relative shrink-0 w-[150px]" data-name="Celllllll">
      <ButtonStandardConfirmatory3 />
    </div>
  );
}

function IconTextFrame2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-center min-h-px min-w-px relative" data-name="Icon text frame">
      <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#252626] text-[16px]">
        <p className="leading-[24px] whitespace-pre-wrap">Jaargesprek 2024</p>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Celllllll4 />
      </div>
      <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[16px] w-[160px]">
        <p className="leading-[24px] whitespace-pre-wrap">01-04-2020</p>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Celllllll5 />
      </div>
    </div>
  );
}

function Text2() {
  return (
    <div className="relative shrink-0 w-full" data-name="text">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[32px] relative w-full">
          <IconTextFrame2 />
        </div>
      </div>
    </div>
  );
}

function Divider5() {
  return (
    <div className="h-0 relative shrink-0 w-full" data-name="Divider">
      <div className="absolute inset-[-1px_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1222 1">
          <g id="Divider">
            <line id="Divider_2" stroke="var(--stroke-0, #DADADA)" x2="1222" y1="0.5" y2="0.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function AllemedewerkersRowTable2() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[16px] items-start justify-center relative shrink-0 w-full" data-name="Allemedewerkers-Row-table">
      <Divider4 />
      <Text2 />
      <Divider5 />
    </div>
  );
}

function Divider6() {
  return (
    <div className="h-0 relative shrink-0 w-full" data-name="Divider">
      <div className="absolute inset-[-1px_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1222 1">
          <g id="Divider">
            <line id="Divider_2" stroke="var(--stroke-0, #DADADA)" x2="1222" y1="0.5" y2="0.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function BadgeLabel3() {
  return (
    <div className="bg-[rgba(255,255,255,0.08)] content-stretch flex flex-[1_0_0] gap-[4px] items-center justify-center min-h-px min-w-px px-[12px] py-[4px] relative rounded-[4px]" data-name="Badge / Label">
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[13px] text-center whitespace-nowrap">
        <p className="leading-[normal]">Nog in te vullen</p>
      </div>
    </div>
  );
}

function Celllllll6() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center max-h-[32px] min-h-[32px] relative shrink-0 w-[150px]" data-name="Celllllll">
      <BadgeLabel3 />
    </div>
  );
}

function ButtonStandardConfirmatory4() {
  return (
    <div className="bg-white h-[32px] min-w-[128px] relative rounded-[8px] shrink-0" data-name="Button standard confirmatory">
      <div className="content-stretch flex gap-[8px] h-full items-center justify-center min-w-[inherit] overflow-clip px-[16px] relative rounded-[inherit]">
        <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[14px] text-center whitespace-nowrap">
          <p className="leading-[normal]">Gesprek plannen</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_2px_4px_0px_rgba(37,38,38,0.08)]" />
    </div>
  );
}

function Celllllll7() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center max-h-[32px] min-h-[32px] relative shrink-0 w-[150px]" data-name="Celllllll">
      <ButtonStandardConfirmatory4 />
    </div>
  );
}

function IconTextFrame3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-center min-h-px min-w-px relative" data-name="Icon text frame">
      <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#252626] text-[16px]">
        <p className="leading-[24px] whitespace-pre-wrap">Jaargesprek 2024</p>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Celllllll6 />
      </div>
      <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[16px] w-[160px]">
        <p className="leading-[24px] whitespace-pre-wrap">01-04-2020</p>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Celllllll7 />
      </div>
    </div>
  );
}

function Text3() {
  return (
    <div className="relative shrink-0 w-full" data-name="text">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[32px] relative w-full">
          <IconTextFrame3 />
        </div>
      </div>
    </div>
  );
}

function Divider7() {
  return (
    <div className="h-0 relative shrink-0 w-full" data-name="Divider">
      <div className="absolute inset-[-1px_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1222 1">
          <g id="Divider">
            <line id="Divider_2" stroke="var(--stroke-0, #DADADA)" x2="1222" y1="0.5" y2="0.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function AllemedewerkersRowTable3() {
  return (
    <div className="bg-[#f2f2f2] content-stretch flex flex-col gap-[16px] items-start justify-center relative shrink-0 w-full" data-name="Allemedewerkers-Row-table">
      <Divider6 />
      <Text3 />
      <Divider7 />
    </div>
  );
}

function ThumbBackground() {
  return <div className="bg-[#8a8a8a] flex-[1_0_0] h-full min-h-px min-w-px rounded-[8px]" data-name="Thumb background" />;
}

function Thumb() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Thumb">
      <div className="content-stretch flex items-start p-[2px] relative size-full">
        <ThumbBackground />
      </div>
    </div>
  );
}

function Scrollbar() {
  return (
    <div className="bg-[#f2f2f2] content-stretch flex flex-col h-full items-center overflow-clip relative rounded-[8px] shrink-0 w-[8px]" data-name="Scrollbar">
      <Thumb />
    </div>
  );
}

function Frame11() {
  return (
    <div className="bg-white content-stretch flex h-[685px] items-center p-[8px] pointer-events-auto sticky top-0">
      <Scrollbar />
    </div>
  );
}

function Frame7() {
  return (
    <div className="absolute content-stretch flex flex-col h-[576px] items-start left-0 top-[96px] w-[1222px]">
      <AllemedewerkersRowTable />
      <AllemedewerkersRowTable1 />
      <AllemedewerkersRowTable2 />
      <AllemedewerkersRowTable3 />
      <div className="absolute bottom-0 h-[576px] pointer-events-none right-0 top-0">
        <Frame11 />
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex font-['Open_Sans:SemiBold',sans-serif] gap-[16px] items-center not-italic px-[32px] relative text-[#252626] text-[16px] w-full">
          <div className="flex flex-[1_0_0] flex-col justify-center leading-[24px] min-h-px min-w-px relative whitespace-pre-wrap">
            <p className="mb-0">Eerdere gesprekken</p>
            <p className="font-['Open_Sans:Regular',sans-serif]">Huisarts</p>
          </div>
          <div className="flex flex-col justify-center leading-[0] relative shrink-0 w-[150px]">
            <p className="leading-[24px] whitespace-pre-wrap">Status</p>
          </div>
          <div className="flex flex-col justify-center leading-[0] relative shrink-0 w-[160px]">
            <p className="leading-[24px] whitespace-pre-wrap">Datum</p>
          </div>
          <div className="flex flex-col justify-center leading-[0] relative shrink-0 w-[150px]">
            <p className="leading-[24px] whitespace-pre-wrap">Actie</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AllemedewerkersHeader() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[24px] items-end pt-[24px] relative shrink-0 w-full" data-name="Allemedewerkers-Header">
      <Frame4 />
      <div className="h-0 relative shrink-0 w-full" data-name="Divider">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1222 1">
            <line id="Divider" stroke="var(--stroke-0, #DADADA)" x2="1222" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[1222px]">
      <AllemedewerkersHeader />
    </div>
  );
}

function Frame5() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] w-[1222px]">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Frame7 />
        <Frame8 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#dadada] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Divider8() {
  return (
    <div className="h-0 relative shrink-0 w-full" data-name="Divider">
      <div className="absolute inset-[-1px_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1222 1">
          <g id="Divider">
            <line id="Divider_2" stroke="var(--stroke-0, #DADADA)" x2="1222" y1="0.5" y2="0.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function BadgeLabel4() {
  return (
    <div className="bg-[#ffedef] content-stretch flex flex-[1_0_0] gap-[4px] items-center justify-center min-h-px min-w-px px-[12px] py-[4px] relative rounded-[4px]" data-name="Badge / Label">
      <div aria-hidden="true" className="absolute border border-[#cc334c] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#a12036] text-[13px] text-center whitespace-nowrap">
        <p className="leading-[normal]">Geen gesprek</p>
      </div>
    </div>
  );
}

function Celllllll8() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center max-h-[32px] min-h-[32px] relative shrink-0 w-[150px]" data-name="Celllllll">
      <BadgeLabel4 />
    </div>
  );
}

function ButtonStandardConfirmatory5() {
  return (
    <div className="bg-white h-[32px] min-w-[128px] relative rounded-[8px] shrink-0" data-name="Button standard confirmatory">
      <div className="content-stretch flex gap-[8px] h-full items-center justify-center min-w-[inherit] overflow-clip px-[16px] relative rounded-[inherit]">
        <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[14px] text-center whitespace-nowrap">
          <p className="leading-[normal]">Gesprek plannen</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_2px_4px_0px_rgba(37,38,38,0.08)]" />
    </div>
  );
}

function Celllllll9() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center max-h-[32px] min-h-[32px] relative shrink-0 w-[150px]" data-name="Celllllll">
      <ButtonStandardConfirmatory5 />
    </div>
  );
}

function IconTextFrame4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-center min-h-px min-w-px relative" data-name="Icon text frame">
      <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#252626] text-[16px]">
        <p className="leading-[24px] whitespace-pre-wrap">Jaargesprek 2024</p>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Celllllll8 />
      </div>
      <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[16px] w-[160px]">
        <p className="leading-[24px] whitespace-pre-wrap">01-04-2020</p>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Celllllll9 />
      </div>
    </div>
  );
}

function Text4() {
  return (
    <div className="relative shrink-0 w-full" data-name="text">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[32px] relative w-full">
          <IconTextFrame4 />
        </div>
      </div>
    </div>
  );
}

function Divider9() {
  return (
    <div className="h-0 relative shrink-0 w-full" data-name="Divider">
      <div className="absolute inset-[-1px_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1222 1">
          <g id="Divider">
            <line id="Divider_2" stroke="var(--stroke-0, #DADADA)" x2="1222" y1="0.5" y2="0.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function AllemedewerkersRowTable4() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[16px] items-start justify-center relative shrink-0 w-full" data-name="Allemedewerkers-Row-table">
      <Divider8 />
      <Text4 />
      <Divider9 />
    </div>
  );
}

function Divider10() {
  return (
    <div className="h-0 relative shrink-0 w-full" data-name="Divider">
      <div className="absolute inset-[-1px_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1222 1">
          <g id="Divider">
            <line id="Divider_2" stroke="var(--stroke-0, #DADADA)" x2="1222" y1="0.5" y2="0.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function BadgeLabel5() {
  return (
    <div className="bg-[#ffedef] content-stretch flex flex-[1_0_0] gap-[4px] items-center justify-center min-h-px min-w-px px-[12px] py-[4px] relative rounded-[4px]" data-name="Badge / Label">
      <div aria-hidden="true" className="absolute border border-[#cc334c] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#a12036] text-[13px] text-center whitespace-nowrap">
        <p className="leading-[normal]">Geen gesprek</p>
      </div>
    </div>
  );
}

function Celllllll10() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center max-h-[32px] min-h-[32px] relative shrink-0 w-[150px]" data-name="Celllllll">
      <BadgeLabel5 />
    </div>
  );
}

function ButtonStandardConfirmatory6() {
  return (
    <div className="bg-white h-[32px] min-w-[128px] relative rounded-[8px] shrink-0" data-name="Button standard confirmatory">
      <div className="content-stretch flex gap-[8px] h-full items-center justify-center min-w-[inherit] overflow-clip px-[16px] relative rounded-[inherit]">
        <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[14px] text-center whitespace-nowrap">
          <p className="leading-[normal]">Gesprek plannen</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_2px_4px_0px_rgba(37,38,38,0.08)]" />
    </div>
  );
}

function Celllllll11() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center max-h-[32px] min-h-[32px] relative shrink-0 w-[150px]" data-name="Celllllll">
      <ButtonStandardConfirmatory6 />
    </div>
  );
}

function IconTextFrame5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-center min-h-px min-w-px relative" data-name="Icon text frame">
      <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#252626] text-[16px]">
        <p className="leading-[24px] whitespace-pre-wrap">Jaargesprek 2024</p>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Celllllll10 />
      </div>
      <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[16px] w-[160px]">
        <p className="leading-[24px] whitespace-pre-wrap">01-04-2020</p>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Celllllll11 />
      </div>
    </div>
  );
}

function Text5() {
  return (
    <div className="relative shrink-0 w-full" data-name="text">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[32px] relative w-full">
          <IconTextFrame5 />
        </div>
      </div>
    </div>
  );
}

function Divider11() {
  return (
    <div className="h-0 relative shrink-0 w-full" data-name="Divider">
      <div className="absolute inset-[-1px_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1222 1">
          <g id="Divider">
            <line id="Divider_2" stroke="var(--stroke-0, #DADADA)" x2="1222" y1="0.5" y2="0.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function AllemedewerkersRowTable5() {
  return (
    <div className="bg-[#f2f2f2] content-stretch flex flex-col gap-[16px] items-start justify-center relative shrink-0 w-full" data-name="Allemedewerkers-Row-table">
      <Divider10 />
      <Text5 />
      <Divider11 />
    </div>
  );
}

function Divider12() {
  return (
    <div className="h-0 relative shrink-0 w-full" data-name="Divider">
      <div className="absolute inset-[-1px_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1222 1">
          <g id="Divider">
            <line id="Divider_2" stroke="var(--stroke-0, #DADADA)" x2="1222" y1="0.5" y2="0.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function BadgeLabel6() {
  return (
    <div className="bg-[rgba(255,255,255,0.08)] content-stretch flex flex-[1_0_0] gap-[4px] items-center justify-center min-h-px min-w-px px-[12px] py-[4px] relative rounded-[4px]" data-name="Badge / Label">
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[13px] text-center whitespace-nowrap">
        <p className="leading-[normal]">Nog in te vullen</p>
      </div>
    </div>
  );
}

function Celllllll12() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center max-h-[32px] min-h-[32px] relative shrink-0 w-[150px]" data-name="Celllllll">
      <BadgeLabel6 />
    </div>
  );
}

function ButtonStandardConfirmatory7() {
  return (
    <div className="bg-white h-[32px] min-w-[128px] relative rounded-[8px] shrink-0" data-name="Button standard confirmatory">
      <div className="content-stretch flex gap-[8px] h-full items-center justify-center min-w-[inherit] overflow-clip px-[16px] relative rounded-[inherit]">
        <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[14px] text-center whitespace-nowrap">
          <p className="leading-[normal]">Gesprek plannen</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_2px_4px_0px_rgba(37,38,38,0.08)]" />
    </div>
  );
}

function Celllllll13() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center max-h-[32px] min-h-[32px] relative shrink-0 w-[150px]" data-name="Celllllll">
      <ButtonStandardConfirmatory7 />
    </div>
  );
}

function IconTextFrame6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-center min-h-px min-w-px relative" data-name="Icon text frame">
      <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#252626] text-[16px]">
        <p className="leading-[24px] whitespace-pre-wrap">Jaargesprek 2024</p>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Celllllll12 />
      </div>
      <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[16px] w-[160px]">
        <p className="leading-[24px] whitespace-pre-wrap">01-04-2020</p>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Celllllll13 />
      </div>
    </div>
  );
}

function Text6() {
  return (
    <div className="relative shrink-0 w-full" data-name="text">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[32px] relative w-full">
          <IconTextFrame6 />
        </div>
      </div>
    </div>
  );
}

function Divider13() {
  return (
    <div className="h-0 relative shrink-0 w-full" data-name="Divider">
      <div className="absolute inset-[-1px_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1222 1">
          <g id="Divider">
            <line id="Divider_2" stroke="var(--stroke-0, #DADADA)" x2="1222" y1="0.5" y2="0.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function AllemedewerkersRowTable6() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[16px] items-start justify-center relative shrink-0 w-full" data-name="Allemedewerkers-Row-table">
      <Divider12 />
      <Text6 />
      <Divider13 />
    </div>
  );
}

function Divider14() {
  return (
    <div className="h-0 relative shrink-0 w-full" data-name="Divider">
      <div className="absolute inset-[-1px_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1222 1">
          <g id="Divider">
            <line id="Divider_2" stroke="var(--stroke-0, #DADADA)" x2="1222" y1="0.5" y2="0.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function BadgeLabel7() {
  return (
    <div className="bg-[rgba(255,255,255,0.08)] content-stretch flex flex-[1_0_0] gap-[4px] items-center justify-center min-h-px min-w-px px-[12px] py-[4px] relative rounded-[4px]" data-name="Badge / Label">
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[13px] text-center whitespace-nowrap">
        <p className="leading-[normal]">Nog in te vullen</p>
      </div>
    </div>
  );
}

function Celllllll14() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center max-h-[32px] min-h-[32px] relative shrink-0 w-[150px]" data-name="Celllllll">
      <BadgeLabel7 />
    </div>
  );
}

function ButtonStandardConfirmatory8() {
  return (
    <div className="bg-white h-[32px] min-w-[128px] relative rounded-[8px] shrink-0" data-name="Button standard confirmatory">
      <div className="content-stretch flex gap-[8px] h-full items-center justify-center min-w-[inherit] overflow-clip px-[16px] relative rounded-[inherit]">
        <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[14px] text-center whitespace-nowrap">
          <p className="leading-[normal]">Gesprek plannen</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_2px_4px_0px_rgba(37,38,38,0.08)]" />
    </div>
  );
}

function Celllllll15() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center max-h-[32px] min-h-[32px] relative shrink-0 w-[150px]" data-name="Celllllll">
      <ButtonStandardConfirmatory8 />
    </div>
  );
}

function IconTextFrame7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-center min-h-px min-w-px relative" data-name="Icon text frame">
      <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#252626] text-[16px]">
        <p className="leading-[24px] whitespace-pre-wrap">Jaargesprek 2024</p>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Celllllll14 />
      </div>
      <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[16px] w-[160px]">
        <p className="leading-[24px] whitespace-pre-wrap">01-04-2020</p>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Celllllll15 />
      </div>
    </div>
  );
}

function Text7() {
  return (
    <div className="relative shrink-0 w-full" data-name="text">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[32px] relative w-full">
          <IconTextFrame7 />
        </div>
      </div>
    </div>
  );
}

function Divider15() {
  return (
    <div className="h-0 relative shrink-0 w-full" data-name="Divider">
      <div className="absolute inset-[-1px_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1222 1">
          <g id="Divider">
            <line id="Divider_2" stroke="var(--stroke-0, #DADADA)" x2="1222" y1="0.5" y2="0.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function AllemedewerkersRowTable7() {
  return (
    <div className="bg-[#f2f2f2] content-stretch flex flex-col gap-[16px] items-start justify-center relative shrink-0 w-full" data-name="Allemedewerkers-Row-table">
      <Divider14 />
      <Text7 />
      <Divider15 />
    </div>
  );
}

function ThumbBackground1() {
  return <div className="bg-[#8a8a8a] flex-[1_0_0] h-full min-h-px min-w-px rounded-[8px]" data-name="Thumb background" />;
}

function Thumb1() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Thumb">
      <div className="content-stretch flex items-start p-[2px] relative size-full">
        <ThumbBackground1 />
      </div>
    </div>
  );
}

function Scrollbar1() {
  return (
    <div className="bg-[#f2f2f2] content-stretch flex flex-col h-full items-center overflow-clip relative rounded-[8px] shrink-0 w-[8px]" data-name="Scrollbar">
      <Thumb1 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="bg-white content-stretch flex h-[685px] items-center p-[8px] pointer-events-auto sticky top-0">
      <Scrollbar1 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="absolute content-stretch flex flex-col h-[576px] items-start left-0 top-[96px] w-[1222px]">
      <AllemedewerkersRowTable4 />
      <AllemedewerkersRowTable5 />
      <AllemedewerkersRowTable6 />
      <AllemedewerkersRowTable7 />
      <div className="absolute bottom-0 h-[576px] pointer-events-none right-0 top-0">
        <Frame12 />
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex font-['Open_Sans:SemiBold',sans-serif] gap-[16px] items-center not-italic px-[32px] relative text-[#252626] text-[16px] w-full">
          <div className="flex flex-[1_0_0] flex-col justify-center leading-[24px] min-h-px min-w-px relative whitespace-pre-wrap">
            <p className="mb-0">Eerdere gesprekken</p>
            <p className="font-['Open_Sans:Regular',sans-serif]">Dagverpleging</p>
          </div>
          <div className="flex flex-col justify-center leading-[0] relative shrink-0 w-[150px]">
            <p className="leading-[24px] whitespace-pre-wrap">Status</p>
          </div>
          <div className="flex flex-col justify-center leading-[0] relative shrink-0 w-[160px]">
            <p className="leading-[24px] whitespace-pre-wrap">Datum</p>
          </div>
          <div className="flex flex-col justify-center leading-[0] relative shrink-0 w-[150px]">
            <p className="leading-[24px] whitespace-pre-wrap">Actie</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AllemedewerkersHeader1() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[24px] items-end pt-[24px] relative shrink-0 w-full" data-name="Allemedewerkers-Header">
      <Frame6 />
      <div className="h-0 relative shrink-0 w-full" data-name="Divider">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1222 1">
            <line id="Divider" stroke="var(--stroke-0, #DADADA)" x2="1222" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[1222px]">
      <AllemedewerkersHeader1 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] w-[1222px]">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Frame9 />
        <Frame10 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#dadada] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] h-[820px] items-start justify-center relative shrink-0">
      <Frame5 />
      <Frame14 />
    </div>
  );
}

function Header() {
  return (
    <div className="bg-white h-[72px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#f2f2f2] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[32px] py-[20px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#252626] text-[16px]">
            <p className="leading-[normal] whitespace-pre-wrap">Amber van den Broek</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ElementsListItem() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[8px] items-start justify-center py-[8px] relative shrink-0 w-full" data-name="Elements / List item">
      <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[normal] not-italic relative shrink-0 text-[#252626] text-[0px] text-[14px] w-full whitespace-pre-wrap">
        <p className="font-['Open_Sans:Bold',sans-serif] mb-0">Personnumber</p>
        <p>123213</p>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-name="Separator">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 530 1">
            <line id="Separator" stroke="var(--stroke-0, #F2F2F2)" x2="530" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function ElementsListItem1() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[8px] items-start justify-center py-[8px] relative shrink-0 w-full" data-name="Elements / List item">
      <div className="flex flex-col font-['Open_Sans:Bold',sans-serif] justify-center leading-[normal] not-italic relative shrink-0 text-[#252626] text-[14px] w-full whitespace-pre-wrap">
        <p className="mb-0">Organisational unit</p>
        <p className="font-['Open_Sans:Regular',sans-serif]">Challengers</p>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-name="Separator">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 530 1">
            <line id="Separator" stroke="var(--stroke-0, #F2F2F2)" x2="530" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function ElementsListItem2() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start justify-center py-[8px] relative shrink-0 w-full" data-name="Elements / List item">
      <div className="flex flex-col font-['Open_Sans:Bold',sans-serif] justify-center leading-[normal] not-italic relative shrink-0 text-[#252626] text-[14px] w-full whitespace-pre-wrap">
        <p className="mb-0">Telefoonnummer</p>
        <p className="font-['Open_Sans:Regular',sans-serif]">0612211234</p>
      </div>
    </div>
  );
}

function ContentAmber() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="content_amber">
      <ElementsListItem />
      <ElementsListItem1 />
      <ElementsListItem2 />
    </div>
  );
}

function Content() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col items-start px-[32px] py-[24px] relative w-full">
        <ContentAmber />
      </div>
    </div>
  );
}

function CardDesktop() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[8px] shadow-[0px_2px_4px_0px_rgba(37,38,38,0.08)] shrink-0 w-full" data-name="Card desktop">
      <Header />
      <Content />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <CardDesktop />
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute content-stretch flex gap-[32px] h-[966px] items-start left-[36px] top-[132px] w-[1848px]">
      <Frame15 />
      <Frame13 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pb-[36px] px-[36px] relative size-full">
          <Frame1 />
          <Frame2 />
        </div>
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="h-[32px] relative shrink-0 w-[45.871px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45.8705 32.0004">
        <g id="Icon">
          <path d={svgPaths.p247de400} fill="var(--fill-0, #F4CD4E)" id="Base" />
          <g id="Tiles">
            <path d={svgPaths.p13fd8300} fill="var(--fill-0, #009F93)" id="Vector" />
            <g id="Group">
              <path d={svgPaths.p3d185680} fill="var(--fill-0, #0E7F88)" id="Vector_2" />
            </g>
            <path d={svgPaths.p2a30a100} fill="var(--fill-0, #8CB501)" id="Vector_3" />
            <path d={svgPaths.p185b3e00} fill="var(--fill-0, #EF564B)" id="Vector_4" />
            <path d={svgPaths.p34400f0} fill="var(--fill-0, #F97C00)" id="Vector_5" />
            <path d={svgPaths.p3121e880} fill="var(--fill-0, #F4CD4E)" id="Vector_6" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Text8() {
  return (
    <div className="content-stretch flex items-start pt-[4px] relative shrink-0" data-name="Text">
      <p className="font-['Ubuntu:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#252626] text-[20px]">{`Youforce `}</p>
    </div>
  );
}

function Logo() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Logo">
      <Icon />
      <Text8 />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col h-[64px] items-start justify-center px-[16px] relative shrink-0 w-[235px]">
      <Logo />
    </div>
  );
}

function StdIcon24Home() {
  return (
    <div className="h-[24px] relative shrink-0 w-[24.001px]" data-name="Std-icon-24-home-1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.001 24">
        <g id="Std-icon-24-home-1">
          <path d={svgPaths.p1e818500} fill="var(--fill-0, #494A4A)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex gap-[8px] h-[64px] items-center justify-center px-[16px] py-[22px] relative shrink-0" data-name="Label">
      <StdIcon24Home />
      <p className="font-['Ubuntu:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#252626] text-[16px]">Home</p>
    </div>
  );
}

function HorizontalMenuItem() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name=".Horizontal menu item">
      <Label />
    </div>
  );
}

function Label1() {
  return <div className="content-stretch flex h-[64px] items-center justify-center px-[16px] py-[22px] shrink-0" data-name="Label" />;
}

function HorizontalMenuItem1() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center relative shrink-0" data-name=".Horizontal menu item">
      <div aria-hidden="true" className="absolute border-[#dadada] border-b border-solid inset-0 pointer-events-none" />
      <Label1 />
    </div>
  );
}

function MenuItem() {
  return <div className="flex-[1_0_0] h-[64px] min-h-px min-w-px" data-name="Menu item" />;
}

function HorizontalMenuPrimaryLevelProductFeatures() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="Horizontal menu primary level – product features">
      <div aria-hidden="true" className="absolute border-[#dadada] border-b border-solid inset-0 pointer-events-none" />
      <Frame />
      <HorizontalMenuItem />
      <HorizontalMenuItem1 />
      <MenuItem />
    </div>
  );
}

function HorizontalMenuSubItem() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] items-center px-[16px] py-[13px] relative self-stretch shrink-0 w-[236px]" data-name=".Horizontal menu sub item">
      <p className="font-['Open_Sans:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#252626] text-[14px]">Talent management</p>
    </div>
  );
}

function HorizontalMenuSubItem1() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] h-[48px] items-center justify-center px-[16px] py-[13px] relative shrink-0" data-name=".Horizontal menu sub item">
      <p className="font-['Open_Sans:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#252626] text-[14px]">Gespreksoverzicht mijn team</p>
    </div>
  );
}

function HorizontalMenuSubItem2() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] h-[48px] items-center justify-center opacity-0 px-[16px] py-[13px] relative shrink-0" data-name=".Horizontal menu sub item">
      <p className="font-['Open_Sans:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#252626] text-[14px]">Your team</p>
    </div>
  );
}

function NavigationSecondaryMenu() {
  return (
    <div className="bg-white content-stretch flex items-start relative shadow-[0px_2px_4px_0px_rgba(37,38,38,0.08)] shrink-0 w-full" data-name="Navigation / Secondary menu">
      <HorizontalMenuSubItem />
      <HorizontalMenuSubItem1 />
      <HorizontalMenuSubItem2 />
    </div>
  );
}

function NavYcTalentHrforothers() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-0 top-0 w-[1920px]" data-name="NAV-YC-Talent-hrforothers">
      <HorizontalMenuPrimaryLevelProductFeatures />
      <NavigationSecondaryMenu />
    </div>
  );
}

function MiddleNavPlusContent() {
  return (
    <div className="bg-[#f7f7f7] content-stretch flex flex-[1_0_0] flex-col h-[1080px] items-center min-h-px min-w-px pt-[112px] relative" data-name="MiddleNavPlusContent">
      <Frame3 />
      <NavYcTalentHrforothers />
    </div>
  );
}

export default function WerknemerOverzicht() {
  return (
    <div className="content-stretch flex items-start relative size-full" data-name="Werknemer overzicht">
      <MiddleNavPlusContent />
    </div>
  );
}