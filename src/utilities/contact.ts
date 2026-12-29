export const CONTACT = {
  address: 'Ruaraka Close, Opposite Dog Section Main Gate, Nakuru, Kenya',
  email: 'cservice@konnected.co.ke',
  phones: [
    { display: '0730-988-111', tel: '+254730988111' },
    { display: '0709-665-810', tel: '+254709665810' },
    { display: '0708-188-188', tel: '+254708188188' },
  ],
  phoneDisplay: '0730-988-111, 0709-665-810, 0708-188-188',
  phoneTel: '+254708188188',
  phoneIntl: '254708188188',
  whatsappDisplay: '0708-188-188',
  whatsappIntl: '254708188188',
  whatsappBase: 'https://wa.me/254708188188',
} as const

export const whatsappLink = (message: string) =>
  `${CONTACT.whatsappBase}?text=${encodeURIComponent(message)}`
