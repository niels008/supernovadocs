import svgPaths from "./svg-zaz2e3v6n";
import imgWhitelabeling from "figma:asset/c55bfdb0d0d261b5225422a11dab5e703bfe7640.png";
import imgBackgroundImage from "figma:asset/b8a7e0028a6e222440a65d397cefc2b1880c0411.png";

function Icon() {
  return (
    <div className="h-[32px] relative shrink-0 w-[45.869px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45.8704 32.0004">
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
      <p className="font-['Ubuntu:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#252626] text-[20px] w-[126px] whitespace-pre-wrap">Youforce</p>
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

function Frame4() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center px-[16px] relative self-stretch shrink-0 w-[220px]">
      <Logo />
    </div>
  );
}

function Icon16Home() {
  return (
    <div className="h-[16px] relative shrink-0 w-[16.001px]" data-name="Icon-16-home-1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.0007 16">
        <g id="Icon-16-home-1">
          <path d={svgPaths.p1750af80} fill="var(--fill-0, #1482CC)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex items-center justify-between px-[16px] py-[21px] relative shrink-0 w-[102.001px]" data-name="Label">
      <div aria-hidden="true" className="absolute border-[#1482cc] border-b-4 border-solid inset-0 pointer-events-none" />
      <Icon16Home />
      <p className="font-['Open_Sans:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1482cc] text-[16px]">Home</p>
    </div>
  );
}

function HorizontalMenuItem() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center relative shrink-0" data-name=".Horizontal menu item">
      <div aria-hidden="true" className="absolute border-[#dadada] border-b border-solid inset-0 pointer-events-none" />
      <Label />
    </div>
  );
}

function HorizontalMenuItem1() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center relative shrink-0" data-name=".Horizontal menu item">
      <div aria-hidden="true" className="absolute border-[#dadada] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function MenuItem() {
  return <div className="flex-[1_0_0] h-[64px] min-h-px min-w-px" data-name="Menu item" />;
}

function ItemHorizontalMenuButton() {
  return <div className="absolute h-[64px] right-0 top-0 w-[56px]" data-name="Item /.Horizontal menu button" />;
}

function Icon1() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_4013_8188)" id="Icon">
          <path d={svgPaths.pfb1e700} fill="var(--fill-0, #494A4A)" id="Icon_2" />
        </g>
        <defs>
          <clipPath id="clip0_4013_8188">
            <rect fill="white" height="24" width="24" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconButton() {
  return (
    <div className="h-[64px] relative shrink-0 w-[56px]" data-name="Icon button">
      <ItemHorizontalMenuButton />
      <Icon1 />
    </div>
  );
}

function YfSegmentedControlItem() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] h-[32px] items-center justify-center min-h-[28px] px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-name="_YF Segmented control item">
      <div aria-hidden="true" className="absolute border border-[#dadada] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <p className="font-['Open_Sans:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#252626] text-[14px]">HR voor anderen</p>
    </div>
  );
}

function YfSegmentedControlItem1() {
  return (
    <div className="content-stretch flex gap-[12px] h-[32px] items-center justify-center min-h-[28px] px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-name="_YF Segmented control item">
      <p className="font-['Open_Sans:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#252626] text-[14px]">Persoonlijk</p>
    </div>
  );
}

function YfSegmentedControlItem2() {
  return (
    <div className="content-stretch flex gap-[12px] h-[32px] items-center justify-center min-h-[28px] px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-name="_YF Segmented control item">
      <p className="font-['Open_Sans:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#252626] text-[14px]">Beheer</p>
    </div>
  );
}

function YfSegmentedControls() {
  return (
    <div className="bg-[#dadada] content-center flex flex-wrap gap-[8px] items-center p-[2px] relative rounded-[12px] shrink-0" data-name="YF Segmented controls">
      <YfSegmentedControlItem />
      <YfSegmentedControlItem1 />
      <YfSegmentedControlItem2 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center px-[16px] relative self-stretch shrink-0">
      <YfSegmentedControls />
    </div>
  );
}

function Wrapper() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Wrapper">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Wrapper">
          <path d={svgPaths.p2a3f9400} id="Icon" stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function DynIcon24UserPlaceholder() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[32px]" data-name="dyn-icon-24-user-placeholder">
      <Wrapper />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
      <DynIcon24UserPlaceholder />
    </div>
  );
}

function Dropdown() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Dropdown">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Dropdown">
          <g id="Container" />
          <path d="M4 7L8 11L12 7" id="Icon" stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex gap-[16px] items-center justify-end relative shrink-0">
      <Frame5 />
      <Dropdown />
    </div>
  );
}

function Col() {
  return (
    <div className="content-stretch flex items-center justify-end px-[16px] relative self-stretch shrink-0" data-name="Col">
      <Frame6 />
    </div>
  );
}

function PrimaryLevel() {
  return (
    <div className="absolute content-stretch flex items-start left-0 right-0 top-0" data-name="Primary level">
      <Frame4 />
      <HorizontalMenuItem />
      <HorizontalMenuItem1 />
      <MenuItem />
      <IconButton />
      <Frame7 />
      <Col />
    </div>
  );
}

