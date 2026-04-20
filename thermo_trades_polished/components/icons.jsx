/* global React */

// ═══════════════════════════════════════════════════════════════════
// Icons — clean 24px industrial-style line icons (stroke 1.7)
// ═══════════════════════════════════════════════════════════════════

const I = (props) => {
  const { name, size = 18, color = "currentColor", ...rest } = props;
  const path = ICON_PATHS[name];
  if (!path) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      {path}
    </svg>
  );
};

const ICON_PATHS = {
  search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></>,
  cart: <><path d="M3 3h2l2.4 11.4a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.6L21 7H6"/><circle cx="9" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/></>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
  phone: <><path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 5 5L14 12l5 2v3a2 2 0 0 1-2.1 2A17 17 0 0 1 3 5.1 2 2 0 0 1 5 3Z"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
  pin: <><path d="M12 22s8-7.6 8-13a8 8 0 0 0-16 0c0 5.4 8 13 8 13Z"/><circle cx="12" cy="9" r="3"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  truck: <><path d="M2 7h11v10H2zM13 10h4l4 4v3h-8"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></>,
  arrow_right: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
  arrow_left: <><path d="M19 12H5M11 18l-6-6 6-6"/></>,
  chevron_down: <><path d="m6 9 6 6 6-6"/></>,
  chevron_right: <><path d="m9 6 6 6-6 6"/></>,
  plus: <><path d="M12 5v14M5 12h14"/></>,
  minus: <><path d="M5 12h14"/></>,
  x: <><path d="M6 6l12 12M18 6 6 18"/></>,
  check: <><path d="m5 12 5 5 9-10"/></>,
  heart: <><path d="M12 20s-8-5.3-8-11a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 5.7-8 11-8 11Z"/></>,
  star: <><path d="M12 3l2.7 6 6.3.6-4.8 4.3 1.5 6.3L12 16.9 6.3 20.2l1.5-6.3L3 9.6l6.3-.6L12 3Z"/></>,
  grid: <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></>,
  list: <><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="3" cy="6" r=".5" fill="currentColor"/></>,
  filter: <><path d="M4 5h16l-6 8v6l-4-2v-4L4 5Z"/></>,
  download: <><path d="M12 3v12m-5-5 5 5 5-5M4 20h16"/></>,
  upload: <><path d="M12 21V9m-5 5 5-5 5 5M4 5h16"/></>,
  bolt: <><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"/></>,
  shield: <><path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5l-8-3Z"/></>,
  box: <><path d="M21 8 12 3 3 8v8l9 5 9-5V8Z"/><path d="M3 8 12 13l9-5M12 13v8"/></>,
  globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></>,
  wind: <><path d="M4 10h11a3 3 0 1 0-3-3M2 15h17a3 3 0 1 1-3 3M2 20h9"/></>,
  droplet: <><path d="M12 3s-6 7-6 12a6 6 0 0 0 12 0c0-5-6-12-6-12Z"/></>,
  thermometer: <><path d="M14 4a2 2 0 0 0-4 0v10a4 4 0 1 0 4 0V4Z"/><path d="M12 14V7"/></>,
  tool: <><path d="M14 7a5 5 0 0 0 6 6l-1 1 5 5-3 3-5-5-1 1a5 5 0 0 1-6-6L14 7Z" transform="translate(-2 -1)"/></>,
  settings: <><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.2-1.6l2-1.5-2-3.4-2.3.8a7 7 0 0 0-2.7-1.6L13 2h-4l-.6 2.6a7 7 0 0 0-2.8 1.6l-2.3-.8-2 3.4 2 1.5A7 7 0 0 0 5 12a7 7 0 0 0 .2 1.6l-2 1.5 2 3.4 2.3-.8a7 7 0 0 0 2.7 1.6L11 22h4l.6-2.6a7 7 0 0 0 2.8-1.6l2.3.8 2-3.4-2-1.5a7 7 0 0 0 .3-1.7Z"/></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
  warehouse: <><path d="M3 9 12 4l9 5v11H3V9Z"/><path d="M7 13h10M7 17h10M7 20V13"/></>,
  dollar: <><path d="M12 3v18M17 6a4 4 0 0 0-4-2c-3 0-4 2-4 3 0 4 8 3 8 7 0 1-1 3-4 3a4 4 0 0 1-4-2"/></>,
  award: <><circle cx="12" cy="9" r="6"/><path d="m9 15-2 6 5-2 5 2-2-6"/></>,
  flame: <><path d="M12 2s-4 5-4 9a4 4 0 1 0 8 0c0-1-.5-2-1.5-3 .5 2 0 3-1 3 0-2 1-5-1.5-9Z"/></>,
  play: <><path d="m7 4 13 8-13 8V4Z"/></>,
  zap: <><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"/></>,
  layers: <><path d="M12 2 2 7l10 5 10-5-10-5ZM2 17l10 5 10-5M2 12l10 5 10-5"/></>,
  refresh: <><path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/></>,
  // brand / misc
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></>,
  note: <><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></>,
  building: <><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 8h2a2 2 0 0 1 2 2v11M8 7h4M8 11h4M8 15h4"/></>,
  ruler: <><path d="M3 17 17 3l4 4L7 21Z"/><path d="M7 13l2 2M11 9l2 2M15 5l2 2M5 15l2 2"/></>,
  // logo mark
  mark: <><path d="M5 19 14 5l3 5-2 3 4 1-9 8" stroke="currentColor" strokeWidth="1.8" fill="var(--heat-soft)"/></>
};

