import svgPaths from "./svg-1azrmu1r62";

function Icon() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p2c0cbc0} id="Vector" stroke="var(--stroke-0, #1482CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M11.0833 7H2.91667" id="Vector_2" stroke="var(--stroke-0, #1482CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text() {
  return (
    <div className="flex-[1_0_0] h-[21px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Open_Sans:Regular',sans-serif] leading-[21px] left-[95.5px] not-italic text-[#1482cc] text-[14px] text-center top-0">Terug naar Team Overzicht</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="h-[21px] relative shrink-0 w-[210.125px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[7px] items-center relative size-full">
        <Icon />
        <Text />
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[210.125px]" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Ubuntu:Regular',sans-serif] leading-[30px] left-0 not-italic text-[#1482cc] text-[20px] top-0">Instellingen</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[14px] h-[65px] items-start left-[136px] top-0 w-[210.125px]" data-name="Container">
      <Button />
      <Heading />
    </div>
  );
}

function ButtonStandardConfirmatory() {
  return (
    <div className="absolute bg-white h-[48px] left-[757px] min-w-[128px] rounded-[8px] top-[15px]" data-name="Button standard confirmatory">
      <div className="content-stretch flex gap-[8px] h-full items-center justify-center min-w-[inherit] overflow-clip px-[16px] relative rounded-[inherit]">
        <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8a8a8a] text-[14px] text-center whitespace-nowrap">
          <p className="leading-[normal]">Wijzigingen opslaan</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#c0c0c0] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_0px_0px_0px_rgba(37,38,38,0.08)]" />
    </div>
  );
}

function Container() {
  return (
    <div className="h-[65px] relative shrink-0 w-full" data-name="Container">
      <Container1 />
      <ButtonStandardConfirmatory />
    </div>
  );
}

function HorizontalMenuBar() {
  return (
    <div className="absolute bg-[#f2f2f2] content-stretch flex flex-col h-[122px] items-start left-0 pb-px pt-[28px] px-[1005px] top-[112px] w-[3067px]" data-name="HorizontalMenuBar">
      <Container />
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[30px] relative shrink-0 w-full" data-name="Heading 2">
      <p className="absolute font-['Open_Sans:Regular',sans-serif] leading-[30px] left-0 not-italic text-[#252626] text-[20px] top-0">Grid Afmetingen</p>
    </div>
  );
}

function ButtonStandardConfirmatory1() {
  return (
    <div className="bg-white h-[32px] min-w-[128px] relative rounded-[8px] shrink-0" data-name="Button standard confirmatory">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] h-full items-center justify-center min-w-[inherit] overflow-clip px-[16px] relative rounded-[inherit]">
        <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[14px] text-center whitespace-nowrap">
          <p className="leading-[normal]">Standaard herstellen</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_2px_4px_0px_rgba(37,38,38,0.08)]" />
    </div>
  );
}

function Container3() {
  return (
    <div className="h-[35px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between py-[24px] relative size-full">
          <ButtonStandardConfirmatory1 />
        </div>
      </div>
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex h-[19.5px] items-start relative shrink-0 w-full" data-name="Label">
      <p className="flex-[1_0_0] font-['Open_Sans:SemiBold',sans-serif] leading-[19.5px] min-h-px min-w-px not-italic relative text-[#252626] text-[13px] whitespace-pre-wrap">Aantal Rijen (Y-as)</p>
    </div>
  );
}

function Wrapper() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="wrapper">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="wrapper">
          <path d="M4.66667 8H11.3333" id="icon" stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function DynIcon24Minus() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[16px]" data-name="dyn-icon-24-minus">
      <Wrapper />
    </div>
  );
}

function ButtonStandardConfirmatory2() {
  return (
    <div className="bg-white max-w-[32px] min-w-[32px] relative rounded-[8px] shrink-0 size-[32px]" data-name="Button standard confirmatory">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center justify-center max-w-[inherit] min-w-[inherit] overflow-clip px-[16px] relative rounded-[inherit] size-full">
        <DynIcon24Minus />
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_2px_4px_0px_rgba(37,38,38,0.08)]" />
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[21px] relative shrink-0 w-[42px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Open_Sans:Regular',sans-serif] leading-[21px] left-[21.48px] not-italic text-[#252626] text-[14px] text-center top-0">3</p>
      </div>
    </div>
  );
}

