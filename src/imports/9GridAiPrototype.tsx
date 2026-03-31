import svgPaths from "./svg-qc3s251kvg";

function Heading() {
  return (
    <div className="h-[36px] relative shrink-0 w-[269.453px]" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Ubuntu:Regular',sans-serif] leading-[36px] left-0 not-italic text-[#116fae] text-[24px] top-0 whitespace-nowrap">Vlootschaal Configuratie</p>
      </div>
    </div>
  );
}

function PageHeader() {
  return (
    <div className="relative shrink-0 w-[1200px]" data-name="PageHeader">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pr-[930.547px] relative w-full">
        <Heading />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <PageHeader />
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0" data-name="Content">
      <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-white whitespace-nowrap">
        <p className="leading-[normal]">Grid Dimensies</p>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0" data-name="Content">
      <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[normal]">Cel namen</p>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex gap-[8px] items-start px-[32px] relative w-full">
        <div className="bg-[#316245] content-stretch flex flex-col h-[32px] items-center justify-center min-w-[128px] px-[16px] py-[8px] relative rounded-[99px] shrink-0" data-name="Button facetqweqwewqqw01">
          <div aria-hidden="true" className="absolute border border-[#316245] border-solid inset-0 pointer-events-none rounded-[99px] shadow-[0px_2px_4px_0px_rgba(49,98,69,0.16)]" />
          <Content />
        </div>
        <div className="bg-white content-stretch flex flex-col h-[32px] items-center justify-center min-w-[128px] px-[16px] py-[8px] relative rounded-[99px] shrink-0" data-name="Button facetqweqwewqqw02">
          <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[99px] shadow-[0px_2px_4px_0px_rgba(37,38,38,0.08)]" />
          <Content1 />
        </div>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col items-start py-[32px] relative shrink-0 w-full">
      <Frame1 />
    </div>
  );
}

function Frame() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-full">
        <Frame2 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#dadada] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[30px] relative shrink-0 w-full" data-name="Heading 2">
      <p className="absolute font-['Open_Sans:Regular',sans-serif] leading-[30px] left-0 not-italic text-[#252626] text-[20px] top-[-1px] whitespace-nowrap">Grid Dimensies</p>
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex h-[19.5px] items-start relative shrink-0 w-full" data-name="Label">
      <p className="flex-[1_0_0] font-['Open_Sans:SemiBold',sans-serif] leading-[19.5px] min-h-px min-w-px not-italic relative text-[#252626] text-[13px]">Aantal rijen</p>
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M3.33333 8H12.6667" id="Vector" stroke="var(--stroke-0, #252626)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 size-[40px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#dadada] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[12px] py-px relative size-full">
        <Icon />
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="h-[24px] relative shrink-0 w-[48px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Open_Sans:SemiBold',sans-serif] leading-[24px] left-[24.42px] not-italic text-[#252626] text-[16px] text-center top-0 whitespace-nowrap">3</p>
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M3.33333 8H12.6667" id="Vector" stroke="var(--stroke-0, #252626)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M8 3.33333V12.6667" id="Vector_2" stroke="var(--stroke-0, #252626)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 size-[40px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#dadada] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[12px] py-px relative size-full">
        <Icon1 />
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex gap-[12px] h-[40px] items-center relative shrink-0 w-full" data-name="Container">
      <Button />
      <Text />
      <Button1 />
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[67.5px] items-start relative shrink-0 w-full" data-name="Container">
      <Label />
      <Container5 />
    </div>
  );
}