function HorizontalMenuMijnYouforce() {
  return (
    <div className="bg-white h-[64px] relative shrink-0 w-full" data-name="Horizontal menu mijn youforce">
      <div aria-hidden="true" className="absolute border-[#dadada] border-b border-solid inset-0 pointer-events-none" />
      <PrimaryLevel />
    </div>
  );
}

function Logo1() {
  return (
    <div className="-translate-x-1/2 absolute bottom-[24px] contents left-1/2" data-name="Logo">
      <div className="-translate-x-1/2 absolute bottom-[26.75px] h-[18.403px] left-[calc(50%-67.39px)] w-[27.219px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.2191 18.4025">
          <path d={svgPaths.p2c213300} fill="var(--fill-0, #E70641)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 absolute bottom-[27.02px] h-[17.956px] left-[calc(50%+10.96px)] w-[13.156px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.1556 17.9556">
          <path d={svgPaths.pedfb900} fill="var(--fill-0, #1A1A18)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 absolute bottom-[27.02px] h-[17.956px] left-[calc(50%-40.46px)] w-[13.067px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.0667 17.9556">
          <path d={svgPaths.p2527ba00} fill="var(--fill-0, #1A1A18)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 absolute bottom-[27.02px] h-[17.956px] left-[calc(50%-29.39px)] w-[3.556px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.55556 17.9556">
          <path d={svgPaths.p2d43fe40} fill="var(--fill-0, #1A1A18)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 absolute bottom-[27.02px] h-[17.956px] left-[calc(50%-5.75px)] w-[16.177px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.1766 17.9556">
          <path d={svgPaths.p19776c80} fill="var(--fill-0, #1A1A18)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 absolute bottom-[26.93px] h-[18.045px] left-[calc(50%-20.54px)] w-[7.265px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.26451 18.0445">
          <path d={svgPaths.p2a59a200} fill="var(--fill-0, #1A1A18)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 absolute bottom-[29.96px] h-[12.267px] left-[calc(50%+46.11px)] w-[6.311px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.31077 12.2666">
          <path d={svgPaths.p1954ace0} fill="var(--fill-0, #1A1A18)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 absolute bottom-[29.84px] h-[12.481px] left-[calc(50%+55.31px)] w-[9.094px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.09387 12.4805">
          <path d={svgPaths.p2c979e20} fill="var(--fill-0, #1A1A18)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 absolute bottom-[29.77px] h-[12.55px] left-[calc(50%+67.97px)] w-[9.912px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.91185 12.5502">
          <path d={svgPaths.p2492f400} fill="var(--fill-0, #1A1A18)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 absolute bottom-[29.76px] h-[15.125px] left-[calc(50%+77.62px)] w-[6.756px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.75552 15.1246">
          <path d={svgPaths.p36c73df0} fill="var(--fill-0, #1A1A18)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 absolute bottom-[24px] h-[24px] left-[calc(50%+30.2px)] w-[1.511px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.51114 24">
          <path d="M1.51114 0H0V24H1.51114V0Z" fill="var(--fill-0, #1A1A18)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function DefaultPage1() {
  return (
    <div className="absolute bg-[#f7f7f7] inset-0 overflow-clip" data-name="Default page">
      <Logo1 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex items-center pr-[8px] relative shrink-0">
      <p className="font-['Ubuntu:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#252626] text-[20px]">Mark</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <p className="font-['Ubuntu:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#252626] text-[20px]">Goedemiddag</p>
      <Frame3 />
    </div>
  );
}

function LogoGreeting() {
  return (
    <div className="-translate-y-1/2 absolute bg-white content-stretch flex items-center left-[24px] p-[16px] rounded-[8px] shadow-[0px_9px_15px_0px_rgba(0,0,0,0.04),-7px_-2px_7px_0px_rgba(0,0,0,0.02)] top-1/2" data-name="Logo & greeting">
      <Frame2 />
    </div>
  );
}

function Whitelabeling() {
  return (
    <div className="absolute h-[200px] left-[48px] shadow-[0px_1px_1px_0px_rgba(22,62,89,0.1)] top-[33px] w-[880px]" data-name="Whitelabeling">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgWhitelabeling} />
      <div className="absolute inset-0 rounded-[8px]" data-name="Background image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgBackgroundImage} />
      </div>
      <LogoGreeting />
    </div>
  );
}

function ContentBlockHeader() {
  return (
    <div className="bg-[#116fae] h-[64px] relative rounded-tl-[8px] rounded-tr-[8px] shrink-0 w-full" data-name="Content block header">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[32px] relative size-full">
          <p className="flex-[1_0_0] font-['Ubuntu:Regular',sans-serif] leading-[normal] min-h-px min-w-px not-italic relative text-[20px] text-white whitespace-pre-wrap">Favorieten (1/7)</p>
        </div>
      </div>
    </div>
  );
}

function StdIconStar() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Std-icon-star">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Std-icon-star">
          <path d={svgPaths.p1ad06100} fill="var(--fill-0, #116FAE)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function FavToggle() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center max-w-[24px] p-[8px] relative shrink-0" data-name="Fav toggle">
      <StdIconStar />
    </div>
  );
}

function SubMenuItemV() {
  return (
    <div className="h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="Sub menu item v2">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[4px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#252626] text-[16px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden">Bezettingsoverzicht</p>
          </div>
          <FavToggle />
        </div>
      </div>
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start py-[16px] relative shrink-0 w-full">
      <SubMenuItemV />
    </div>
  );
}