function Wrapper1() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="wrapper">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="wrapper">
          <path d={svgPaths.pabdfc00} id="Vector" stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeMiterlimit="10" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function DynIcon24Plus() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[16px]" data-name="dyn-icon-24-plus">
      <Wrapper1 />
    </div>
  );
}

function ButtonStandardConfirmatory3() {
  return (
    <div className="bg-white max-w-[32px] min-w-[32px] relative rounded-[8px] shrink-0 size-[32px]" data-name="Button standard confirmatory">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center justify-center max-w-[inherit] min-w-[inherit] overflow-clip px-[16px] relative rounded-[inherit] size-full">
        <DynIcon24Plus />
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_2px_4px_0px_rgba(37,38,38,0.08)]" />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex gap-[10.5px] h-[35px] items-center relative shrink-0 w-full" data-name="Container">
      <ButtonStandardConfirmatory2 />
      <Text1 />
      <ButtonStandardConfirmatory3 />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[21px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Open_Sans:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#8a8a8a] text-[14px] top-0">Min: 2, Max: 6</p>
    </div>
  );
}

function Container5() {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[7px] items-start relative row-[1] self-stretch shrink-0" data-name="Container">
      <Label />
      <Container6 />
      <Paragraph />
    </div>
  );
}

function Label1() {
  return (
    <div className="content-stretch flex h-[19.5px] items-start relative shrink-0 w-full" data-name="Label">
      <p className="flex-[1_0_0] font-['Open_Sans:SemiBold',sans-serif] leading-[19.5px] min-h-px min-w-px not-italic relative text-[#252626] text-[13px] whitespace-pre-wrap">Aantal Kolommen (X-as)</p>
    </div>
  );
}

function Wrapper2() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="wrapper">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="wrapper">
          <path d="M4.66667 8H11.3333" id="icon" stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function DynIcon24Minus1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[16px]" data-name="dyn-icon-24-minus">
      <Wrapper2 />
    </div>
  );
}

function ButtonStandardConfirmatory4() {
  return (
    <div className="bg-white max-w-[32px] min-w-[32px] relative rounded-[8px] shrink-0 size-[32px]" data-name="Button standard confirmatory">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center justify-center max-w-[inherit] min-w-[inherit] overflow-clip px-[16px] relative rounded-[inherit] size-full">
        <DynIcon24Minus1 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_2px_4px_0px_rgba(37,38,38,0.08)]" />
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[21px] relative shrink-0 w-[42px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Open_Sans:Regular',sans-serif] leading-[21px] left-[21.48px] not-italic text-[#252626] text-[14px] text-center top-0">3</p>
      </div>
    </div>
  );
}

function Wrapper3() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="wrapper">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="wrapper">
          <path d={svgPaths.pabdfc00} id="Vector" stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeMiterlimit="10" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function DynIcon24Plus1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[16px]" data-name="dyn-icon-24-plus">
      <Wrapper3 />
    </div>
  );
}

function ButtonStandardConfirmatory5() {
  return (
    <div className="bg-white max-w-[32px] min-w-[32px] relative rounded-[8px] shrink-0 size-[32px]" data-name="Button standard confirmatory">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center justify-center max-w-[inherit] min-w-[inherit] overflow-clip px-[16px] relative rounded-[inherit] size-full">
        <DynIcon24Plus1 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_2px_4px_0px_rgba(37,38,38,0.08)]" />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex gap-[10.5px] h-[35px] items-center relative shrink-0 w-full" data-name="Container">
      <ButtonStandardConfirmatory4 />
      <Text2 />
      <ButtonStandardConfirmatory5 />
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[21px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Open_Sans:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#8a8a8a] text-[14px] top-0">Min: 2, Max: 6</p>
    </div>
  );
}

function Container7() {
  return (
    <div className="col-[2] content-stretch flex flex-col gap-[7px] items-start relative row-[1] self-stretch shrink-0" data-name="Container">
      <Label1 />
      <Container8 />
      <Paragraph1 />
    </div>
  );
}