function Label1() {
  return (
    <div className="content-stretch flex h-[19.5px] items-start relative shrink-0 w-full" data-name="Label">
      <p className="flex-[1_0_0] font-['Open_Sans:SemiBold',sans-serif] leading-[19.5px] min-h-px min-w-px not-italic relative text-[#252626] text-[13px]">Aantal kolommen</p>
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M3.33333 8H12.6667" id="Vector" stroke="var(--stroke-0, #252626)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 size-[40px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#dadada] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[12px] py-px relative size-full">
        <Icon2 />
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[24px] relative shrink-0 w-[48px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Open_Sans:SemiBold',sans-serif] leading-[24px] left-[24.42px] not-italic text-[#252626] text-[16px] text-center top-0 whitespace-nowrap">3</p>
      </div>
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M3.33333 8H12.6667" id="Vector" stroke="var(--stroke-0, #252626)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M8 3.33333V12.6667" id="Vector_2" stroke="var(--stroke-0, #252626)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 size-[40px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#dadada] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[12px] py-px relative size-full">
        <Icon3 />
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex gap-[12px] h-[40px] items-center relative shrink-0 w-full" data-name="Container">
      <Button2 />
      <Text1 />
      <Button3 />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[67.5px] items-start relative shrink-0 w-full" data-name="Container">
      <Label1 />
      <Container7 />
    </div>
  );
}

function Label2() {
  return (
    <div className="h-[21px] relative shrink-0 w-[58.75px]" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Open_Sans:SemiBold',sans-serif] leading-[21px] left-0 not-italic text-[#252626] text-[14px] top-0 whitespace-nowrap">X-as titel</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="h-[21px] relative shrink-0 w-[534px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <Label2 />
      </div>
    </div>
  );
}

function TextInput() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[4px] w-[534px]" data-name="Text Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pl-[16px] pr-[8px] py-[8px] relative size-full">
          <p className="font-['Open_Sans:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-[rgba(37,38,38,0.5)] whitespace-nowrap">PERFORMANCE</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function InputField() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[68px] items-start relative shrink-0 w-full" data-name="InputField">
      <Container9 />
      <TextInput />
    </div>
  );
}

function Label3() {
  return (
    <div className="h-[21px] relative shrink-0 w-[58.313px]" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Open_Sans:SemiBold',sans-serif] leading-[21px] left-0 not-italic text-[#252626] text-[14px] top-0 whitespace-nowrap">Y-as titel</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="h-[21px] relative shrink-0 w-[534px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <Label3 />
      </div>
    </div>
  );
}

function TextInput1() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[4px] w-[534px]" data-name="Text Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pl-[16px] pr-[8px] py-[8px] relative size-full">
          <p className="font-['Open_Sans:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-[rgba(37,38,38,0.5)] whitespace-nowrap">POTENTIEEL</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function InputField1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[68px] items-start relative shrink-0 w-full" data-name="InputField">
      <Container10 />
      <TextInput1 />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] h-[152px] items-start relative shrink-0 w-full" data-name="Container">
      <InputField />
      <InputField1 />
    </div>
  );
}

function Container3() {
  return (
    <div className="bg-white h-[439px] relative rounded-[8px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#dadada] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col gap-[24px] items-start pb-px pt-[25px] px-[25px] relative size-full">
        <Heading1 />
        <Container4 />
        <Container6 />
        <Container8 />
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="h-[30px] relative shrink-0 w-full" data-name="Heading 2">
      <p className="absolute font-['Open_Sans:Regular',sans-serif] leading-[30px] left-0 not-italic text-[#252626] text-[20px] top-[-1px] whitespace-nowrap">Kolom Labels (PERFORMANCE)</p>
    </div>
  );
}

function Label4() {
  return (
    <div className="h-[21px] relative shrink-0 w-[54.938px]" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Open_Sans:SemiBold',sans-serif] leading-[21px] left-0 not-italic text-[#252626] text-[14px] top-0 whitespace-nowrap">Kolom 1</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[21px] relative shrink-0 w-[534px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <Label4 />
      </div>
    </div>
  );
}

function TextInput2() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[4px] w-[534px]" data-name="Text Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pl-[16px] pr-[8px] py-[8px] relative size-full">
          <p className="font-['Open_Sans:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-[rgba(37,38,38,0.5)] whitespace-nowrap">Laag</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function InputField2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[68px] items-start relative shrink-0 w-full" data-name="InputField">
      <Container13 />
      <TextInput2 />
    </div>
  );
}

function Label5() {
  return (
    <div className="h-[21px] relative shrink-0 w-[54.938px]" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Open_Sans:SemiBold',sans-serif] leading-[21px] left-0 not-italic text-[#252626] text-[14px] top-0 whitespace-nowrap">Kolom 2</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="h-[21px] relative shrink-0 w-[534px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <Label5 />
      </div>
    </div>
  );
}

