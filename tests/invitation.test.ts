import test from 'node:test'
import assert from 'node:assert/strict'
import { invitation } from '../src/config/invitation.ts'
import { calendarFile, countdown, eventFormatting, guestName, parseEventDate, safeUrl, shareInvitation } from '../src/lib/invitation.ts'

test('dates require an explicit offset and reject missing or impossible dates', () => {
  for (const invalid of ['', 'bad', '2027-06-20T09:00:00', '2027-02-30T09:00:00+07:00', '2027-06-20T24:00:00Z']) assert.equal(parseEventDate(invalid), null)
  assert.equal(parseEventDate('2027-06-20T09:00:00+07:00')?.toISOString(), '2027-06-20T02:00:00.000Z')
})
test('event display honors IANA zones and rejects invalid zones', () => {
  assert.equal(eventFormatting('2027-06-20T00:30:00+07:00', 'Asia/Ho_Chi_Minh')?.time, '00:30')
  assert.equal(eventFormatting('2027-06-20T00:30:00+07:00', 'UTC')?.date, '19/06/2027')
  assert.equal(eventFormatting('2027-06-20T00:30:00+07:00', 'Bad/Zone'), null)
})
test('countdown handles missing, future, exact, and past dates', () => {
  assert.equal(countdown('').state, 'missing')
  assert.deepEqual(countdown('2027-06-21T10:02:03Z', Date.parse('2027-06-20T09:00:00Z')).values, [1, 1, 2, 3])
  assert.equal(countdown('2027-06-20T09:00:00Z', Date.parse('2027-06-20T09:00:00Z')).state, 'passed')
  assert.deepEqual(countdown('2020-01-01T00:00:00Z').values, [0, 0, 0, 0])
})
test('calendar uses UTC instants, escapes content, folds UTF-8, and rejects missing/end-before-start', () => {
  const config = { ...invitation, graduateName: 'Nguyễn, Minh; An', dateTimeISO: '2027-06-20T09:00:00+07:00', endDateTimeISO: '2027-06-20T11:00:00+07:00', venue: 'Hội trường, A', invitationMessage: 'Cảm ơn bạn! '.repeat(40) + '\nHẹn gặp.' }
  const ics = calendarFile(config)!
  assert.ok(ics.includes('DTSTART:20270620T020000Z\r\nDTEND:20270620T040000Z'))
  const unfolded = ics.replace(/\r\n /g, '')
  assert.ok(unfolded.includes('Nguyễn\\, Minh\\; An'))
  assert.ok(unfolded.includes('\\nHẹn gặp.'))
  assert.ok(ics.split('\r\n').every(line => Buffer.byteLength(line) <= 75))
  assert.equal(calendarFile(invitation), null)
  assert.equal(calendarFile({ ...config, endDateTimeISO: config.dateTimeISO }), null)
})
test('guest names remain plain text and links reject executable schemes', () => {
  assert.equal(guestName('?to=%20Minh%20'), 'Minh')
  assert.equal(guestName('?to=%3Cscript%3E'), '<script>')
  assert.equal(guestName('?to=%00Minh%0A'), 'Minh')
  assert.equal(guestName('?to=' + 'a'.repeat(100)).length, 80)
  assert.equal(safeUrl('javascript:alert(1)'), '')
  assert.equal(safeUrl('https://example.com/rsvp'), 'https://example.com/rsvp')
})
test('share falls back to clipboard, manual copy, and treats cancellation quietly', async () => {
  const previousNavigator = Object.getOwnPropertyDescriptor(globalThis, 'navigator')
  const previousWindow = Object.getOwnPropertyDescriptor(globalThis, 'window')
  let copied = ''
  Object.defineProperty(globalThis, 'window', { configurable: true, value: { location: { href: 'https://example.com/?to=Minh' } } })
  const setNavigator = (value: unknown) => Object.defineProperty(globalThis, 'navigator', { configurable: true, value })
  try {
    setNavigator({ clipboard: { writeText: async (url: string) => { copied = url } } })
    assert.equal(await shareInvitation(invitation), 'copied'); assert.equal(copied, 'https://example.com/?to=Minh')
    setNavigator({}); assert.equal(await shareInvitation(invitation), 'manual')
    setNavigator({ share: async () => { throw new DOMException('Cancelled', 'AbortError') } }); assert.equal(await shareInvitation(invitation), 'cancelled')
    setNavigator({ share: async () => {} }); assert.equal(await shareInvitation(invitation), 'shared')
  } finally {
    if (previousNavigator) Object.defineProperty(globalThis, 'navigator', previousNavigator)
    else Reflect.deleteProperty(globalThis, 'navigator')
    if (previousWindow) Object.defineProperty(globalThis, 'window', previousWindow)
    else Reflect.deleteProperty(globalThis, 'window')
  }
})