function Container4() {
  return (
    <div className="gap-[21px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[89.5px] relative shrink-0 w-full" data-name="Container">
      <Container5 />
      <Container7 />
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[21px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Open_Sans:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#8a8a8a] text-[14px] top-0 w-[316px] whitespace-pre-wrap">Grid Voorbeeld: 3 × 3 matrix (9 vakken totaal)</p>
    </div>
  );
}

function Container11() {
  return (
    <div className="absolute bg-white content-stretch flex items-center justify-center left-0 p-px rounded-[3.5px] size-[235.672px] top-0" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[3.5px]" />
      <p className="font-['Open_Sans:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#252626] text-[14px]">1</p>
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute bg-white content-stretch flex items-center justify-center left-[239.17px] p-px rounded-[3.5px] size-[235.672px] top-0" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[3.5px]" />
      <p className="font-['Open_Sans:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#252626] text-[14px]">2</p>
    </div>
  );
}

function Container13() {
  return (
    <div className="absolute bg-white content-stretch flex items-center justify-center left-[478.34px] p-px rounded-[3.5px] size-[235.672px] top-0" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[3.5px]" />
      <p className="font-['Open_Sans:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#252626] text-[14px]">3</p>
    </div>
  );
}

function Container14() {
  return (
    <div className="absolute bg-white content-stretch flex items-center justify-center left-0 p-px rounded-[3.5px] size-[235.672px] top-[239.17px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[3.5px]" />
      <p className="font-['Open_Sans:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#252626] text-[14px]">4</p>
    </div>
  );
}

function Container15() {
  return (
    <div className="absolute bg-white content-stretch flex items-center justify-center left-[239.17px] p-px rounded-[3.5px] size-[235.672px] top-[239.17px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[3.5px]" />
      <p className="font-['Open_Sans:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#252626] text-[14px]">5</p>
    </div>
  );
}

function Container16() {
  return (
    <div className="absolute bg-white content-stretch flex items-center justify-center left-[478.34px] p-px rounded-[3.5px] size-[235.672px] top-[239.17px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[3.5px]" />
      <p className="font-['Open_Sans:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#252626] text-[14px]">6</p>
    </div>
  );
}

function Container17() {
  return (
    <div className="absolute bg-white content-stretch flex items-center justify-center left-0 p-px rounded-[3.5px] size-[235.672px] top-[478.34px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[3.5px]" />
      <p className="font-['Open_Sans:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#252626] text-[14px]">7</p>
    </div>
  );
}

function Container18() {
  return (
    <div className="absolute bg-white content-stretch flex items-center justify-center left-[239.17px] p-px rounded-[3.5px] size-[235.672px] top-[478.34px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[3.5px]" />
      <p className="font-['Open_Sans:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#252626] text-[14px]">8</p>
    </div>
  );
}

function Container19() {
  return (
    <div className="absolute bg-white content-stretch flex items-center justify-center left-[478.34px] p-px rounded-[3.5px] size-[235.672px] top-[478.34px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[3.5px]" />
      <p className="font-['Open_Sans:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#252626] text-[14px]">9</p>
    </div>
  );
}

function Container10() {
  return (
    <div className="h-[714.016px] relative shrink-0 w-full" data-name="Container">
      <Container11 />
      <Container12 />
      <Container13 />
      <Container14 />
      <Container15 />
      <Container16 />
      <Container17 />
      <Container18 />
      <Container19 />
    </div>
  );
}

function Container9() {
  return (
    <div className="bg-[rgba(242,242,242,0.5)] h-[770.016px] relative rounded-[8px] shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[7px] items-start pt-[14px] px-[14px] relative size-full">
        <Paragraph2 />
        <Container10 />
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="bg-white relative rounded-[8px] shadow-[0px_2px_4px_0px_rgba(37,38,38,0.08)] shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[24px] relative w-full">
        <Heading1 />
        <Container3 />
        <Container4 />
        <Container9 />
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="h-[30px] relative shrink-0 w-full" data-name="Heading 2">
      <p className="absolute font-['Open_Sans:Regular',sans-serif] leading-[30px] left-0 not-italic text-[#252626] text-[20px] top-0">As Labels</p>
    </div>
  );
}

function DynIconInfo() {
  return (
    <div className="h-[16px] relative shrink-0 w-[15.997px]" data-name="dyn-icon-info">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9974 16">
        <g id="dyn-icon-info">
          <path d={svgPaths.p9077b00} fill="var(--fill-0, #1482CC)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Content">
      <DynIconInfo />
      <p className="flex-[1_0_0] font-['Open_Sans:Regular',sans-serif] leading-[0] min-h-px min-w-px not-italic relative text-[#116fae] text-[0px] text-[14px] whitespace-pre-wrap">
        <span className="font-['Open_Sans:Bold',sans-serif] leading-[normal]">Let op</span>
        <span className="leading-[normal]">{` `}</span>
        <span className="leading-[normal]">Het wijzigen van de grid afmetingen heeft invloed op hoe bestaande medewerkers worden weergegeven. Het systeem zal automatisch de prestatie- en potentieelwaarden van medewerkers toewijzen aan de nieuwe grid structuur.</span>
      </p>
    </div>
  );
}

function Section() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-h-px min-w-px relative" data-name="Section">
      <Content />
    </div>
  );
}

