import { useId } from 'react';
import { PaperBits } from './Motion.jsx';
import Icon from './Icon.jsx';

// A field illustrator riding the pencil. Keep the wings and nib separate
// so the drawing still reads at the size of the phone margin.
export function SketchBug() {
  return (
    <svg
      className="sketch-bug"
      viewBox="0 0 248 204"
      aria-hidden="true"
      fill="none"
      stroke="var(--ink)"
      strokeWidth="4"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g transform="rotate(-9 124 105)">
        <g className="wings" fill="var(--aqua)">
          <path d="M161 90C178 14 235 30 217 60Q203 82 161 90Z" />
          <path d="M164 88C221 52 252 94 212 100Q196 104 164 88Z" />
          <path d="M176 80Q204 54 206 55M185 86Q199 83 217 89" strokeWidth="2" />
        </g>
        <path d="M175 41l4-13m6 13 12-16m-4 22 14-7" strokeWidth="3" />
        <path d="M65 61Q57 32 37 38M102 53Q99 15 125 17" />
        <g fill="var(--ink)">
          <path d="M42 39C46 31 34 27 30 35C25 45 39 46 42 39ZM133 18C135 7 118 6 120 18C120 25 132 26 133 18Z" />
          <path d="M127 79Q159 52 186 81C211 107 194 136 168 143Q134 151 114 124Z" />
        </g>
        <path d="M136 79C168 48 213 83 197 125Q175 106 137 107Z" fill="var(--yellow)" />
        <path d="M146 75Q172 68 189 93" stroke="var(--white)" strokeWidth="5" />
        <path
          d="M161 82Q150 76 149 91Q152 101 162 96Q171 88 161 82ZM191 95Q178 90 179 101Q181 112 191 109Q198 104 191 95Z"
          fill="var(--ink)"
          strokeWidth="1"
        />
        <path d="M181 131Q202 151 212 133M153 140Q155 172 137 170M127 136Q102 151 96 140" strokeWidth="7" />
        <g fill="var(--red-pencil)">
          <path d="M203 140Q205 119 217 122Q227 124 222 145L212 157Z" />
          <path d="M149 162L149 179Q107 184 112 167Q115 158 126 163Q135 168 137 160Z" />
        </g>
        <path d="M113 174Q127 177 149 173M214 151Q223 139 222 127M128 163l-2 6m8-6-2 5" strokeWidth="2" />
        <path d="M44 94C40 38 103 22 137 56Q165 83 138 122C117 150 51 147 44 94Z" fill="var(--ink)" />
        <path
          d="M56 90Q52 46 81 54Q92 57 93 75Q102 40 123 60Q142 84 121 107L87 126Q60 122 56 90Z"
          fill="var(--white)"
          stroke="none"
        />
        <path
          d="M54 107C40 88 70 87 87 94Q111 99 126 87Q150 78 140 104C129 137 76 133 54 107Z"
          fill="var(--white)"
          stroke="none"
        />
        <g fill="var(--ink)" stroke="none">
          <ellipse cx="72" cy="81" rx="6" ry="12" />
          <ellipse cx="106" cy="82" rx="6.5" ry="12" />
          <ellipse cx="87" cy="96" rx="8" ry="5" />
        </g>
        <path d="M74 105Q90 114 112 102Q92 137 74 105Z" fill="var(--red-pencil)" strokeWidth="3" />
        <path d="M119 97l-3 5m9-6-3 5M62 99l-2 4m7-3-1 3" stroke="var(--red)" strokeWidth="2.4" />
        <path d="M72 77v1m34-1v1" stroke="var(--white)" strokeWidth="3" />
        <path d="M61 116Q28 106 49 144M154 108Q175 108 163 134" strokeWidth="7" />
        <g transform="rotate(-14 122 145)">
          <path d="M7 145L43 131H213Q223 142 213 157H43Z" fill="var(--yellow)" />
          <path d="M42 131L49 137L43 145L49 152L42 157L7 145Z" fill="var(--paper)" />
          <path d="M9 145L20 140L21 150Z" fill="var(--ink)" />
          <path d="M46 139H184M49 151H181" strokeWidth="2" />
          <path d="M181 131H195V157H181Z" fill="var(--aqua)" />
          <path d="M188 132v23" strokeWidth="1.6" />
          <path d="M196 131H213Q226 131 222 150Q221 158 212 157H196Z" fill="var(--red-pencil)" />
        </g>
        <g fill="var(--white)" strokeWidth="3.7">
          <path d="M44 158Q31 153 39 139Q45 131 58 134Q73 134 72 147Q67 161 60 155Q55 165 49 158Q45 161 44 158Z" />
          <path d="M149 135Q139 133 144 123Q145 114 155 117Q163 111 173 118Q185 123 179 135Q175 141 170 139Q165 145 160 141Q150 145 149 135Z" />
        </g>
        <path d="M49 158l-1-9m13 6 1-8m97-6-2-9m13 7-2-8" strokeWidth="2.6" />
      </g>
      <path d="M12 175Q7 175 4 180M21 190L12 195M27 195L25 201" strokeWidth="3" />
    </svg>
  );
}

