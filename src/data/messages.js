import maria from '../assets/maria.jpg'

export const conversation = {
  contact: {
    name: 'מריה (המטפלת)',
    note: 'ההודעות שלך יתורגמו לאנגלית',
    avatar: { src: maria, alt: 'תמונת הפרופיל של מריה' },
  },
  dateLabel: 'היום',
  messages: [
    {
      id: 1,
      isOwn: true,
      text: 'בוקר טוב מריה, איך אבא ישן הלילה?',
      time: '08:45',
      status: 'read',
    },
    {
      id: 2,
      isOwn: false,
      text: 'בוקר טוב מיכל! הוא ישן טוב מאוד ואכל עכשיו ארוחת בוקר מלאה.',
      original: 'Good morning, Michal! He slept very well and just ate a full breakfast.',
      time: '09:02',
    },
    {
      id: 3,
      isOwn: true,
      text: 'איזה יופי לשמוע, תודה רבה! בבקשה תזכירי לו לשתות מים אחרי ההליכה.',
      time: '11:20',
      status: 'read',
    },
    {
      id: 4,
      isOwn: false,
      text: 'בטח, אדאג שישתה כוס מים מיד כשנחזור מהגינה.',
      original: 'Of course, I will make sure he drinks a glass of water as soon as we are back from the garden.',
      time: '11:24',
    },
  ],
}