function Wrapper4() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="wrapper">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="wrapper">
          <path d="M8 8L16 16M16 8L8 16" id="icon" stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeMiterlimit="10" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function DynIcon24Close() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col items-center justify-center left-1/2 top-1/2" data-name="dyn-icon-24-close">
      <Wrapper4 />
    </div>
  );
}

function ButtonIcon() {
  return (
    <div className="absolute right-[8px] rounded-[8px] size-[32px] top-[8px]" data-name="Button icon">
      <DynIcon24Close />
    </div>
  );
}

function Alert() {
  return (
    <div className="bg-[#e7f2f9] relative rounded-[8px] shrink-0 w-full" data-name="Alert">
      <div aria-hidden="true" className="absolute border border-[#116fae] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_2px_4px_0px_rgba(37,38,38,0.08)]" />
      <div className="content-stretch flex gap-[48px] items-start pl-[24px] pr-[64px] py-[24px] relative w-full">
        <Section />
        <ButtonIcon />
      </div>
    </div>
  );
}

function Label2() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[14px] whitespace-nowrap">
        <p className="leading-[normal]">X-As label (Horizontaal)</p>
      </div>
    </div>
  );
}

function Field() {
  return (
    <div className="bg-white h-[32px] relative rounded-[4px] shrink-0 w-full" data-name="Field">
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[16px] py-[8px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#6b6b6b] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden">Specify attribute</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InputsTextField() {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start max-w-[512px] relative row-[1] self-start shrink-0" data-name="Inputs / Text field">
      <Label2 />
      <Field />
    </div>
  );
}

function Label3() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[14px] whitespace-nowrap">
        <p className="leading-[normal]">Y-As Label (Verticaal)</p>
      </div>
    </div>
  );
}

function Field1() {
  return (
    <div className="bg-white h-[32px] relative rounded-[4px] shrink-0 w-full" data-name="Field">
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[16px] py-[8px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#6b6b6b] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden">Specify attribute</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InputsTextField1() {
  return (
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start max-w-[512px] relative row-[1] self-start shrink-0" data-name="Inputs / Text field">
      <Label3 />
      <Field1 />
    </div>
  );
}

function Container21() {
  return (
    <div className="gap-[16px] gap-[21px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_fit-content(100%))] relative shrink-0 w-full" data-name="Container">
      <InputsTextField />
      <InputsTextField1 />
    </div>
  );
}

function Container20() {
  return (
    <div className="bg-white relative rounded-[8px] shadow-[0px_2px_4px_0px_rgba(37,38,38,0.08)] shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[24px] relative w-full">
        <Heading2 />
        <Alert />
        <Container21 />
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="h-[30px] relative shrink-0 w-full" data-name="Heading 2">
      <p className="absolute font-['Open_Sans:Regular',sans-serif] leading-[30px] left-0 not-italic text-[#252626] text-[20px] top-0 w-[263px] whitespace-pre-wrap">Kolom Labels (Performance)</p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[21px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Open_Sans:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#8a8a8a] text-[14px] top-0">Definieer labels voor elke kolom van links naar rechts</p>
    </div>
  );
}

function Label4() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[14px] whitespace-nowrap">
        <p className="leading-[normal]">Kolom 1</p>
      </div>
    </div>
  );
}

function Field2() {
  return (
    <div className="bg-white h-[32px] relative rounded-[4px] shrink-0 w-full" data-name="Field">
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[16px] py-[8px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#6b6b6b] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden">Low</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InputsTextField2() {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start max-w-[512px] relative row-[1] self-stretch shrink-0" data-name="Inputs / Text field">
      <Label4 />
      <Field2 />
    </div>
  );
}

function Label5() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[14px] whitespace-nowrap">
        <p className="leading-[normal]">Kolom 2</p>
      </div>
    </div>
  );
}

