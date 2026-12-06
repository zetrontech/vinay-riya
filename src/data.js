// All wording for the Vinay & Riya card lives here.

export const couple = { groom: 'Vinay', bride: 'Riya', brideAlt: 'Komal' }

export const ceremony = {
  title: 'Ceremony Info',
  lines: [
    'With love and joy in our hearts,',
    'cordially invite you to join us for our wedding reception',
    'Your presence and blessings would mean the world to us.',
  ],
}

export const events = [
  { name: 'Haldi', time: '5:00 PM', place: "At the Bride's Home", day: 'Saturday', date: 12, month: 'December', year: 2026 },
  { name: 'Sangeet', time: '7:00 PM', day: 'Thursday', date: 17, month: 'December', year: 2026 },
  { name: 'Wedding muharatam', time: '9:15 AM', day: 'Friday', date: 18, month: 'December', year: 2026 },
]

export const gallery = ['/gallery/couple-hd.jpg']

export const reception = { time: '12:40 PM', day: 'Friday', date: 18, month: 'December', year: 2026 }

// 18 Dec 2026, 12:40 PM IST
export const RECEPTION_DATE = new Date('2026-12-18T12:40:00+05:30')

export const venue = {
  title: 'Wedding Reception Venue',
  name: 'Shri Durgadevi Kalyan Mantap',
  line: 'Shri durgadevi kalyan mantap, dajibanpeth hubli',
  address: '65/173, Dajiban Peth Rd, Kamaripeth, New Hubli, Hubballi, Karnataka 580028',
  mapQuery: 'Shri Durgadevi Banquet & Marriage Hall, Dajiban Peth Rd, Hubballi',
  lat: 15.348221,
  lng: 75.1397641,
  mapsUrl: 'https://maps.google.com/?cid=5052781033265385773',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=15.348221,75.1397641',
}

// Second link for guests invited to the reception only: same card, no Haldi/Sangeet/Muharatam.
export const RECEPTION_ONLY = typeof location !== 'undefined' && /^\/reception\/?$/.test(location.pathname)

export const closing = 'Your presence would be the greatest gift we could receive!'
