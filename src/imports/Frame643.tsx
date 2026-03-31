import svgPaths from "./svg-fxs5z686ex";

function Icon() {
  return (
    <div className="h-[32px] relative shrink-0 w-[45.87px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45.8704 32.0004">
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

function Text() {
  return (
    <div className="content-stretch flex items-start pt-[4px] relative shrink-0" data-name="Text">
      <p className="font-['Ubuntu:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#252626] text-[20px]">Youforce</p>
    </div>
  );
}

function Logo() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Logo">
      <Icon />
      <Text />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col h-[64px] items-start justify-center px-[16px] relative shrink-0 w-[234px]">
      <Logo />
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex gap-[8px] h-[64px] items-center justify-center px-[16px] py-[22px] relative shrink-0" data-name="Label">
      <div className="h-[24px] overflow-clip relative shrink-0 w-[24.001px]" data-name="Std-icon-24-home-1">
        <div className="absolute inset-[4.17%_0_12.5%_0]" data-name="Icon">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.999 20">
            <path d={svgPaths.p6e799f2} fill="var(--fill-0, #494A4A)" id="Icon" />
          </svg>
        </div>
      </div>
      <p className="font-['Ubuntu:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#252626] text-[16px]">Home</p>
    </div>
  );
}

function Label1() {
  return <div className="content-stretch flex h-[64px] items-center justify-center px-[16px] py-[22px] shrink-0" data-name="Label" />;
}

function HorizontalMenuPrimaryLevelProductFeatures() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="Horizontal menu primary level – product features">
      <div aria-hidden="true" className="absolute border-[#dadada] border-b border-solid inset-0 pointer-events-none" />
      <Frame1 />
      <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name=".Horizontal menu item">
        <Label />
      </div>
      <div className="bg-white content-stretch flex flex-col items-center justify-center relative shrink-0" data-name=".Horizontal menu item">
        <div aria-hidden="true" className="absolute border-[#dadada] border-b border-solid inset-0 pointer-events-none" />
        <Label1 />
      </div>
      <div className="flex-[1_0_0] h-[64px] min-h-px min-w-px" data-name="Menu item" />
    </div>
  );
}

function NavigationSecondaryMenu() {
  return (
    <div className="bg-white content-stretch flex items-start relative shadow-[0px_2px_4px_0px_rgba(37,38,38,0.08)] shrink-0 w-full" data-name="Navigation / Secondary menu">
      <div className="bg-white content-stretch flex gap-[8px] items-center px-[16px] py-[13px] relative self-stretch shrink-0 w-[236px]" data-name=".Horizontal menu sub item">
        <p className="font-['Open_Sans:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#252626] text-[14px]">Talent management</p>
      </div>
      <div className="bg-white content-stretch flex gap-[8px] h-[48px] items-center justify-center px-[16px] py-[13px] relative shrink-0" data-name=".Horizontal menu sub item">
        <p className="font-['Open_Sans:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#252626] text-[14px]">Gespreksformulieren</p>
      </div>
      <div className="bg-white content-stretch flex gap-[8px] h-[48px] items-center justify-center px-[16px] py-[13px] relative shrink-0" data-name=".Horizontal menu sub item">
        <p className="font-['Open_Sans:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#252626] text-[14px]">Vragen</p>
      </div>
    </div>
  );
}

function PlaySymbol() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Play Symbol">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_4022_814)" id="Play Symbol">
          <path d={svgPaths.p18fe1800} fill="var(--fill-0, #1482CC)" id="Container" />
          <g clipPath="url(#clip1_4022_814)" id="Arrow Small">
            <rect fill="var(--fill-0, white)" height="16" id="Container_2" opacity="0.01" transform="rotate(90 16 0)" width="16" x="16" />
            <g id="Arrow Small_2">
              <path clipRule="evenodd" d={svgPaths.p383d43b0} fill="var(--fill-0, white)" fillRule="evenodd" />
              <path d={svgPaths.p39315380} fill="var(--stroke-0, white)" />
            </g>
          </g>
        </g>
        <defs>
          <clipPath id="clip0_4022_814">
            <rect fill="white" height="16" width="16" />
          </clipPath>
          <clipPath id="clip1_4022_814">
            <rect fill="white" height="16" transform="matrix(0 1 -1 0 16 0)" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-center left-0 top-0">
      <PlaySymbol />
      <p className="font-['Open_Sans:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#116fae] text-[14px]">Ga terug</p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px min-w-px relative">
      <div className="flex flex-col font-['Ubuntu:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#116fae] text-[24px] w-[min-content]" style={{ fontFeatureSettings: "'ss04'" }}>
        <p className="leading-[normal] whitespace-pre-wrap">Formulier toevoegen</p>
      </div>
      <div className="h-[24px] relative shrink-0 w-[145px]" data-name="Breadcrumbs back button">
        <Frame />
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[16px] items-center justify-end relative shrink-0">
      <button className="bg-white h-[32px] relative rounded-[8px] shrink-0 w-[128px]" data-name="Button standard confirmatory">
        <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[16px] relative rounded-[inherit] size-full">
          <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[14px] text-center whitespace-nowrap">
            <p className="leading-[normal]">Concept opslaan</p>
          </div>
        </div>
        <div aria-hidden="true" className="absolute border border-[#8a8a8a] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_2px_4px_0px_rgba(37,38,38,0.08)]" />
      </button>
      <button className="bg-[#2d7048] h-[32px] relative rounded-[8px] shrink-0 w-[128px]" data-name="Button standard confirmatory">
        <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[16px] relative rounded-[inherit] size-full">
          <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-white whitespace-nowrap">
            <p className="leading-[normal]">Verzenden</p>
          </div>
        </div>
        <div aria-hidden="true" className="absolute border border-[#2d7048] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_2px_4px_0px_rgba(49,98,69,0.16)]" />
      </button>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-[927px]">
      <Frame6 />
      <Frame3 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="bg-[#f7f7f7] content-stretch flex flex-col items-center py-[32px] relative shrink-0 w-full">
      <Frame2 />
    </div>
  );
}

export default function Frame5() {
  return (
    <div className="content-stretch flex flex-col items-center relative size-full">
      <div className="bg-white content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="NAV-YC-Talent-beheerv2">
        <HorizontalMenuPrimaryLevelProductFeatures />
        <NavigationSecondaryMenu />
      </div>
      <Frame4 />
    </div>
  );
}