function Field3() {
  return (
    <div className="bg-white h-[32px] relative rounded-[4px] shrink-0 w-full" data-name="Field">
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[16px] py-[8px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#6b6b6b] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden">Medium</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InputsTextField3() {
  return (
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start max-w-[512px] relative row-[1] self-stretch shrink-0" data-name="Inputs / Text field">
      <Label5 />
      <Field3 />
    </div>
  );
}

function Label6() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[14px] whitespace-nowrap">
        <p className="leading-[normal]">Kolom 3</p>
      </div>
    </div>
  );
}

function Field4() {
  return (
    <div className="bg-white h-[32px] relative rounded-[4px] shrink-0 w-full" data-name="Field">
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[16px] py-[8px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#6b6b6b] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden">High</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InputsTextField4() {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start max-w-[512px] relative row-[2] self-start shrink-0" data-name="Inputs / Text field">
      <Label6 />
      <Field4 />
    </div>
  );
}

function Container23() {
  return (
    <div className="gap-[16px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(2,_fit-content(100%))] relative shrink-0 w-full" data-name="Container">
      <InputsTextField2 />
      <InputsTextField3 />
      <InputsTextField4 />
    </div>
  );
}

function Container22() {
  return (
    <div className="bg-white relative rounded-[8px] shadow-[0px_2px_4px_0px_rgba(37,38,38,0.08)] shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[24px] relative w-full">
        <Heading3 />
        <Paragraph3 />
        <Container23 />
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="h-[30px] relative shrink-0 w-full" data-name="Heading 2">
      <p className="absolute font-['Open_Sans:Regular',sans-serif] leading-[30px] left-0 not-italic text-[#252626] text-[20px] top-0 w-[193px] whitespace-pre-wrap">Rij Labels (Potential)</p>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="h-[21px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Open_Sans:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#8a8a8a] text-[14px] top-0">Definieer labels voor elke rij van beneden naar boven</p>
    </div>
  );
}

function Label7() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[14px] whitespace-nowrap">
        <p className="leading-[normal]">Rij 1 (Boven)</p>
      </div>
    </div>
  );
}

function Field5() {
  return (
    <div className="bg-white h-[32px] relative rounded-[4px] shrink-0 w-full" data-name="Field">
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[16px] py-[8px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#6b6b6b] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden">Low</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InputsTextField5() {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start max-w-[512px] relative row-[1] self-stretch shrink-0" data-name="Inputs / Text field">
      <Label7 />
      <Field5 />
    </div>
  );
}

function Label8() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[14px] whitespace-nowrap">
        <p className="leading-[normal]">Rij 2 (Boven)</p>
      </div>
    </div>
  );
}

function Field6() {
  return (
    <div className="bg-white h-[32px] relative rounded-[4px] shrink-0 w-full" data-name="Field">
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[16px] py-[8px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#6b6b6b] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden">Medium</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InputsTextField6() {
  return (
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start max-w-[512px] relative row-[1] self-stretch shrink-0" data-name="Inputs / Text field">
      <Label8 />
      <Field6 />
    </div>
  );
}

function Label9() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[14px] whitespace-nowrap">
        <p className="leading-[normal]">Rij 3 (Boven)</p>
      </div>
    </div>
  );
}