function List() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start px-[16px] relative rounded-bl-[8px] rounded-br-[8px] shrink-0 w-[416px]" data-name="List">
      <Frame21 />
    </div>
  );
}

function FavorietenTestExample() {
  return (
    <div className="content-stretch flex flex-col items-start relative shadow-[0px_1px_1px_0px_rgba(22,62,89,0.1)] shrink-0" data-name="FavorietenTestExample">
      <ContentBlockHeader />
      <List />
    </div>
  );
}

function Wrapper1() {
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
      <Wrapper1 />
    </div>
  );
}

function Text1() {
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
          <Text1 />
        </div>
      </div>
    </div>
  );
}

function ContentBlockHeader1() {
  return (
    <div className="bg-[#116fae] content-stretch flex h-[64px] items-center overflow-clip px-[32px] relative rounded-tl-[8px] rounded-tr-[8px] shrink-0 w-[416px]" data-name="Content block header">
      <PSearch />
    </div>
  );
}

function HeaderMenuTest() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="HeaderMenuTest">
      <ContentBlockHeader1 />
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px relative" data-name="Content">
      <div className="flex flex-col font-['Ubuntu:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">Contract en Dossier</p>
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

function DynIcon24ChevronDown() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[24px]" data-name="dyn-icon-24-chevron-down">
      <Wrapper2 />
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
          <Content1 />
          <DynIcon24ChevronDown />
          <NotificationDot />
        </div>
      </div>
    </div>
  );
}

function Menuuuwwww() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative rounded-[12px] shrink-0 w-full" data-name="menuuuwwww01010101">
      <Body />
    </div>
  );
}

function Content2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px relative" data-name="Content">
      <div className="flex flex-col font-['Ubuntu:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">Declareren</p>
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

function DynIcon24ChevronDown1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[24px]" data-name="dyn-icon-24-chevron-down">
      <Wrapper3 />
    </div>
  );
}

function NotificationDot1() {
  return <div className="-translate-x-1/2 absolute bg-[#ca7900] left-[calc(50%-75px)] opacity-0 rounded-[99px] size-[8px] top-[6px]" data-name="Notification dot" />;
}

function Body1() {
  return (
    <div className="h-[48px] relative rounded-[12px] shrink-0 w-full" data-name="Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[12px] relative size-full">
          <Content2 />
          <DynIcon24ChevronDown1 />
          <NotificationDot1 />
        </div>
      </div>
    </div>
  );
}

function Menuuuwwww1() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative rounded-[12px] shrink-0 w-full" data-name="menuuuwwww02020202">
      <Body1 />
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px relative" data-name="Content">
      <div className="flex flex-col font-['Ubuntu:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">Individueel Keuze Budget (IKB)</p>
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

function DynIcon24ChevronDown2() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[24px]" data-name="dyn-icon-24-chevron-down">
      <Wrapper4 />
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
          <Content3 />
          <DynIcon24ChevronDown2 />
          <NotificationDot2 />
        </div>
      </div>
    </div>
  );
}

function Menuuuwwww2() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative rounded-[12px] shrink-0 w-full" data-name="menuuuwwww03030303">
      <Body2 />
    </div>
  );
}

function Content4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px relative" data-name="Content">
      <div className="flex flex-col font-['Ubuntu:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">Mijn gegevens</p>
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

function DynIcon24ChevronDown3() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[24px]" data-name="dyn-icon-24-chevron-down">
      <Wrapper5 />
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
          <Content4 />
          <DynIcon24ChevronDown3 />
          <NotificationDot3 />
        </div>
      </div>
    </div>
  );
}

function Menuuuwwww3() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative rounded-[12px] shrink-0 w-full" data-name="menuuuwwww04040404">
      <Body3 />
    </div>
  );
}

function Content5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px relative" data-name="Content">
      <div className="flex flex-col font-['Ubuntu:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">Talent management</p>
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

function DynIcon24ChevronDown4() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative size-[24px]" data-name="dyn-icon-24-chevron-down">
      <Wrapper6 />
    </div>
  );
}

function NotificationDot4() {
  return <div className="-translate-x-1/2 absolute bg-[#ca7900] left-[calc(50%-75px)] opacity-0 rounded-[99px] size-[8px] top-[6px]" data-name="Notification dot" />;
}

function Body4() {
  return (
    <div className="h-[48px] relative rounded-tl-[12px] rounded-tr-[12px] shrink-0 w-full" data-name="Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[12px] relative size-full">
          <Content5 />
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none rotate-180">
              <DynIcon24ChevronDown4 />
            </div>
          </div>
          <NotificationDot4 />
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

function FavToggle1() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center max-w-[24px] opacity-0 p-[8px] relative shrink-0" data-name="Fav toggle">
      <ToggleStarBorder />
    </div>
  );
}

function SubMenuItemV1() {
  return (
    <div className="h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="Sub menu item v2 01">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[4px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#252626] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden">Gespreksoverzicht mijn team</p>
          </div>
          <FavToggle1 />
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
          <SubMenuItemV1 />
        </div>
      </div>
    </div>
  );
}

function List2() {
  return (
    <div className="content-stretch flex flex-col items-center py-[8px] relative rounded-bl-[16px] rounded-br-[16px] shrink-0 w-full" data-name="List">
      <SubmenuContainer />
    </div>
  );
}