export function LoopNote({ index, variable = 'i' }) {
  return (
    <div className="loop-note" aria-hidden="true">
      <SketchBug />
      <div className="scrap" key={index}>
        <code>for</code>
        <code>
          {variable} = {index}
        </code>
        <code>{variable} += 1</code>
        <svg
          viewBox="0 0 48 75"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3.5"
        >
          <path pathLength="1" d="M4 67C58 74 49 1 11 9M23 3 8 9l10 12" />
        </svg>
      </div>
    </div>
  );
}

// The existing position in the course identifies the print, even on replay.
export function Sticker({ number }) {
  const print = number % 5;
  const sheet = Math.floor(number / 5);
  const shell = ['var(--yellow)', 'var(--aqua)', 'var(--pink)'][(sheet + print) % 3];
  return (
    <svg
      className="sticker"
      viewBox="0 0 120 116"
      fill="var(--white)"
      stroke="var(--ink)"
      strokeWidth="3.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        d="M12 62Q-4 34 19 28Q16 6 39 8L53 18Q74 -1 87 11L91 23Q123 15 112 57Q124 83 103 90L89 91Q72 117 35 102C6 99 4 86 12 62Z"
        stroke="var(--white)"
        strokeWidth="7"
      />
      <path
        d="M42 36Q27 6 28 21M69 32Q74 5 83 16M32 68L13 79M83 65L103 80M39 81L25 97M77 81L90 95"
        fill="none"
        strokeWidth="4.5"
      />
      <path
        d="M44 42C14 12 -2 50 25 57Q6 72 34 77ZM72 42Q103 12 107 40Q109 51 88 60Q108 64 102 74Q94 85 75 74Z"
        fill={print === 3 ? shell : 'var(--white)'}
      />
      <path d="M29 58Q21 94 60 99Q96 97 88 57Z" fill={shell} />
      {print === 0 && (
        <path
          d="M59 61V98M43 78a4 4 0 1 1-.5 0m28-2a4 4 0 1 1-.5 0M49 89a2 2 0 1 1-.5 0m21 0a2 2 0 1 1-.5 0"
          fill="var(--ink)"
        />
      )}
      {print === 1 && <path d="M31 73Q59 85 87 71M38 86Q58 94 80 85" strokeWidth="6" fill="none" />}
      {print === 2 && <path d="M41 77L54 87L75 67" fill="none" strokeWidth="6" />}
      {print === 3 && <path d="M33 68L47 84L60 72L72 84L86 68" fill="none" strokeWidth="5" />}
      {print === 4 && (
        <path d="M47 74Q47 65 58 74Q71 62 72 75Q72 81 59 90Q46 82 47 74Z" fill="var(--white)" />
      )}
      <path d="M25 51C19 13 92 7 93 50C97 78 25 80 25 51Z" fill="var(--ink)" />
      <g fill="var(--white)" stroke="none">
        <ellipse cx="45" cy="43" rx="12" ry="16" />
        <ellipse cx="71" cy="42" rx="12" ry="16" />
      </g>
      <ellipse cx="48" cy="45" rx="3" ry="6" fill="var(--ink)" />
      {print % 2 === 0 ? (
        <path d="M65 45Q71 36 77 44" fill="none" />
      ) : (
        <ellipse cx="69" cy="45" rx="3" ry="6" fill="var(--ink)" />
      )}
      <path d="M49 60Q59 69 69 59" fill="none" stroke="var(--white)" strokeWidth="2.5" />
      <path d="M32 54l7 2m38 0 7-2" stroke="var(--red-pencil)" strokeWidth="4.5" />
      {sheet % 2 === 1 && (
        <path
          d="M24 45H18M31 42C32 19 59 20 58 42S31 65 31 42ZM59 42C60 18 86 20 85 42S58 65 59 42ZM85 43H97"
          fill="none"
        />
      )}
      {sheet >= 4 && <path d="M43 24L38 10L54 16L64 6L71 19L86 14L79 28Q62 21 43 24Z" fill="var(--yellow)" />}
    </svg>
  );
}