function TextInput3() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[4px] w-[534px]" data-name="Text Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pl-[16px] pr-[8px] py-[8px] relative size-full">
          <p className="font-['Open_Sans:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-[rgba(37,38,38,0.5)] whitespace-nowrap">Gemiddeld</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function InputField3() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[68px] items-start relative shrink-0 w-full" data-name="InputField">
      <Container14 />
      <TextInput3 />
    </div>
  );
}

function Label6() {
  return (
    <div className="h-[21px] relative shrink-0 w-[54.938px]" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Open_Sans:SemiBold',sans-serif] leading-[21px] left-0 not-italic text-[#252626] text-[14px] top-0 whitespace-nowrap">Kolom 3</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[21px] relative shrink-0 w-[534px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <Label6 />
      </div>
    </div>
  );
}

function TextInput4() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[4px] w-[534px]" data-name="Text Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pl-[16px] pr-[8px] py-[8px] relative size-full">
          <p className="font-['Open_Sans:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-[rgba(37,38,38,0.5)] whitespace-nowrap">Hoog</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function InputField4() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[68px] items-start relative shrink-0 w-full" data-name="InputField">
      <Container15 />
      <TextInput4 />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] h-[228px] items-start relative shrink-0 w-full" data-name="Container">
      <InputField2 />
      <InputField3 />
      <InputField4 />
    </div>
  );
}

function Container11() {
  return (
    <div className="bg-white h-[324px] relative rounded-[8px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#dadada] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start pb-px pt-[25px] px-[25px] relative size-full">
        <Heading2 />
        <Container12 />
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="h-[30px] relative shrink-0 w-full" data-name="Heading 2">
      <p className="absolute font-['Open_Sans:Regular',sans-serif] leading-[30px] left-0 not-italic text-[#252626] text-[20px] top-[-1px] whitespace-nowrap">Rij Labels (POTENTIEEL)</p>
    </div>
  );
}

function Label7() {
  return (
    <div className="h-[21px] relative shrink-0 w-[28.391px]" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Open_Sans:SemiBold',sans-serif] leading-[21px] left-0 not-italic text-[#252626] text-[14px] top-0 whitespace-nowrap">Rij 1</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="h-[21px] relative shrink-0 w-[534px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <Label7 />
      </div>
    </div>
  );
}

function TextInput5() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[4px] w-[534px]" data-name="Text Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pl-[16px] pr-[8px] py-[8px] relative size-full">
          <p className="font-['Open_Sans:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-[rgba(37,38,38,0.5)] whitespace-nowrap">Hoog</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function InputField5() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[68px] items-start relative shrink-0 w-full" data-name="InputField">
      <Container18 />
      <TextInput5 />
    </div>
  );
}

function Label8() {
  return (
    <div className="h-[21px] relative shrink-0 w-[28.391px]" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Open_Sans:SemiBold',sans-serif] leading-[21px] left-0 not-italic text-[#252626] text-[14px] top-0 whitespace-nowrap">Rij 2</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="h-[21px] relative shrink-0 w-[534px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <Label8 />
      </div>
    </div>
  );
}

function TextInput6() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[4px] w-[534px]" data-name="Text Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pl-[16px] pr-[8px] py-[8px] relative size-full">
          <p className="font-['Open_Sans:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-[rgba(37,38,38,0.5)] whitespace-nowrap">Gemiddeld</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function InputField6() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[68px] items-start relative shrink-0 w-full" data-name="InputField">
      <Container19 />
      <TextInput6 />
    </div>
  );
}

function Label9() {
  return (
    <div className="h-[21px] relative shrink-0 w-[28.391px]" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Open_Sans:SemiBold',sans-serif] leading-[21px] left-0 not-italic text-[#252626] text-[14px] top-0 whitespace-nowrap">Rij 3</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[21px] relative shrink-0 w-[534px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <Label9 />
      </div>
    </div>
  );
}

function TextInput7() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[4px] w-[534px]" data-name="Text Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pl-[16px] pr-[8px] py-[8px] relative size-full">
          <p className="font-['Open_Sans:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-[rgba(37,38,38,0.5)] whitespace-nowrap">Laag</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function InputField7() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[68px] items-start relative shrink-0 w-full" data-name="InputField">
      <Container20 />
      <TextInput7 />
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] h-[228px] items-start relative shrink-0 w-full" data-name="Container">
      <InputField5 />
      <InputField6 />
      <InputField7 />
    </div>
  );
}

