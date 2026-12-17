// Контакты шоурума. Замените значения-заглушки на реальные.
export const site = {
  name: 'YESSET home',
  city: 'Астана',
  mall: 'ТЦ Ncity',
  address: 'ТЦ Ncity, этаж —, бутик —', // TODO: точный адрес и номер бутика
  hours: [
    { days: 'Пн–Пт', time: '10:00–21:00' },
    { days: 'Сб–Вс', time: '10:00–22:00' },
  ], // TODO: проверить часы работы
  phone: '+7 700 000 00 00', // TODO
  phoneHref: 'tel:+77000000000', // TODO
  whatsapp: '77000000000', // TODO: номер без +
  instagram: 'yesset.home', // TODO
  mapUrl: 'https://2gis.kz/astana/search/Ncity', // TODO: ссылка на точку в 2ГИС
};

export const whatsappLink = (text) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const visitLink = whatsappLink('Здравствуйте! Хочу записаться в шоурум YESSET home.');
