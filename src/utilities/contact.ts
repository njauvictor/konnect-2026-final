export const CONTACT = {
  address: 'Ruaraka Close, Opposite Dog Section Main Gate, Nakuru, Kenya',
  email: 'cservice@konnected.co.ke',
  phones: [
    { display: '0730-988-111', tel: '+254730988111' },
    { display: '0709-665-810', tel: '+254709665810' },
  ],
  phoneDisplay: '0730-988-111, 0709-665-810',
  phoneTel: '+254730988111',
  phoneIntl: '254730988111',
  whatsappBase: 'https://wa.me/254730988111',
} as const

export const whatsappLink = (message: string) =>
  `${CONTACT.whatsappBase}?text=${encodeURIComponent(message)}`