export function LessonMark({ state, number }) {
  if (state === 'done')
    return (
      <span className="earned">
        <Sticker number={number} />
        <Icon name="check" />
      </span>
    );
  if (state === 'locked')
    return (
      <svg
        className="padlock"
        viewBox="0 0 88 88"
        fill="none"
        stroke="var(--pencil)"
        strokeWidth="2.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M24 70Q48 79 66 69M31 77L55 77M25 68L18 69M67 68L71 69" opacity=".45" strokeWidth="2" />
        <g transform="rotate(-7 44 44)">
          <path d="M28 42C22 -3 71 -1 61 44L55 45C64 9 29 9 35 42Z" fill="var(--sheet)" />
          <path d="M21 37Q39 35 66 37L65 65L22 65ZM23 39L21 63L63 67" fill="var(--shade)" />
          <path
            d="M25 43L31 38M24 50L36 38M25 55L31 49M25 62L34 53M55 62L62 55M60 62L62 60"
            strokeWidth="1.25"
          />
          <path d="M43 51C33 44 53 39 46 51L47 56H41Z" fill="var(--pencil)" strokeWidth="2" />
        </g>
      </svg>
    );
  return (
    <svg
      className="run"
      viewBox="0 0 108 108"
      fill="none"
      stroke="var(--ink)"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 83C-8 49 19 11 52 15C113 13 106 99 51 96Q31 95 20 83" fill="var(--ink)" />
      <path d="M11 54C9 1 90 -5 94 47C100 101 16 109 11 54Z" fill="var(--yellow)" />
      <path d="M17 54C17 12 76 6 87 40Q94 70 68 80" strokeWidth="1.5" />
      <path d="M42 32Q50 34 73 51Q61 60 41 71Z" fill="var(--ink)" />
      <path d="M22 62L29 56M25 67L32 61M27 72L31 68" strokeWidth="1.6" />
      <path className="ticks" d="M9 26L2 21M16 17L9 6M25 12L23 5M94 80L102 85M87 89L95 101M77 96L80 102" />
    </svg>
  );
}

// Measure the reveal in SVG coordinates. The visible line keeps its original
// screen-space stroke width and dash spacing even on very short answers.
function DrawStroke({ d, ...props }) {
  const mask = useId();
  return (
    <>
      <mask id={mask} maskUnits="userSpaceOnUse" x="-20" y="-20" width="200" height="140">
        <path className="nib" d={d} pathLength="1" stroke="white" strokeWidth="14" strokeLinecap="round" />
      </mask>
      <path {...props} vectorEffect="non-scaling-stroke" d={d} mask={`url(#${mask})`} />
    </>
  );
}

export function Lane({ done }) {
  const guide = 'M0 19C-7 45 24 55 48 48C95 31 60 21 52 39C39 64 105 42 100 75';
  return (
    <svg
      className="lane"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {done ? (
        <>
          <path className="guide" vectorEffect="non-scaling-stroke" d={guide} />
          <DrawStroke className="pen" d="M1 18C-8 46 22 55 47 47C92 33 61 20 51 39C40 68 106 38 100 81" />
        </>
      ) : (
        <DrawStroke className="guide" d={guide} />
      )}
      <path className="direction" vectorEffect="non-scaling-stroke" d="M83 59L99 66L102 57" />
    </svg>
  );
}

