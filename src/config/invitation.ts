export interface InvitationPhoto {
  src: string
  alt: string
  caption: string
  srcSet?: string
  /** Mark temporary stock images visibly until personal photos are supplied. */
  isDemo?: boolean
}
export interface InvitationConfig {
  graduateName: string
  university: string
  degree: string
  graduationYear: string
  /** Explicit UTC offset required, e.g. 2027-06-20T09:00:00+07:00. */
  dateTimeISO: string
  endDateTimeISO: string
  timeZone: string
  venue: string
  address: string
  mapUrl: string
  rsvpUrl: string
  photos: InvitationPhoto[]
  musicUrl: string
  musicYoutubeId?: string
  musicTitle?: string
  musicAutoPlay?: boolean
  invitationMessage: string
  siteUrl: string
  shareImageUrl: string
}
// Empty values are intentional. Replace with your own details before publishing.
export const invitation: InvitationConfig = {
  graduateName: 'Ngô Thị Mỹ Duyên', university: 'Trường Đại học Công nghệ Thành phố Hồ Chí Minh (HUTECH)', degree: '', graduationYear: '',
  dateTimeISO: '', endDateTimeISO: '', timeZone: 'Asia/Ho_Chi_Minh',
  venue: 'HUTECH — Trụ sở Điện Biên Phủ',
  address: '475A Điện Biên Phủ, phường Thạnh Mỹ Tây, TP. Hồ Chí Minh',
  mapUrl: 'https://www.google.com/maps/dir/?api=1&destination=HUTECH%20475A%20Dien%20Bien%20Phu%20Ho%20Chi%20Minh',
  rsvpUrl: '',
  photos: [
    { src: '/images/demo/portrait.webp', alt: 'Ảnh chân dung mẫu, chưa phải ảnh của Mỹ Duyên', caption: 'Một nụ cười, một khởi đầu mới.', isDemo: true },
    { src: '/images/demo/memory-02.webp', alt: 'Ảnh mẫu cho khoảnh khắc thanh xuân', caption: 'Giữ lại những ngày thật đẹp.', isDemo: true },
    { src: '/images/demo/memory-03.webp', alt: 'Ảnh mẫu cho trang kỷ niệm', caption: 'Mang theo yêu thương, bước vào chương mới.', isDemo: true },
  ], musicUrl: '',
  musicYoutubeId: 'R3trO4a49go', musicTitle: 'Thức Giấc — Da LAB',
  musicAutoPlay: true,
  invitationMessage: 'Sau một hành trình đầy kỷ niệm, mình rất vui khi được chia sẻ khoảnh khắc tốt nghiệp đặc biệt này cùng những người thân yêu.',
  siteUrl: '', shareImageUrl: '/social-preview.png',
}