function Container16() {
  return (
    <div className="bg-white h-[324px] relative rounded-[8px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#dadada] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start pb-px pt-[25px] px-[25px] relative size-full">
        <Heading3 />
        <Container17 />
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="col-[1/span_2] content-stretch flex flex-col gap-[24px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <Frame />
      <Container3 />
      <Container11 />
      <Container16 />
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[1217px] relative shrink-0 w-full" data-name="Container">
      <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] pr-[616px] relative size-full">
        <Container2 />
      </div>
    </div>
  );
}

function VlootschaalConfig() {
  return (
    <div className="bg-[#f2f2f2] h-[1493px] relative shrink-0 w-full" data-name="VlootschaalConfig">
      <div className="content-stretch flex flex-col gap-[32px] items-start pt-[144px] px-[914.5px] relative size-full">
        <Container />
        <Container1 />
      </div>
    </div>
  );
}

function Body() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[1319px] items-start left-0 top-0 w-[3029px]" data-name="Body">
      <VlootschaalConfig />
    </div>
  );
}

function Heading4() {
  return (
    <div className="h-[30px] relative shrink-0 w-full" data-name="Heading 2">
      <p className="absolute font-['Open_Sans:Regular',sans-serif] leading-[30px] left-0 not-italic text-[#252626] text-[20px] top-[-1px] whitespace-nowrap">Live Preview</p>
    </div>
  );
}

