import { useEffect, useState } from 'react'
import { ArrowUpRight, CalendarPlus, Flower2, MapPin } from 'lucide-react'
import { invitation } from '../config/invitation'
import { calendarFile, countdown, downloadCalendar, eventFormatting, safeUrl } from '../lib/invitation'
import { Botanical } from './Botanical'
export function Countdown() {
  const [remaining, setRemaining] = useState(() => countdown(invitation.dateTimeISO))
  useEffect(() => {
    if (!eventFormatting(invitation.dateTimeISO, invitation.timeZone)) return
    const timer = window.setInterval(() => setRemaining(countdown(invitation.dateTimeISO)), 1000)
    return () => clearInterval(timer)
  }, [])
  const missing = !eventFormatting(invitation.dateTimeISO, invitation.timeZone) || remaining.state === 'missing'
  return <div className="countdown-wrap"><p className="eyebrow">{missing ? 'MỘT NGÀY ĐÁNG MONG CHỜ' : remaining.state === 'passed' ? 'MỘT KHOẢNH KHẮC ĐỂ NHỚ' : 'ĐẾM NGƯỢC ĐẾN NGÀY GẶP NHAU'}</p>
    {!missing && remaining.state === 'passed' ? <p className="countdown-passed">Ngày đặc biệt đã đến. Kỷ niệm còn mãi.</p> : <><div className="countdown" aria-label={missing ? 'Ngày tổ chức sẽ được cập nhật' : 'Thời gian còn lại'}>{['NGÀY', 'GIỜ', 'PHÚT', 'GIÂY'].map((label, index) => <div key={label}><span>{missing ? '—' : String(remaining.values[index]).padStart(2, '0')}</span><small>{label}</small></div>)}</div>{missing && <p className="small-note">Ngày hẹn sẽ sớm được viết vào đây.</p>}</>}
  </div>
}
export function EventDetails() {
  const date = eventFormatting(invitation.dateTimeISO, invitation.timeZone); const map = safeUrl(invitation.mapUrl); const canCalendar = !!calendarFile(invitation)
  return <section className="event-section" id="celebration" aria-labelledby="event-title"><div className="section-shell event-layout">
    <div className="event-intro" data-reveal><span className="eyebrow">03 / MỘT CỘT MỐC, NGÀN YÊU THƯƠNG</span><h2 id="event-title" tabIndex={-1} lang="en">Save<br /><i>the Date.</i></h2><p>{invitation.invitationMessage}</p><Botanical className="event-flower" variant="flower" /><span className="event-handnote" lang="en">your presence is my present.</span></div>
    <div className="invitation-card" data-reveal><div className="card-border"><span className="eyebrow">TRÂN TRỌNG MỜI BẠN ĐẾN DỰ</span><h3 lang="en">Graduation<br /><i>Ceremony</i></h3><Flower2 className="card-star" size={22} strokeWidth={1} aria-hidden="true" /><p className="graduate-name">{invitation.graduateName || '[Tên người tốt nghiệp]'}</p><p className="university">{invitation.university || 'Tên trường sẽ được cập nhật'}</p><p className="degree">{[invitation.degree, invitation.graduationYear].filter(Boolean).join(' · ') || 'Chuyên ngành · Niên khóa sẽ được cập nhật'}</p><div className="event-date"><span>{date?.weekday || 'Ngày gặp nhau'}</span><strong>{date?.date || 'Hẹn một ngày thật đẹp'}</strong><span>{date ? `${date.time} · ${invitation.timeZone}` : 'Ngày & giờ sẽ được thông báo'}</span></div><div className="venue"><MapPin size={17} aria-hidden="true" /><p><strong>{invitation.venue || 'Địa điểm sẽ được cập nhật'}</strong><span>{invitation.address || 'Địa chỉ sẽ được thông báo cùng lời mời'}</span></p></div>
    <div className="event-actions">{map ? <a className="text-button" href={map} target="_blank" rel="noopener noreferrer">Xem bản đồ <ArrowUpRight size={15} /></a> : <button className="text-button" disabled>Xem bản đồ <ArrowUpRight size={15} /></button>}<button className="text-button" disabled={!canCalendar} onClick={() => downloadCalendar(invitation)}>Lưu vào lịch <CalendarPlus size={15} /></button></div>{map && <p className="small-note">Mở bản đồ, chọn vị trí xuất phát rồi nhấn Chỉ đường để đến trường.</p>}{!canCalendar && <p className="small-note">Ngày và giờ buổi lễ sẽ sớm được cập nhật.</p>}</div></div>
    <div className="event-countdown" data-reveal><Countdown /></div>
  </div></section>
}
