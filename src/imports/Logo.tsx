import svgPaths from "./svg-b5r7poaorf";

function Icon() {
  return (
    <div className="h-[32px] relative shrink-0 w-[45.87px]" data-name="Icon">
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
      <p className="font-['Ubuntu:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#252626] text-[20px]">{`Youforce `}</p>
    </div>
  );
}

export default function Logo() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative size-full" data-name="Logo">
      <Icon />
      <Text />
    </div>
  );
}