function Menuuuwwww7() {
  return (
    <div className="bg-[#f7f7f7] content-stretch flex flex-col items-start justify-center relative rounded-[12px] shrink-0 w-full" data-name="menuuuwwww09050505">
      <Body4 />
      <List2 />
    </div>
  );
}

function Content6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px relative" data-name="Content">
      <div className="flex flex-col font-['Ubuntu:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">Ouderschaps- en partnerverlof</p>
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

function DynIcon24ChevronDown5() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[24px]" data-name="dyn-icon-24-chevron-down">
      <Wrapper7 />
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
          <Content6 />
          <DynIcon24ChevronDown5 />
          <NotificationDot5 />
        </div>
      </div>
    </div>
  );
}

function Menuuuwwww4() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative rounded-[12px] shrink-0 w-full" data-name="menuuuwwww05060606">
      <Body5 />
    </div>
  );
}

function Content7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px relative" data-name="Content">
      <div className="flex flex-col font-['Ubuntu:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">Verlof en vakantie</p>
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

function DynIcon24ChevronDown6() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[24px]" data-name="dyn-icon-24-chevron-down">
      <Wrapper8 />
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
          <Content7 />
          <DynIcon24ChevronDown6 />
          <NotificationDot6 />
        </div>
      </div>
    </div>
  );
}

function Menuuuwwww5() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative rounded-[12px] shrink-0 w-full" data-name="menuuuwwww07080808">
      <Body6 />
    </div>
  );
}

function Content8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px relative" data-name="Content">
      <div className="flex flex-col font-['Ubuntu:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#252626] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">{`Ziekte & zwangerschap`}</p>
      </div>
    </div>
  );
}

function Wrapper9() {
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
      <Wrapper9 />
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
          <Content8 />
          <DynIcon24ChevronDown7 />
          <NotificationDot7 />
        </div>
      </div>
    </div>
  );
}

function Menuuuwwww6() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative rounded-[12px] shrink-0 w-full" data-name="menuuuwwww08090909">
      <Body7 />
    </div>
  );
}

function List1() {
  return (
    <div className="bg-white h-[476px] relative rounded-bl-[8px] rounded-br-[8px] shrink-0 w-full" data-name="List">
      <div className="overflow-x-clip overflow-y-auto size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-start p-[8px] relative size-full">
          <Menuuuwwww />
          <Menuuuwwww1 />
          <Menuuuwwww2 />
          <Menuuuwwww3 />
          <Menuuuwwww7 />
          <Menuuuwwww4 />
          <Menuuuwwww5 />
          <Menuuuwwww6 />
        </div>
      </div>
    </div>
  );
}

function MenuContainerPersoonlijk() {
  return (
    <div className="content-stretch flex flex-col h-[540px] items-start overflow-clip relative rounded-[8px] shrink-0" data-name="Menu container - persoonlijk">
      <HeaderMenuTest />
      <List1 />
    </div>
  );
}

function Content() {
  return (
    <div className="absolute content-stretch flex gap-[48px] items-start left-[48px] top-[257px]" data-name="Content">
      <FavorietenTestExample />
      <MenuContainerPersoonlijk />
    </div>
  );
}

function ContentBlockHeader2() {
  return (
    <div className="absolute bg-[#116fae] content-stretch flex h-[64px] items-center left-0 overflow-clip px-[32px] rounded-tl-[8px] rounded-tr-[8px] top-0 w-[416px]" data-name="Content block header">
      <p className="flex-[1_0_0] font-['Ubuntu:Regular',sans-serif] leading-[normal] min-h-px min-w-px not-italic relative text-[20px] text-white whitespace-pre-wrap">Inbox</p>
    </div>
  );
}

function HorisontalMenuButtonNotificationNotification() {
  return (
    <div className="relative shrink-0 size-[9px]" data-name=".Horisontal menu button/.Notification/Notification">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
        <g id=".Horisontal menu button/.Notification/Notification">
          <path d={svgPaths.p3488a200} fill="var(--fill-0, #D17D00)" id="Notification" />
        </g>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex items-start pt-[8px] relative shrink-0">
      <HorisontalMenuButtonNotificationNotification />
    </div>
  );
}

function StdIconHorizontalArrows() {
  return (
    <div className="relative size-[16px]" data-name="Std-icon-horizontal-arrows">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Std-icon-horizontal-arrows">
          <g id="Container" />
          <path d="M10 3L5 8L10 13" id="Icon" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex items-start pt-[6px] relative shrink-0">
      <div className="flex items-center justify-center relative shrink-0 size-[16px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "153" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <StdIconHorizontalArrows />
        </div>
      </div>
    </div>
  );
}

function NewIndicator() {
  return (
    <div className="absolute content-stretch flex gap-[4px] items-start right-[16px] top-[20px]" data-name="New indicator">
      <Frame1 />
      <p className="font-['Open_Sans:SemiBold',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-right text-white">3 ongelezen</p>
      <Frame />
    </div>
  );
}

function YfSegmentedControlItem3() {
  return (
    <div className="bg-white flex-[1_0_0] h-[32px] min-h-[28px] min-w-px relative rounded-[8px]" data-name="_YF Segmented control item">
      <div aria-hidden="true" className="absolute border border-[#dadada] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center justify-center min-h-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center justify-center min-h-[inherit] px-[12px] py-[8px] relative size-full">
          <p className="font-['Open_Sans:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#252626] text-[14px]">Alle notificaties</p>
        </div>
      </div>
    </div>
  );
}