function Field7() {
  return (
    <div className="bg-white h-[32px] relative rounded-[4px] shrink-0 w-full" data-name="Field">
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[16px] py-[8px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#6b6b6b] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden">High</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InputsTextField7() {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start max-w-[512px] relative row-[2] self-start shrink-0" data-name="Inputs / Text field">
      <Label9 />
      <Field7 />
    </div>
  );
}

function Container25() {
  return (
    <div className="gap-[16px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(2,_fit-content(100%))] relative shrink-0 w-full" data-name="Container">
      <InputsTextField5 />
      <InputsTextField6 />
      <InputsTextField7 />
    </div>
  );
}

function Container24() {
  return (
    <div className="bg-white relative rounded-[8px] shadow-[0px_2px_4px_0px_rgba(37,38,38,0.08)] shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[14px] items-start p-[24px] relative w-full">
        <Heading4 />
        <Paragraph4 />
        <Container25 />
      </div>
    </div>
  );
}

function SettingsPage() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[21px] h-[2035.016px] items-start left-[1141.5px] top-[234px] w-[784px]" data-name="SettingsPage">
      <Container2 />
      <Container20 />
      <Container22 />
      <Container24 />
    </div>
  );
}

function MenuItem() {
  return <div className="absolute h-[64px] left-[372.41px] top-0 w-[2694.594px]" data-name="MenuItem" />;
}

function Container26() {
  return <div className="absolute border-[#dadada] border-b border-solid h-[64px] left-0 top-0 w-[3067px]" data-name="Container" />;
}

function Group() {
  return (
    <div className="absolute contents inset-[49.98%_0.4%_0_60.92%]" data-name="Group">
      <div className="absolute inset-[49.98%_0.4%_0_60.92%]" data-name="Vector_2">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.7395 16.0082">
          <path d={svgPaths.p18ceef80} fill="var(--fill-0, #0E7F88)" id="Vector_2" />
        </svg>
      </div>
    </div>
  );
}

function Tiles() {
  return (
    <div className="absolute contents inset-[0_0.29%_0_0]" data-name="Tiles">
      <div className="absolute bottom-1/2 left-[60.92%] right-[0.29%] top-0" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.7879 16">
          <path d={svgPaths.p2f835000} fill="var(--fill-0, #009F93)" id="Vector" />
        </svg>
      </div>
      <Group />
      <div className="absolute inset-[0_22.42%_62.58%_44.37%]" data-name="Vector_3">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.2261 11.9758">
          <path d={svgPaths.p14a44000} fill="var(--fill-0, #8CB501)" id="Vector_3" />
        </svg>
      </div>
      <div className="absolute inset-[62.58%_22.53%_0_44.37%]" data-name="Vector_4">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.1778 11.9758">
          <path d={svgPaths.p3017f00} fill="var(--fill-0, #EF564B)" id="Vector_4" />
        </svg>
      </div>
      <div className="absolute bottom-0 left-[22.24%] right-[39.08%] top-1/2" data-name="Vector_5">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.7395 16">
          <path d={svgPaths.p1ffbd700} fill="var(--fill-0, #F97C00)" id="Vector_5" />
        </svg>
      </div>
      <div className="absolute bottom-1/2 left-0 right-[39.08%] top-0" data-name="Vector_6">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.9385 16">
          <path d={svgPaths.p21517080} fill="var(--fill-0, #F4CD4E)" id="Vector_6" />
        </svg>
      </div>
    </div>
  );
}

function Icon3() {
  return (
    <div className="absolute contents inset-[0_0.28%_0_0]" data-name="Icon">
      <div className="absolute inset-[0_0.28%_0_0.11%]" data-name="Base">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45.6819 32">
          <path d={svgPaths.p1c7ac00} fill="var(--fill-0, #F4CD4E)" id="Base" />
        </svg>
      </div>
      <Tiles />
    </div>
  );
}

function Icon2() {
  return (
    <div className="h-[32px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <Icon3 />
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute content-stretch flex flex-col h-[32px] items-start left-0 top-0 w-[45.859px]" data-name="Icon">
      <Icon2 />
    </div>
  );
}

function Text3() {
  return (
    <div className="absolute h-[21px] left-[61.86px] top-[4px] w-[66.172px]" data-name="Text">
      <p className="absolute font-['Open_Sans:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#252626] text-[14px] top-0">{`Youforce `}</p>
    </div>
  );
}

function Logo() {
  return (
    <div className="absolute h-[32px] left-[16px] top-[16px] w-[128.031px]" data-name="Logo">
      <Icon1 />
      <Text3 />
    </div>
  );
}

