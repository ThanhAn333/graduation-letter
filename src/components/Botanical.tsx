import { AmbientEffects } from './AmbientEffects'

export function Botanical({ className = '', variant = 'branch' }: { className?: string; variant?: 'branch' | 'flower' }) {
  return <svg className={`botanical ${className}`} viewBox="0 0 200 300" fill="none" aria-hidden="true">
    {variant === 'branch' ? <g stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
      <path d="M94 294C100 247 77 221 102 175C123 135 112 83 151 17M99 246L48 195M105 206L157 160M108 159L68 108M121 113L168 78M132 72L113 37" />
      <path d="M48 195C23 190 20 165 25 148C46 155 62 170 48 195ZM71 220C43 228 27 216 22 203C40 192 64 200 71 220ZM157 160C159 134 177 125 191 130C190 150 178 167 157 160ZM135 181C143 162 166 158 179 164C174 182 154 193 135 181ZM68 108C44 106 39 84 43 67C63 73 78 90 68 108ZM85 135C64 143 43 131 39 115C63 109 80 116 85 135ZM168 78C167 59 182 43 196 45C199 63 188 81 168 78ZM144 97C153 77 170 72 184 81C176 101 160 108 144 97ZM113 37C95 29 94 12 101 2C119 10 125 23 113 37ZM145 31C139 13 154 3 166 2C168 17 160 28 145 31Z" />
    </g> : <g stroke="currentColor" strokeWidth="1.2">
      <path d="M98 296C90 240 113 203 103 161M103 216C77 207 67 184 69 166C93 168 106 190 103 216ZM101 246C123 240 143 218 139 197C118 202 101 223 101 246Z" />
      <path d="M103 161C61 165 42 141 66 118C25 109 35 79 68 79C51 43 81 23 101 56C119 18 150 38 136 74C177 65 188 99 151 113C186 137 156 167 126 145C119 177 99 180 103 161Z" />
      <path d="M96 97C87 72 70 66 68 79M103 103C118 88 129 83 136 74M102 113C109 135 116 143 126 145M91 113C78 116 71 117 66 118" /><circle cx="102" cy="107" r="17" /><circle cx="102" cy="107" r="8" />
    </g>}
  </svg>
}
export function Atmosphere() {
  return <div className="atmosphere" aria-hidden="true"><div className="sunlight" /><AmbientEffects /><div className="grain" /></div>
}