function Container23() {
  return (
    <div className="h-[84px] relative w-[21px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <div className="flex h-[84px] items-center justify-center relative shrink-0 w-[21px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "18" } as React.CSSProperties}>
          <div className="flex-none rotate-90">
            <p className="font-['Open_Sans:Bold',sans-serif] leading-[21px] not-italic relative text-[#252626] text-[14px] whitespace-nowrap">POTENTIEEL</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="h-[502px] relative shrink-0 w-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[5.5px] relative size-full">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="flex-none rotate-180">
            <Container23 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[80.359px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-end pr-[12px] relative size-full">
        <p className="font-['Open_Sans:SemiBold',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[#252626] text-[13px] whitespace-nowrap">Hoog</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[80.359px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-end pr-[12px] relative size-full">
        <p className="font-['Open_Sans:SemiBold',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[#252626] text-[13px] whitespace-nowrap">Gemiddeld</p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[80.359px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-end pr-[12px] relative size-full">
        <p className="font-['Open_Sans:SemiBold',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[#252626] text-[13px] whitespace-nowrap">Laag</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="h-[502px] relative shrink-0 w-[80.359px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start py-[48px] relative size-full">
        <Container25 />
        <Container26 />
        <Container27 />
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="flex-[129.875_0_0] h-[19.5px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start px-[4px] relative size-full">
        <p className="flex-[1_0_0] font-['Open_Sans:SemiBold',sans-serif] leading-[19.5px] min-h-px min-w-px not-italic relative text-[#252626] text-[13px] text-center">Laag</p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="flex-[129.875_0_0] h-[19.5px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start px-[4px] relative size-full">
        <p className="flex-[1_0_0] font-['Open_Sans:SemiBold',sans-serif] leading-[19.5px] min-h-px min-w-px not-italic relative text-[#252626] text-[13px] text-center">Gemiddeld</p>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="flex-[129.875_0_0] h-[19.5px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start px-[4px] relative size-full">
        <p className="flex-[1_0_0] font-['Open_Sans:SemiBold',sans-serif] leading-[19.5px] min-h-px min-w-px not-italic relative text-[#252626] text-[13px] text-center">Hoog</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="absolute content-stretch flex h-[19.5px] items-start left-0 pr-[0.016px] top-0 w-[389.641px]" data-name="Container">
      <Container30 />
      <Container31 />
      <Container32 />
    </div>
  );
}

function Container35() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[95.188px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Open_Sans:SemiBold',sans-serif] leading-[19.5px] left-0 not-italic text-[#252626] text-[13px] top-[-1px] w-[82px]">Hoog potentieel, Lage performance</p>
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="h-[39px] relative shrink-0 w-[95.188px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Open_Sans:Regular',sans-serif] leading-[19.5px] left-0 not-italic text-[#6b6b6b] text-[13px] top-[-1px] w-[53px]">Talent in wording</p>
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[4px] h-[147px] items-start left-0 pl-[13px] pr-px py-[13px] rounded-[8px] top-0 w-[121.188px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#dadada] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Container35 />
      <Container36 />
    </div>
  );
}

function Container38() {
  return (
    <div className="h-[58.5px] relative shrink-0 w-[105.266px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Open_Sans:SemiBold',sans-serif] leading-[19.5px] left-0 not-italic text-[#252626] text-[13px] top-[-1px] w-[105px]">Hoog potentieel, Gemiddelde performance</p>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[105.266px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Open_Sans:Regular',sans-serif] leading-[19.5px] min-h-px min-w-px not-italic relative text-[#6b6b6b] text-[13px]">Rijzende ster</p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[4px] h-[147px] items-start left-[129.19px] pb-px pl-[13px] pr-px pt-[13px] rounded-[8px] top-0 w-[131.266px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#dadada] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Container38 />
      <Container39 />
    </div>
  );
}

function Container41() {
  return (
    <div className="h-[78px] relative shrink-0 w-[95.188px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Open_Sans:SemiBold',sans-serif] leading-[19.5px] left-0 not-italic text-[#252626] text-[13px] top-[-1px] w-[82px]">Hoog potentieel, Hoge performance</p>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[95.188px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Open_Sans:Regular',sans-serif] leading-[19.5px] min-h-px min-w-px not-italic relative text-[#6b6b6b] text-[13px]">Top talent</p>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[4px] h-[147px] items-start left-[268.45px] pb-px pl-[13px] pr-px pt-[13px] rounded-[8px] top-0 w-[121.188px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#dadada] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Container41 />
      <Container42 />
    </div>
  );
}

function Container44() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[95.188px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Open_Sans:SemiBold',sans-serif] leading-[19.5px] left-0 not-italic text-[#252626] text-[13px] top-[-1px] w-[82px]">Gemiddeld potentieel, Lage performance</p>
      </div>
    </div>
  );
}

function Container45() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[95.188px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Open_Sans:Regular',sans-serif] leading-[19.5px] min-h-px min-w-px not-italic relative text-[#6b6b6b] text-[13px]">Twijfelgeval</p>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[4px] h-[127.5px] items-start left-0 pl-[13px] pr-px py-[13px] rounded-[8px] top-[155px] w-[121.188px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#dadada] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Container44 />
      <Container45 />
    </div>
  );
}

function Container47() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[105.266px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Open_Sans:SemiBold',sans-serif] leading-[19.5px] left-0 not-italic text-[#252626] text-[13px] top-[-1px] w-[82px]">Gemiddeld potentieel, Gemiddelde performance</p>
      </div>
    </div>
  );
}

function Container48() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[105.266px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Open_Sans:Regular',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[#6b6b6b] text-[13px] whitespace-nowrap">Kernmedewerker</p>
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[4px] h-[127.5px] items-start left-[129.19px] pl-[13px] pr-px py-[13px] rounded-[8px] top-[155px] w-[131.266px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#dadada] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Container47 />
      <Container48 />
    </div>
  );
}

function Container50() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[95.188px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Open_Sans:SemiBold',sans-serif] leading-[19.5px] left-0 not-italic text-[#252626] text-[13px] top-[-1px] w-[82px]">Gemiddeld potentieel, Hoge performance</p>
      </div>
    </div>
  );
}

function Container51() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[95.188px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Open_Sans:Regular',sans-serif] leading-[19.5px] min-h-px min-w-px not-italic relative text-[#6b6b6b] text-[13px]">Ervaren kracht</p>
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[4px] h-[127.5px] items-start left-[268.45px] pl-[13px] pr-px py-[13px] rounded-[8px] top-[155px] w-[121.188px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#dadada] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Container50 />
      <Container51 />
    </div>
  );
}