function YfSegmentedControlItem4() {
  return (
    <div className="flex-[1_0_0] h-[32px] min-h-[28px] min-w-px relative rounded-[8px]" data-name="_YF Segmented control item">
      <div className="flex flex-row items-center justify-center min-h-[inherit] size-full">
        <div className="content-stretch flex gap-[12px] items-center justify-center min-h-[inherit] px-[12px] py-[8px] relative size-full">
          <p className="font-['Open_Sans:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#252626] text-[14px]">Taken</p>
        </div>
      </div>
    </div>
  );
}

function YfSegmentedControls1() {
  return (
    <div className="bg-[#c0c0c0] flex-[1_0_0] min-h-px min-w-px relative rounded-[12px]" data-name="YF Segmented controls">
      <div className="flex flex-row items-center size-full">
        <div className="content-center flex flex-wrap gap-[8px] items-center p-[4px] relative w-full">
          <YfSegmentedControlItem3 />
          <YfSegmentedControlItem4 />
        </div>
      </div>
    </div>
  );
}

function Filters() {
  return (
    <div className="relative shrink-0 w-full" data-name="Filters">
      <div className="flex flex-row items-center size-full">
        <div className="content-center flex flex-wrap gap-y-[8px] items-center justify-between px-[16px] relative w-full">
          <YfSegmentedControls1 />
        </div>
      </div>
    </div>
  );
}

function Details() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px not-italic relative text-[#252626] whitespace-pre-wrap" data-name="Details">
      <p className="font-['Open_Sans:SemiBold',sans-serif] leading-[24px] min-w-full relative shrink-0 text-[16px] w-[min-content]">De nieuwe CAO is beschikbaar!</p>
      <p className="font-['Open_Sans:Regular',sans-serif] h-[36px] leading-[18px] relative shrink-0 text-[14px] w-full">Klik bij handige links op de CAO om deze in te zien.</p>
    </div>
  );
}

function NotificationNewDot() {
  return (
    <div className="h-[9px] relative shrink-0 w-[13px]" data-name="Notification new dot">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 9">
        <g id="Notification new dot">
          <path d={svgPaths.p3488a200} fill="var(--fill-0, #C26800)" id="Notification new dot_2" />
        </g>
      </svg>
    </div>
  );
}

function Wrapper10() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Wrapper">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Wrapper">
          <g id="Icon">
            <path d={svgPaths.p1fc5c600} fill="var(--fill-0, #494A4A)" />
            <path d={svgPaths.p2cf5b200} fill="var(--fill-0, #494A4A)" />
            <path d={svgPaths.p222a4900} fill="var(--fill-0, #494A4A)" />
            <path d={svgPaths.p1fc5c600} stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p2cf5b200} stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p222a4900} stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function DynIconKebab() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex items-center justify-center left-1/2 size-[16px] top-1/2" data-name="dyn-icon-kebab">
      <Wrapper10 />
    </div>
  );
}

function RaetIconButton() {
  return (
    <div className="relative rounded-[99px] shrink-0 size-[32px]" data-name="RaetIconButton">
      <DynIconKebab />
    </div>
  );
}

function TimestampNotificationInbox() {
  return (
    <div className="content-stretch flex gap-[4px] items-center justify-end pt-[2px] relative shrink-0" data-name="Timestamp notification inbox">
      <NotificationNewDot />
      <p className="font-['Open_Sans:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#007aca] text-[14px] text-right">{`10 min `}</p>
      <RaetIconButton />
    </div>
  );
}

function Time() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Time">
      <TimestampNotificationInbox />
    </div>
  );
}

function Component24BreadcrumbFolder() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="24_breadcrumb_folder 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="24_breadcrumb_folder 1">
          <path clipRule="evenodd" d={svgPaths.p7432c80} fill="var(--fill-0, #494A4A)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icons() {
  return (
    <div className="absolute content-stretch flex items-start left-[151px] top-[40px]" data-name="Icons">
      <Component24BreadcrumbFolder />
    </div>
  );
}

function IconCol() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-end overflow-clip relative self-stretch shrink-0" data-name="IconCol">
      <Time />
      <Icons />
    </div>
  );
}

function Notification() {
  return (
    <div className="relative shadow-[0px_1px_1px_0px_rgba(22,62,89,0.1)] shrink-0 w-full" data-name="Notification">
      <div className="content-stretch flex items-start p-[16px] relative w-full">
        <Details />
        <IconCol />
      </div>
    </div>
  );
}

function NotificationOrTaskWithoutRead() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="NotificationOrTaskWithoutRead">
      <Notification />
    </div>
  );
}

function Frame8() {
  return <div className="bg-[#dadada] flex-[1_0_0] h-px min-h-px min-w-px" />;
}

function DividerContainer() {
  return (
    <div className="h-px relative shrink-0 w-full" data-name="DividerContainer">
      <div className="content-stretch flex gap-[8px] items-start px-[16px] relative size-full">
        <Frame8 />
      </div>
    </div>
  );
}