export function PencilRing() {
  return (
    <svg
      className="pen-circle"
      aria-hidden="true"
      viewBox="0 0 160 60"
      preserveAspectRatio="none"
      fill="none"
    >
      <DrawStroke
        strokeLinecap="round"
        strokeWidth="2.5"
        stroke="currentColor"
        d="M128 6C76 -3 2 5 3 32C5 63 148 63 156 29C164 -3 33 3 21 18"
      />
    </svg>
  );
}

// The same bug peeks over the rule when there is no wide page margin.
export function PeekingBug() {
  return (
    <svg
      className="peeking-bug"
      aria-hidden="true"
      viewBox="0 0 84 66"
      fill="none"
      stroke="var(--ink)"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="3.4"
    >
      <path d="M4 3Q43 1 80 4" />
      <path d="M14 4C15 54 70 61 72 5Z" fill="var(--ink)" />
      <path d="M33 38Q23 58 11 48M52 39Q62 59 73 47" />
      <circle cx="10" cy="47" r="3.5" fill="var(--ink)" />
      <circle cx="73" cy="46" r="3.5" fill="var(--ink)" />
      <g fill="var(--white)" stroke="none">
        <ellipse cx="32" cy="19" rx="10" ry="14" />
        <ellipse cx="54" cy="19" rx="10" ry="14" />
      </g>
      <path d="M29 17V20M51 17V20" strokeWidth="6" />
      <path d="M36 7Q43 1 49 7" stroke="var(--white)" strokeWidth="2" />
      <path
        d="M5 4Q7 -6 16 1Q23 -4 26 6L22 12Q20 15 16 11Q10 14 9 8Q4 9 5 4ZM59 4Q64 -3 70 1Q79 -2 79 6Q79 11 75 11Q70 16 66 10Q59 14 59 4Z"
        fill="var(--white)"
      />
      <path d="M75 27L80 31M76 19L82 21" stroke="var(--red)" />
    </svg>
  );
}

export function Registers({ questions, index, checked }) {
  return (
    <div className="registers">
      <progress
        className="sr-only"
        max={questions.length}
        value={index + (checked ? 1 : 0)}
        aria-label={`Question ${index + 1} of ${questions.length}`}
      />
      {questions.map((q, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={i < index ? 'filled' : i === index ? (checked ? 'checked' : 'present') : ''}
        >
          <b>{i + 1}</b>
        </span>
      ))}
    </div>
  );
}

export function Print({ index, number, unitComplete, practice }) {
  return (
    <div className={'print' + (unitComplete ? ' unit-print' : '')} aria-hidden="true">
      <svg
        viewBox="0 0 288 182"
        className="autograph"
        strokeLinecap="round"
        fill="none"
        strokeWidth="3.6"
        stroke="currentColor"
      >
        <path
          pathLength="1"
          d={
            unitComplete
              ? 'M38 125C20 157 74 166 151 160C320 148 302 -2 132 18C4 33 5 132 40 124C69 115 18 71 38 125'
              : 'M12 102C18 63 73 135 42 129C15 124 59 66 136 77C210 89 275 166 267 118Q253 95 247 119Q242 141 278 138'
          }
        />
      </svg>
      {!practice && (
        <div className="print-index">
          i = {index}
          <svg
            viewBox="0 0 41 32"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          >
            <path d="M5 3Q4 20 35 23M28 15L36 23L26 28" />
          </svg>
        </div>
      )}
      <PaperBits />
      <div className="specimen">{practice ? <SketchBug /> : <Sticker number={number} />}</div>
      <span className="stamp">
        {unitComplete
          ? 'Loop closed'
          : practice
            ? 'Reviewed'
            : 'Sticker ' + String(number + 1).padStart(2, '0')}
      </span>
    </div>
  );
}