function Container53() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[95.188px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Open_Sans:SemiBold',sans-serif] leading-[19.5px] left-0 not-italic text-[#252626] text-[13px] top-[-1px] w-[82px]">Laag potentieel, Lage performance</p>
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div className="h-[39px] relative shrink-0 w-[95.188px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Open_Sans:Regular',sans-serif] leading-[19.5px] left-0 not-italic text-[#6b6b6b] text-[13px] top-[-1px] w-[63px]">Niet op de juiste plek</p>
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[4px] h-[147px] items-start left-0 pl-[13px] pr-px py-[13px] rounded-[8px] top-[290.5px] w-[121.188px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#dadada] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Container53 />
      <Container54 />
    </div>
  );
}

function Container56() {
  return (
    <div className="h-[58.5px] relative shrink-0 w-[105.266px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Open_Sans:SemiBold',sans-serif] leading-[19.5px] left-0 not-italic text-[#252626] text-[13px] top-[-1px] w-[101px]">Laag potentieel, Gemiddelde performance</p>
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[105.266px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Open_Sans:Regular',sans-serif] leading-[19.5px] min-h-px min-w-px not-italic relative text-[#6b6b6b] text-[13px]">Stabiele factor</p>
      </div>
    </div>
  );
}

function Container55() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[4px] h-[147px] items-start left-[129.19px] pb-px pl-[13px] pr-px pt-[13px] rounded-[8px] top-[290.5px] w-[131.266px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#dadada] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Container56 />
      <Container57 />
    </div>
  );
}

function Container59() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[95.188px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Open_Sans:SemiBold',sans-serif] leading-[19.5px] left-0 not-italic text-[#252626] text-[13px] top-[-1px] w-[82px]">Laag potentieel, Hoge performance</p>
      </div>
    </div>
  );
}

function Container60() {
  return (
    <div className="h-[39px] relative shrink-0 w-[95.188px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Open_Sans:Regular',sans-serif] leading-[19.5px] left-0 not-italic text-[#6b6b6b] text-[13px] top-[-1px] w-[68px]">Onmisbare specialist</p>
      </div>
    </div>
  );
}

function Container58() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[4px] h-[147px] items-start left-[268.45px] pl-[13px] pr-px py-[13px] rounded-[8px] top-[290.5px] w-[121.188px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#dadada] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Container59 />
      <Container60 />
    </div>
  );
}

function Container33() {
  return (
    <div className="absolute h-[437.5px] left-0 top-[27.5px] w-[389.641px]" data-name="Container">
      <Container34 />
      <Container37 />
      <Container40 />
      <Container43 />
      <Container46 />
      <Container49 />
      <Container52 />
      <Container55 />
      <Container58 />
    </div>
  );
}

function Container61() {
  return (
    <div className="absolute h-[21px] left-0 top-[481px] w-[389.641px]" data-name="Container">
      <p className="-translate-x-1/2 absolute font-['Open_Sans:Bold',sans-serif] leading-[21px] left-[194.84px] not-italic text-[#252626] text-[14px] text-center top-0 whitespace-nowrap">PERFORMANCE</p>
    </div>
  );
}

function Container28() {
  return (
    <div className="flex-[389.641_0_0] h-[502px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container29 />
        <Container33 />
        <Container61 />
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex gap-[16px] h-[502px] items-start overflow-clip relative shrink-0 w-full" data-name="Container">
      <Container22 />
      <Container24 />
      <Container28 />
    </div>
  );
}

function VlootschaalConfig1() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[24px] h-[606px] items-start left-[1531px] pb-px pt-[25px] px-[25px] rounded-[8px] top-[212px] w-[584px]" data-name="VlootschaalConfig">
      <div aria-hidden="true" className="absolute border border-[#dadada] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Heading4 />
      <Container21 />
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[20px] relative shrink-0 w-[56.469px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Open_Sans:SemiBold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#252626] text-[14px] whitespace-nowrap">HR cycle</p>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="h-[47px] relative shrink-0 w-[50.141px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#116fae] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pb-[2px] px-[4px] relative size-full">
        <p className="font-['Open_Sans:Bold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#116fae] text-[14px] text-center whitespace-nowrap">9-Grid</p>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="h-[47px] opacity-50 relative shrink-0 w-[78.5px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[4px] relative size-full">
        <p className="font-['Open_Sans:SemiBold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#252626] text-[14px] text-center whitespace-nowrap">Your team</p>
      </div>
    </div>
  );
}