function NotificationNewDot1() {
  return (
    <div className="h-[9px] relative shrink-0 w-[13px]" data-name="Notification new dot">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 9">
        <g id="Notification new dot">
          <path d={svgPaths.p3488a200} fill="var(--fill-0, #C26800)" id="Notification new dot_2" />
        </g>
      </svg>
    </div>
  );
}

function StdIconHorizontalArrows1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Std-icon-horizontal-arrows">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Std-icon-horizontal-arrows">
          <g id="Container" />
          <path d="M7 5L10 8L7 11" id="Icon" stroke="var(--stroke-0, #0087E0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Wrapper11() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Wrapper">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Wrapper">
          <g id="Icon">
            <path d={svgPaths.p1fc5c600} fill="var(--fill-0, #494A4A)" />
            <path d={svgPaths.p2cf5b200} fill="var(--fill-0, #494A4A)" />
            <path d={svgPaths.p222a4900} fill="var(--fill-0, #494A4A)" />
            <path d={svgPaths.p1fc5c600} stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p2cf5b200} stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p222a4900} stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function DynIconKebab1() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex items-center justify-center left-1/2 size-[16px] top-1/2" data-name="dyn-icon-kebab">
      <Wrapper11 />
    </div>
  );
}

function RaetIconButton1() {
  return (
    <div className="relative rounded-[99px] shrink-0 size-[32px]" data-name="RaetIconButton">
      <DynIconKebab1 />
    </div>
  );
}

function TimestampNotificationInbox1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center justify-end pt-[2px] relative shrink-0" data-name="Timestamp notification inbox">
      <NotificationNewDot1 />
      <p className="font-['Open_Sans:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#007aca] text-[14px] text-right">15 min</p>
      <StdIconHorizontalArrows1 />
      <RaetIconButton1 />
    </div>
  );
}

function Time1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Time">
      <TimestampNotificationInbox1 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Open_Sans:SemiBold',sans-serif] leading-[24px] min-h-px min-w-px not-italic relative text-[#252626] text-[16px] whitespace-pre-wrap">Jaargesprek Naomi</p>
      <Time1 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame11 />
    </div>
  );
}

function Details1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Details">
      <Frame17 />
      <p className="font-['Open_Sans:Regular',sans-serif] leading-[18px] min-w-full not-italic relative shrink-0 text-[#252626] text-[14px] w-[min-content] whitespace-pre-wrap">Vul het formulier in voor de review tussen jou en Naomi</p>
    </div>
  );
}

function Notification1() {
  return (
    <div className="relative shadow-[0px_1px_1px_0px_rgba(22,62,89,0.1)] shrink-0 w-full" data-name="Notification">
      <div className="flex flex-col items-end size-full">
        <div className="content-stretch flex flex-col items-end p-[16px] relative w-full">
          <Details1 />
        </div>
      </div>
    </div>
  );
}

function DividerContainer1() {
  return (
    <div className="h-px relative shrink-0 w-full" data-name="DividerContainer">
      <div className="content-stretch flex items-start px-[16px] size-full" />
    </div>
  );
}

function ContentTaskAndNotification() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content_TaskAndNotification">
      <DividerContainer />
      <Notification1 />
      <DividerContainer1 />
    </div>
  );
}

function Frame9() {
  return <div className="bg-[#dadada] flex-[1_0_0] h-px min-h-px min-w-px" />;
}

function DividerContainer2() {
  return (
    <div className="h-px relative shrink-0 w-full" data-name="DividerContainer">
      <div className="content-stretch flex gap-[8px] items-start px-[16px] relative size-full">
        <Frame9 />
      </div>
    </div>
  );
}

function NotificationNewDot2() {
  return (
    <div className="h-[9px] relative shrink-0 w-[13px]" data-name="Notification new dot">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 9">
        <g id="Notification new dot">
          <path d={svgPaths.p3488a200} fill="var(--fill-0, #C26800)" id="Notification new dot_2" />
        </g>
      </svg>
    </div>
  );
}

function StdIconHorizontalArrows2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Std-icon-horizontal-arrows">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Std-icon-horizontal-arrows">
          <g id="Container" />
          <path d="M7 5L10 8L7 11" id="Icon" stroke="var(--stroke-0, #0087E0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Wrapper12() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Wrapper">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Wrapper">
          <g id="Icon">
            <path d={svgPaths.p1fc5c600} fill="var(--fill-0, #494A4A)" />
            <path d={svgPaths.p2cf5b200} fill="var(--fill-0, #494A4A)" />
            <path d={svgPaths.p222a4900} fill="var(--fill-0, #494A4A)" />
            <path d={svgPaths.p1fc5c600} stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p2cf5b200} stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p222a4900} stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function DynIconKebab2() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex items-center justify-center left-1/2 size-[16px] top-1/2" data-name="dyn-icon-kebab">
      <Wrapper12 />
    </div>
  );
}

function RaetIconButton2() {
  return (
    <div className="relative rounded-[99px] shrink-0 size-[32px]" data-name="RaetIconButton">
      <DynIconKebab2 />
    </div>
  );
}

function TimestampNotificationInbox2() {
  return (
    <div className="content-stretch flex gap-[4px] items-center justify-end pt-[2px] relative shrink-0" data-name="Timestamp notification inbox">
      <NotificationNewDot2 />
      <p className="font-['Open_Sans:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#007aca] text-[14px] text-right">{`36 min `}</p>
      <StdIconHorizontalArrows2 />
      <RaetIconButton2 />
    </div>
  );
}