// ═══════════════════════════════════════════════════════════════════
// Product illustrations — custom SVGs for each HVAC product category
// These render inside the dark gradient panel of product cards.
// ═══════════════════════════════════════════════════════════════════

const ProductIllus = ({ kind, size = "100%" }) => {
  const common = { width: size, height: size, viewBox: "0 0 200 150", xmlns: "http://www.w3.org/2000/svg" };
  const fills = {
    body: "#d4d4d0",
    bodyDark: "#b8b8b2",
    accent: "#e4572e",
    cool: "#4c8df6",
    highlight: "#a0a099",
    line: "#8a8a82",
    vent: "#9a9a94",
  };

  switch (kind) {
    case "split_indoor":
      return (
        <svg {...common} className="prod-illus">
          {/* Wall shadow */}
          <ellipse cx="100" cy="138" rx="80" ry="4" fill="#000" opacity=".35"/>
          {/* Body */}
          <rect x="24" y="52" width="152" height="46" rx="8" fill={fills.body} stroke={fills.line} strokeWidth="0.7"/>
          {/* Top vent grille */}
          <rect x="28" y="56" width="144" height="8" rx="3" fill={fills.bodyDark}/>
          {[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>(
            <line key={i} x1={34+i*12} y1="58" x2={34+i*12} y2="62" stroke={fills.line} strokeWidth=".6"/>
          ))}
          {/* Louvre blade */}
          <rect x="28" y="80" width="144" height="14" rx="2" fill={fills.bodyDark}/>
          <rect x="30" y="82" width="140" height="2" fill={fills.cool} opacity=".6"/>
          {/* Accent dot */}
          <circle cx="160" cy="70" r="2" fill={fills.accent}/>
          <text x="32" y="74" fontFamily="monospace" fontSize="6" fill="#667798" letterSpacing="1">HVAC</text>
          {/* Air streams */}
          <path d="M60 108 Q 65 118 60 128" fill="none" stroke={fills.cool} strokeWidth="1.2" strokeLinecap="round" opacity=".6"/>
          <path d="M100 108 Q 105 120 100 132" fill="none" stroke={fills.cool} strokeWidth="1.2" strokeLinecap="round" opacity=".8"/>
          <path d="M140 108 Q 145 118 140 128" fill="none" stroke={fills.cool} strokeWidth="1.2" strokeLinecap="round" opacity=".6"/>
        </svg>
      );

    case "split_outdoor":
      return (
        <svg {...common} className="prod-illus">
          <rect x="30" y="40" width="140" height="80" rx="6" fill={fills.body} stroke={fills.line} strokeWidth="0.7"/>
          {/* Fan grille */}
          <circle cx="100" cy="80" r="30" fill={fills.bodyDark} stroke={fills.line} strokeWidth=".6"/>
          <circle cx="100" cy="80" r="22" fill="none" stroke={fills.line} strokeWidth=".5"/>
          <circle cx="100" cy="80" r="14" fill="none" stroke={fills.line} strokeWidth=".5"/>
          <circle cx="100" cy="80" r="6" fill={fills.highlight}/>
          {/* Fan blades */}
          <g transform="translate(100 80)">
            {[0,60,120,180,240,300].map(d=>(
              <path key={d} d="M0 0 Q 6 -10 0 -22" stroke={fills.line} strokeWidth="1.2" fill="none" transform={`rotate(${d})`}/>
            ))}
          </g>
          {/* Side vents */}
          <rect x="38" y="50" width="12" height="60" fill={fills.bodyDark}/>
          {[0,1,2,3,4,5,6,7].map(i=>(
            <line key={i} x1="40" y1={54+i*7} x2="48" y2={54+i*7} stroke={fills.line} strokeWidth=".5"/>
          ))}
          <circle cx="158" cy="50" r="2" fill={fills.accent}/>
        </svg>
      );

    case "flexi_duct":
      return (
        <svg {...common} className="prod-illus">
          <g transform="translate(0 10)">
            <path d="M10 70 Q 30 40 60 70 T 110 70 T 160 70 T 210 70" fill="none" stroke={fills.body} strokeWidth="42"/>
            {/* Silver ribbing */}
            {[0,1,2,3,4,5,6,7,8,9,10,11,12].map(i=>{
              const x = 10 + i*15;
              return <path key={i} d={`M${x} 50 Q ${x+3} 70 ${x} 90`} fill="none" stroke={fills.line} strokeWidth="1.1" opacity=".55"/>;
            })}
            <path d="M10 70 Q 30 40 60 70 T 110 70 T 160 70 T 210 70" fill="none" stroke={fills.highlight} strokeWidth="1" opacity=".6"/>
          </g>
        </svg>
      );

    case "copper_coil":
      return (
        <svg {...common} className="prod-illus">
          <g transform="translate(100 75)">
            {/* Coil rings */}
            {[38, 32, 26, 20].map((r,i)=>(
              <g key={i}>
                <ellipse cx="0" cy="0" rx={r} ry={r*.4} fill="none" stroke="#b8612a" strokeWidth="4.5" opacity={.5 + i*.12}/>
                <ellipse cx="0" cy="0" rx={r} ry={r*.4} fill="none" stroke="#e07a36" strokeWidth="1.4" opacity={.6}/>
              </g>
            ))}
            {/* End pipe */}
            <rect x="30" y="-4" width="24" height="8" rx="2" fill="#b8612a"/>
            <rect x="30" y="-4" width="24" height="2" fill="#e89356" opacity=".7"/>
            {/* Insulation */}
            <g transform="translate(-60 -30)">
              <rect x="0" y="0" width="25" height="60" rx="3" fill={fills.body}/>
              <rect x="2" y="2" width="21" height="4" fill={fills.line} opacity=".4"/>
              <text x="12" y="34" fontFamily="monospace" fontSize="5" fill="#889" textAnchor="middle">R1.5</text>
            </g>
          </g>
        </svg>
      );

    case "strut":
      return (
        <svg {...common} className="prod-illus">
          {/* C-channel perspective */}
          <g transform="translate(20 40)">
            <rect x="0" y="0" width="160" height="18" fill={fills.body}/>
            <rect x="0" y="0" width="160" height="3" fill={fills.line} opacity=".5"/>
            <rect x="0" y="18" width="160" height="8" fill={fills.bodyDark}/>
            {/* Slot holes */}
            {[0,1,2,3,4,5,6].map(i=>(
              <g key={i}>
                <rect x={14+i*22} y="4" width="12" height="10" rx="5" fill={fills.vent}/>
                <rect x={15+i*22} y="5" width="10" height="1" fill={fills.line} opacity=".4"/>
              </g>
            ))}
          </g>
          {/* Bracket */}
          <g transform="translate(140 78)">
            <rect x="0" y="0" width="30" height="20" rx="2" fill={fills.bodyDark} stroke={fills.line} strokeWidth=".5"/>
            <circle cx="8" cy="10" r="3" fill={fills.vent}/>
            <circle cx="22" cy="10" r="3" fill={fills.vent}/>
          </g>
        </svg>
      );

    case "drain_pvc":
      return (
        <svg {...common} className="prod-illus">
          <g transform="translate(10 40)">
            {/* Pipe body */}
            <rect x="0" y="10" width="140" height="50" fill="#d8dce4"/>
            <rect x="0" y="10" width="140" height="14" fill="#eef1f6"/>
            <rect x="0" y="46" width="140" height="14" fill="#aab2c0"/>
            {/* End ring */}
            <ellipse cx="140" cy="35" rx="6" ry="26" fill="#b5bccb"/>
            <ellipse cx="140" cy="35" rx="3" ry="20" fill={fills.vent}/>
            <ellipse cx="0" cy="35" rx="6" ry="26" fill="#c8cdda"/>
            {/* Elbow */}
            <g transform="translate(146 -8)">
              <path d="M0 43 Q 0 0 35 0 L 35 15 Q 15 15 15 43 Z" fill="#d8dce4"/>
              <path d="M0 43 Q 0 0 35 0 L 35 15 Q 15 15 15 43" fill="none" stroke="#889" strokeWidth=".7" opacity=".4"/>
            </g>
          </g>
        </svg>
      );

    case "grille":
      return (
        <svg {...common} className="prod-illus">
          <rect x="30" y="25" width="140" height="100" rx="4" fill={fills.body} stroke={fills.line} strokeWidth=".7"/>
          <rect x="38" y="33" width="124" height="84" rx="2" fill={fills.bodyDark}/>
          {/* Slats */}
          {[0,1,2,3,4,5,6,7,8,9].map(i=>(
            <rect key={i} x="42" y={38+i*8} width="116" height="3" rx="1" fill={fills.highlight} opacity={.5 + (i%2)*.3}/>
          ))}
          {/* Corners */}
          {[[35,30],[160,30],[35,115],[160,115]].map(([x,y],i)=>(
            <circle key={i} cx={x+2} cy={y+2} r="1.8" fill={fills.line}/>
          ))}
        </svg>
      );

    case "tape":
      return (
        <svg {...common} className="prod-illus">
          <g transform="translate(100 75)">
            <ellipse cx="0" cy="0" rx="50" ry="50" fill={fills.body}/>
            <ellipse cx="0" cy="0" rx="50" ry="50" fill="url(#tapeGrad)" opacity=".4"/>
            <ellipse cx="0" cy="0" rx="35" ry="35" fill={fills.bodyDark}/>
            <ellipse cx="0" cy="0" rx="14" ry="14" fill={fills.vent}/>
            <ellipse cx="0" cy="0" rx="50" ry="50" fill="none" stroke={fills.line} strokeWidth=".7"/>
            <defs>
              <linearGradient id="tapeGrad" x1="0" x2="1">
                <stop offset="0%" stopColor={fills.accent} stopOpacity=".3"/>
                <stop offset="100%" stopColor={fills.cool} stopOpacity="0"/>
              </linearGradient>
            </defs>
            {/* Label */}
            <text x="0" y="-2" fontFamily="monospace" fontSize="6" fill="#abc" textAnchor="middle" letterSpacing="1">48mm</text>
            <text x="0" y="7" fontFamily="monospace" fontSize="5" fill="#678" textAnchor="middle">25m</text>
          </g>
        </svg>
      );

    case "refrigerant":
      return (
        <svg {...common} className="prod-illus">
          <g transform="translate(100 75)">
            {/* Cylinder */}
            <rect x="-26" y="-52" width="52" height="90" rx="4" fill={fills.body}/>
            <rect x="-26" y="-52" width="52" height="8" rx="4" fill={fills.bodyDark}/>
            <ellipse cx="0" cy="38" rx="26" ry="4" fill={fills.bodyDark}/>
            {/* Valve */}
            <rect x="-6" y="-62" width="12" height="12" fill={fills.line}/>
            <circle cx="0" cy="-64" r="6" fill={fills.accent}/>
            {/* Label */}
            <rect x="-20" y="-30" width="40" height="38" fill="#fff" opacity=".9"/>
            <text x="0" y="-14" fontFamily="monospace" fontWeight="700" fontSize="9" fill={fills.accent} textAnchor="middle">R32</text>
            <rect x="-18" y="-8" width="36" height="1.2" fill="#333" opacity=".3"/>
            <text x="0" y="0" fontFamily="monospace" fontSize="4" fill="#555" textAnchor="middle">REFRIGERANT</text>
            <text x="0" y="5" fontFamily="monospace" fontSize="4" fill="#555" textAnchor="middle">9kg NET</text>
          </g>
        </svg>
      );

    case "clamp":
      return (
        <svg {...common} className="prod-illus">
          <g transform="translate(100 75)">
            {/* Beam */}
            <rect x="-60" y="-30" width="120" height="14" fill={fills.body}/>
            <rect x="-60" y="-16" width="120" height="3" fill={fills.bodyDark}/>
            {/* Clamp */}
            <path d="M-10 -16 L -10 20 L -14 20 L -14 -20 L 14 -20 L 14 20 L 10 20 L 10 -16 Z" fill={fills.highlight}/>
            {/* Bolt */}
            <circle cx="0" cy="25" r="6" fill={fills.line}/>
            <rect x="-2" y="20" width="4" height="18" fill={fills.line}/>
            <circle cx="0" cy="25" r="3" fill={fills.bodyDark}/>
            {/* threaded rod */}
            <line x1="0" y1="30" x2="0" y2="50" stroke={fills.line} strokeWidth="1.5" strokeDasharray="2 1.5"/>
          </g>
        </svg>
      );

    case "foil_insulation":
      return (
        <svg {...common} className="prod-illus">
          <g transform="translate(100 75)">
            <ellipse cx="0" cy="0" rx="55" ry="55" fill={fills.body}/>
            {/* Concentric foil layers */}
            {[50,40,30,20].map((r,i)=>(
              <ellipse key={i} cx="0" cy="0" rx={r} ry={r} fill="none" stroke={i%2===0?"#94a3c0":"#6e7d9c"} strokeWidth="3"/>
            ))}
            <ellipse cx="0" cy="0" rx="10" ry="10" fill={fills.vent}/>
            <ellipse cx="0" cy="0" rx="55" ry="55" fill="none" stroke={fills.line} strokeWidth=".7"/>
          </g>
          <text x="20" y="28" fontFamily="monospace" fontSize="7" fill="#abc" letterSpacing="1.5">FOIL</text>
        </svg>
      );

    case "thermostat":
      return (
        <svg {...common} className="prod-illus">
          <rect x="50" y="30" width="100" height="90" rx="6" fill={fills.body} stroke={fills.line} strokeWidth=".7"/>
          <rect x="58" y="38" width="84" height="54" rx="3" fill="#0a1428"/>
          {/* Digital readout */}
          <text x="100" y="76" fontFamily="monospace" fontWeight="700" fontSize="28" fill={fills.cool} textAnchor="middle">22°</text>
          <text x="100" y="88" fontFamily="monospace" fontSize="7" fill={fills.cool} textAnchor="middle" opacity=".6">COOL · AUTO</text>
          {/* Controls */}
          <circle cx="75" cy="108" r="5" fill={fills.highlight}/>
          <circle cx="100" cy="108" r="5" fill={fills.accent}/>
          <circle cx="125" cy="108" r="5" fill={fills.highlight}/>
        </svg>
      );

    default:
      return (
        <svg {...common} className="prod-illus">
          <rect x="40" y="40" width="120" height="70" rx="4" fill={fills.body}/>
          <text x="100" y="80" fontFamily="monospace" fontSize="10" fill="#556488" textAnchor="middle">PRODUCT</text>
        </svg>
      );
  }
};

Object.assign(window, { I, ICON_PATHS, ProductIllus });