function Layout() {
  return (
    <div className="absolute bg-white content-stretch flex gap-[40px] h-[48px] items-center left-0 pb-px pl-[40px] top-[64px] w-[3029px]" data-name="Layout">
      <div aria-hidden="true" className="absolute border-[#dadada] border-b border-solid inset-0 pointer-events-none" />
      <Text2 />
      <Button4 />
      <Button5 />
    </div>
  );
}

function Icon4() {
  return (
    <div className="flex-[1_0_0] h-[32px] min-h-px min-w-px relative" data-name="Icon">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute inset-[0_68.15%_0_0.03%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45.822 32">
            <path d={svgPaths.p2951b700} fill="var(--fill-0, #F4CD4E)" id="Vector" />
          </svg>
        </div>
        <div className="absolute bottom-1/2 left-[19.46%] right-[68.15%] top-0" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.8424 16">
            <path d={svgPaths.p219a1a00} fill="var(--fill-0, #009F93)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[49.98%_68.18%_0_19.46%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.794 16.0082">
            <path d={svgPaths.pf2ec300} fill="var(--fill-0, #0E7F88)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[0_75.22%_62.58%_14.18%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.2727 11.9758">
            <path d={svgPaths.p1dbe2870} fill="var(--fill-0, #8CB501)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[62.58%_75.25%_0_14.18%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.2243 11.9758">
            <path d={svgPaths.p3d9d900} fill="var(--fill-0, #EF564B)" id="Vector" />
          </svg>
        </div>
        <div className="absolute bottom-0 left-[7.1%] right-[80.54%] top-1/2" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.794 16">
            <path d={svgPaths.p4b08f00} fill="var(--fill-0, #F97C00)" id="Vector" />
          </svg>
        </div>
        <div className="absolute bottom-1/2 left-0 right-[80.54%] top-0" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28.0242 16">
            <path d={svgPaths.p3121e880} fill="var(--fill-0, #F4CD4E)" id="Vector" />
          </svg>
        </div>
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[34.38%_25.69%_18.75%_38.89%] leading-[normal] not-italic text-[#252626] text-[12px] whitespace-nowrap">Youforce</p>
      </div>
    </div>
  );
}

function Container63() {
  return (
    <div className="flex-[1_0_0] h-[32px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <Icon4 />
      </div>
    </div>
  );
}

function Icon5() {
  return (
    <div className="h-[16px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[4.17%_0_12.5%_0]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9993 13.3333">
          <path d={svgPaths.p3c118d00} fill="var(--fill-0, #252626)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Container66() {
  return (
    <div className="opacity-60 relative shrink-0 size-[16px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon5 />
      </div>
    </div>
  );
}

function Text3() {
  return (
    <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Open_Sans:SemiBold',sans-serif] leading-[24px] left-0 not-italic text-[#252626] text-[16px] top-0 whitespace-nowrap">Home</p>
      </div>
    </div>
  );
}

function Container65() {
  return (
    <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center px-[16px] relative size-full">
          <Container66 />
          <Text3 />
        </div>
      </div>
    </div>
  );
}

function Container64() {
  return (
    <div className="h-[24px] relative shrink-0 w-[106.281px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <Container65 />
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="h-[32px] relative shrink-0 w-[290.281px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[40px] items-center relative size-full">
        <Container63 />
        <Container64 />
      </div>
    </div>
  );
}

function Layout1() {
  return (
    <div className="absolute bg-white content-stretch flex h-[64px] items-center justify-between left-0 pb-px pl-[24px] pr-[2714.719px] top-0 w-[3029px]" data-name="Layout">
      <div aria-hidden="true" className="absolute border-[#dadada] border-b border-solid inset-0 pointer-events-none shadow-[0px_2px_4px_0px_rgba(37,38,38,0.08)]" />
      <Container62 />
    </div>
  );
}

export default function Component9GridAiPrototype() {
  return (
    <div className="bg-white relative size-full" data-name="9Grid AI prototype">
      <Body />
      <VlootschaalConfig1 />
      <Layout />
      <Layout1 />
    </div>
  );
}