function Time2() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Time">
      <TimestampNotificationInbox2 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Open_Sans:SemiBold',sans-serif] leading-[24px] min-h-px min-w-px not-italic relative text-[#252626] text-[16px] whitespace-pre-wrap">Vervolg contract</p>
      <Time2 />
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame12 />
    </div>
  );
}

function Details2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Details">
      <Frame18 />
      <p className="font-['Open_Sans:Regular',sans-serif] leading-[18px] min-w-full not-italic relative shrink-0 text-[#252626] text-[14px] w-[min-content] whitespace-pre-wrap">Jannie haar contract eindigt per 01-03-2025</p>
    </div>
  );
}

function Notification2() {
  return (
    <div className="relative shadow-[0px_1px_1px_0px_rgba(22,62,89,0.1)] shrink-0 w-full" data-name="Notification">
      <div className="flex flex-col items-end size-full">
        <div className="content-stretch flex flex-col items-end p-[16px] relative w-full">
          <Details2 />
        </div>
      </div>
    </div>
  );
}

function DividerContainer3() {
  return (
    <div className="h-px relative shrink-0 w-full" data-name="DividerContainer">
      <div className="content-stretch flex items-start px-[16px] size-full" />
    </div>
  );
}

function ContentTaskAndNotification1() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content_TaskAndNotification">
      <DividerContainer2 />
      <Notification2 />
      <DividerContainer3 />
    </div>
  );
}

function Frame10() {
  return <div className="bg-[#dadada] flex-[1_0_0] h-px min-h-px min-w-px" />;
}

function DividerContainer4() {
  return (
    <div className="h-px relative shrink-0 w-full" data-name="DividerContainer">
      <div className="content-stretch flex gap-[8px] items-start px-[16px] relative size-full">
        <Frame10 />
      </div>
    </div>
  );
}

function StdIconHorizontalArrows3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Std-icon-horizontal-arrows">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Std-icon-horizontal-arrows">
          <g id="Container" />
          <path d="M7 5L10 8L7 11" id="Icon" stroke="var(--stroke-0, #0087E0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Wrapper13() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Wrapper">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Wrapper">
          <g id="Icon">
            <path d={svgPaths.p1fc5c600} fill="var(--fill-0, #494A4A)" />
            <path d={svgPaths.p2cf5b200} fill="var(--fill-0, #494A4A)" />
            <path d={svgPaths.p222a4900} fill="var(--fill-0, #494A4A)" />
            <path d={svgPaths.p1fc5c600} stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p2cf5b200} stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p222a4900} stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function DynIconKebab3() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex items-center justify-center left-1/2 size-[16px] top-1/2" data-name="dyn-icon-kebab">
      <Wrapper13 />
    </div>
  );
}

function RaetIconButton3() {
  return (
    <div className="relative rounded-[99px] shrink-0 size-[32px]" data-name="RaetIconButton">
      <DynIconKebab3 />
    </div>
  );
}

function TimestampNotificationInbox3() {
  return (
    <div className="content-stretch flex gap-[4px] items-center justify-end pt-[2px] relative shrink-0" data-name="Timestamp notification inbox">
      <p className="font-['Open_Sans:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#007aca] text-[14px] text-right">1 uur</p>
      <StdIconHorizontalArrows3 />
      <RaetIconButton3 />
    </div>
  );
}

function Time3() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Time">
      <TimestampNotificationInbox3 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Open_Sans:SemiBold',sans-serif] leading-[24px] min-h-px min-w-px not-italic relative text-[#252626] text-[16px] whitespace-pre-wrap">Controleer declaratie</p>
      <Time3 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame13 />
    </div>
  );
}

function Details3() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Details">
      <Frame19 />
      <p className="font-['Open_Sans:Regular',sans-serif] leading-[18px] min-w-full not-italic relative shrink-0 text-[#252626] text-[14px] w-[min-content] whitespace-pre-wrap">Harry heeft een declaratie ingediend van 100,50 km</p>
    </div>
  );
}

function Notification3() {
  return (
    <div className="relative shadow-[0px_1px_1px_0px_rgba(22,62,89,0.1)] shrink-0 w-full" data-name="Notification">
      <div className="flex flex-col items-end size-full">
        <div className="content-stretch flex flex-col items-end p-[16px] relative w-full">
          <Details3 />
        </div>
      </div>
    </div>
  );
}

function DividerContainer5() {
  return (
    <div className="h-px relative shrink-0 w-full" data-name="DividerContainer">
      <div className="content-stretch flex items-start px-[16px] size-full" />
    </div>
  );
}

function ContentTaskAndNotification2() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content_TaskAndNotification">
      <DividerContainer4 />
      <Notification3 />
      <DividerContainer5 />
    </div>
  );
}

function Frame14() {
  return <div className="bg-[#dadada] flex-[1_0_0] h-px min-h-px min-w-px" />;
}

function DividerContainer6() {
  return (
    <div className="h-px relative shrink-0 w-full" data-name="DividerContainer">
      <div className="content-stretch flex gap-[8px] items-start px-[16px] relative size-full">
        <Frame14 />
      </div>
    </div>
  );
}

