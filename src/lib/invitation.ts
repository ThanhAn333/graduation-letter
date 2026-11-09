import type { InvitationConfig } from '../config/invitation.ts'

export function parseEventDate(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(Z|[+-]\d{2}:\d{2})$/.test(value)) return null
  const date = new Date(value)
  const [year, month, day] = value.slice(0, 10).split('-').map(Number)
  if (month < 1 || month > 12 || day < 1 || day > new Date(Date.UTC(year, month, 0)).getUTCDate()) return null
  if (Number(value.slice(11, 13)) > 23 || Number(value.slice(14, 16)) > 59 || (value[16] === ':' && Number(value.slice(17, 19)) > 59)) return null
  return Number.isNaN(date.getTime()) ? null : date
}
export function validTimeZone(zone: string): boolean {
  try { new Intl.DateTimeFormat('vi-VN', { timeZone: zone }).format(); return true } catch { return false }
}
export function eventFormatting(value: string, timeZone: string) {
  const date = parseEventDate(value)
  if (!date || !validTimeZone(timeZone)) return null
  return {
    date: new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone }).format(date),
    weekday: new Intl.DateTimeFormat('vi-VN', { weekday: 'long', timeZone }).format(date),
    time: new Intl.DateTimeFormat('vi-VN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone }).format(date),
  }
}
export function countdown(value: string, now = Date.now()) {
  const date = parseEventDate(value)
  if (!date) return { state: 'missing' as const, values: [0, 0, 0, 0] }
  const seconds = Math.max(0, Math.floor((date.getTime() - now) / 1000))
  return { state: date.getTime() <= now ? 'passed' as const : 'upcoming' as const,
    values: [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60] }
}
export function guestName(search: string) {
  return Array.from(new URLSearchParams(search).get('to') || '').filter(character => character.charCodeAt(0) >= 32 && character.charCodeAt(0) !== 127).join('').trim().slice(0, 80)
}
export function safeUrl(value: string) {
  try { const url = new URL(value); return ['https:', 'http:'].includes(url.protocol) ? url.href : '' } catch { return '' }
}
function icsEscape(value: string) {
  return value.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/;/g, '\\;').replace(/,/g, '\\,')
}
function foldLine(line: string) {
  const chunks: string[] = []
  let chunk = ''; let bytes = 0
  for (const character of line) {
    const size = new TextEncoder().encode(character).length
    if (bytes + size > 75) { chunks.push(chunk); chunk = ' '; bytes = 1 }
    chunk += character; bytes += size
  }
  chunks.push(chunk)
  return chunks.join('\r\n')
}
export function calendarFile(config: InvitationConfig, now = new Date()): string | null {
  const start = parseEventDate(config.dateTimeISO); const end = parseEventDate(config.endDateTimeISO)
  if (!start || !end || end <= start || !validTimeZone(config.timeZone)) return null
  const stamp = (date: Date) => date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z')
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Elegant Memories//Graduation Invitation//VI', 'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT', `UID:${stamp(start)}-${encodeURIComponent(config.graduateName || 'graduation')}@elegant-memories`,
    `DTSTAMP:${stamp(now)}`, `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`,
    `SUMMARY:${icsEscape(`Lễ tốt nghiệp — ${config.graduateName || 'Elegant Memories'}`)}`,
    `LOCATION:${icsEscape([config.venue, config.address].filter(Boolean).join(', '))}`,
    `DESCRIPTION:${icsEscape(config.invitationMessage)}`,
    ...(safeUrl(config.siteUrl) ? [`URL:${safeUrl(config.siteUrl)}`] : []), 'END:VEVENT', 'END:VCALENDAR', '',
  ].map(foldLine).join('\r\n')
}
export function downloadCalendar(config: InvitationConfig) {
  const content = calendarFile(config)
  if (!content) return false
  const url = URL.createObjectURL(new Blob([content], { type: 'text/calendar;charset=utf-8' }))
  const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'elegant-memories.ics'; anchor.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  return true
}
export async function shareInvitation(config: InvitationConfig): Promise<'shared' | 'copied' | 'cancelled' | 'manual'> {
  const url = safeUrl(config.siteUrl) || window.location.href
  if (navigator.share) {
    try { await navigator.share({ title: 'Elegant Memories — A Chapter to Remember', text: config.invitationMessage, url }); return 'shared' }
    catch (error) { if (error instanceof Error && error.name === 'AbortError') return 'cancelled' }
  }
  try { await navigator.clipboard.writeText(url); return 'copied' } catch { return 'manual' }
}