function StdIcon24Home1() {
  return (
    <div className="absolute contents inset-[4.17%_0_12.5%_0]" data-name="Std-icon-24-home-1">
      <div className="absolute inset-[4.17%_0_12.5%_0]" data-name="Icon">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.999 20">
          <path d={svgPaths.p6e799f2} fill="var(--fill-0, #494A4A)" id="Icon" />
        </svg>
      </div>
    </div>
  );
}

function Icon4() {
  return (
    <div className="h-[24px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <StdIcon24Home1 />
    </div>
  );
}

function StdIcon24Home() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[16px] size-[24px] top-[20px]" data-name="StdIcon24Home">
      <Icon4 />
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="absolute h-[21px] left-[48px] top-[21.5px] w-[41.406px]" data-name="Paragraph">
      <p className="absolute font-['Open_Sans:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#252626] text-[14px] top-0">Home</p>
    </div>
  );
}

function Label10() {
  return (
    <div className="absolute h-[64px] left-[235px] top-0 w-[105.406px]" data-name="Label">
      <StdIcon24Home />
      <Paragraph5 />
    </div>
  );
}

function Label11() {
  return <div className="absolute h-[64px] left-0 top-0 w-[32px]" data-name="Label1" />;
}

function Container27() {
  return <div className="absolute border-[#dadada] border-b border-solid h-[64px] left-0 top-0 w-[32px]" data-name="Container" />;
}

function HorizontalMenuItem() {
  return (
    <div className="absolute bg-white h-[64px] left-[340.41px] top-0 w-[32px]" data-name="HorizontalMenuItem1">
      <Label11 />
      <Container27 />
    </div>
  );
}

function HorizontalMenuPrimaryLevelProductFeatures() {
  return (
    <div className="absolute bg-white h-[64px] left-0 top-0 w-[3067px]" data-name="HorizontalMenuPrimaryLevelProductFeatures">
      <MenuItem />
      <Container26 />
      <Logo />
      <Label10 />
      <HorizontalMenuItem />
    </div>
  );
}

function HorizontalMenuSubItem() {
  return (
    <div className="absolute bg-white h-[48px] left-0 top-0 w-[236px]" data-name="HorizontalMenuSubItem">
      <p className="absolute font-['Open_Sans:Regular',sans-serif] leading-[21px] left-[16px] not-italic text-[#252626] text-[14px] top-[13.5px]">HR cycle</p>
    </div>
  );
}

function HorizontalMenuSubItem1() {
  return (
    <div className="absolute bg-white h-[48px] left-[236px] top-0 w-[74.141px]" data-name="HorizontalMenuSubItem1">
      <p className="absolute font-['Open_Sans:Regular',sans-serif] leading-[21px] left-[16px] not-italic text-[#252626] text-[14px] top-[13.5px]">9-Grid</p>
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="absolute h-[21px] left-[16px] top-[13.5px] w-[73.156px]" data-name="Paragraph">
      <p className="absolute font-['Open_Sans:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#252626] text-[14px] top-0">Your team</p>
    </div>
  );
}

function HorizontalMenuSubItem2() {
  return (
    <div className="absolute bg-white h-[48px] left-[310.14px] opacity-0 top-0 w-[105.156px]" data-name="HorizontalMenuSubItem2">
      <Paragraph6 />
    </div>
  );
}

function NavigationSecondaryMenu() {
  return (
    <div className="absolute bg-white h-[48px] left-0 shadow-[0px_2px_4px_0px_rgba(37,38,38,0.08)] top-[64px] w-[3067px]" data-name="NavigationSecondaryMenu">
      <HorizontalMenuSubItem />
      <HorizontalMenuSubItem1 />
      <HorizontalMenuSubItem2 />
    </div>
  );
}

function Navigation() {
  return (
    <div className="absolute bg-white h-[112px] left-0 top-0 w-[3067px]" data-name="Navigation">
      <HorizontalMenuPrimaryLevelProductFeatures />
      <NavigationSecondaryMenu />
    </div>
  );
}

function App() {
  return (
    <div className="bg-[#f2f2f2] h-[2325.016px] relative shrink-0 w-full" data-name="App">
      <HorizontalMenuBar />
      <SettingsPage />
      <Navigation />
    </div>
  );
}

export default function VlootschaalApplication() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="Vlootschaal Application">
      <App />
    </div>
  );
}