function StdIconHorizontalArrows4() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Std-icon-horizontal-arrows">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Std-icon-horizontal-arrows">
          <g id="Container" />
          <path d="M7 5L10 8L7 11" id="Icon" stroke="var(--stroke-0, #0087E0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Wrapper14() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Wrapper">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Wrapper">
          <g id="Icon">
            <path d={svgPaths.p1fc5c600} fill="var(--fill-0, #494A4A)" />
            <path d={svgPaths.p2cf5b200} fill="var(--fill-0, #494A4A)" />
            <path d={svgPaths.p222a4900} fill="var(--fill-0, #494A4A)" />
            <path d={svgPaths.p1fc5c600} stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p2cf5b200} stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p222a4900} stroke="var(--stroke-0, #494A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function DynIconKebab4() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex items-center justify-center left-1/2 size-[16px] top-1/2" data-name="dyn-icon-kebab">
      <Wrapper14 />
    </div>
  );
}

function RaetIconButton4() {
  return (
    <div className="relative rounded-[99px] shrink-0 size-[32px]" data-name="RaetIconButton">
      <DynIconKebab4 />
    </div>
  );
}

function TimestampNotificationInbox4() {
  return (
    <div className="content-stretch flex gap-[4px] items-center justify-end pt-[2px] relative shrink-0" data-name="Timestamp notification inbox">
      <p className="font-['Open_Sans:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#007aca] text-[14px] text-right">1 week</p>
      <StdIconHorizontalArrows4 />
      <RaetIconButton4 />
    </div>
  );
}

function Time4() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Time">
      <TimestampNotificationInbox4 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Open_Sans:SemiBold',sans-serif] leading-[24px] min-h-px min-w-px not-italic relative text-[#252626] text-[16px] whitespace-pre-wrap">Controleer declaratie</p>
      <Time4 />
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame15 />
    </div>
  );
}

function Details4() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Details">
      <Frame20 />
      <p className="font-['Open_Sans:Regular',sans-serif] leading-[18px] min-w-full not-italic relative shrink-0 text-[#252626] text-[14px] w-[min-content] whitespace-pre-wrap">Freddy heeft een declaratie ingediend van 12 km</p>
    </div>
  );
}

function Notification4() {
  return (
    <div className="relative shadow-[0px_1px_1px_0px_rgba(22,62,89,0.1)] shrink-0 w-full" data-name="Notification">
      <div className="flex flex-col items-end size-full">
        <div className="content-stretch flex flex-col items-end p-[16px] relative w-full">
          <Details4 />
        </div>
      </div>
    </div>
  );
}

function Frame16() {
  return <div className="bg-[#dadada] flex-[1_0_0] h-px min-h-px min-w-px" />;
}

function DividerContainer7() {
  return (
    <div className="h-px relative shrink-0 w-full" data-name="DividerContainer">
      <div className="content-stretch flex items-start px-[16px] relative size-full">
        <Frame16 />
      </div>
    </div>
  );
}

function ContentTaskAndNotification3() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content_TaskAndNotification">
      <DividerContainer6 />
      <Notification4 />
      <DividerContainer7 />
    </div>
  );
}

function Collection() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Collection01">
      <NotificationOrTaskWithoutRead />
      <ContentTaskAndNotification />
      <ContentTaskAndNotification1 />
      <ContentTaskAndNotification2 />
      <ContentTaskAndNotification3 />
    </div>
  );
}

function Content9() {
  return (
    <div className="absolute content-stretch flex flex-col h-[632px] items-center left-0 overflow-x-clip overflow-y-auto top-[48px] w-[416px]" data-name="Content">
      <Collection />
    </div>
  );
}

function Main() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px min-w-px relative w-full" data-name="Main">
      <Filters />
      <Content9 />
    </div>
  );
}

function List3() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[712px] items-start left-0 py-[16px] rounded-bl-[8px] rounded-br-[8px] top-[64px] w-[416px]" data-name="List">
      <Main />
    </div>
  );
}

function InboxTestV() {
  return (
    <div className="absolute h-[776px] left-[976px] shadow-[0px_1px_1px_0px_rgba(22,62,89,0.1)] top-[31px] w-[416px]" data-name="InboxTestV2">
      <ContentBlockHeader2 />
      <NewIndicator />
      <List3 />
    </div>
  );
}

function MyYouforceOthers1() {
  return (
    <div className="bg-[#f7f7f7] flex-[1_0_0] min-h-px min-w-px overflow-clip relative w-[1440px]" data-name="My Youforce (others)">
      <DefaultPage1 />
      <Whitelabeling />
      <Content />
      <InboxTestV />
    </div>
  );
}

function DefaultPage() {
  return (
    <div className="bg-[#f7f7f7] content-stretch flex flex-[1_0_0] flex-col items-center min-h-px min-w-px overflow-clip relative w-full" data-name="Default page">
      <HorizontalMenuMijnYouforce />
      <MyYouforceOthers1 />
    </div>
  );
}

function MyYouforceOthers() {
  return (
    <div className="bg-[#f7f7f7] content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px overflow-clip relative w-full" data-name="My Youforce (others)">
      <DefaultPage />
    </div>
  );
}

export default function MijnYouforceHrForOthers() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" data-name="Mijn Youforce - HR for others 2">
      <MyYouforceOthers />
    </div>
  );
}