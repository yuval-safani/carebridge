import breakfast from '../assets/day-breakfast.jpg'
import garden from '../assets/day-garden.jpg'
import tea from '../assets/day-tea.jpg'

export const daySummary = {
  date: 'יום רביעי, 16.12',
  received: 'דיווח של מריה, התקבל ב-19:40',
  tags: [
    { icon: 'restaurant', label: 'אכל' },
    { icon: 'medication', label: 'תרופות' },
    { icon: 'bedtime', label: 'ישן בצהריים' },
    { icon: 'sentiment_satisfied', label: 'מצב רוח: טוב', tone: 'success' },
  ],
  summary:
    'אבא התעורר הבוקר בשעה 07:30 במצב רוח טוב ורגוע. הוא אכל ארוחת בוקר מלאה עם חביתה, ירקות ותה צמחים, ולקח את כל תרופות הבוקר בזמן. אחרי ארוחת הצהריים נח כשעה וחצי. אחר הצהריים ישבנו בגינה, שתינו תה עם פירות ושוחחנו בווידאו עם הנכדים.',
  photos: [
    { src: breakfast, alt: 'ארוחת בוקר ביתית על השולחן' },
    { src: garden, alt: 'פינת ישיבה בגינה פורחת' },
    { src: tea, alt: 'תה ומאפים על שולחן ליד החלון' },
  ],
  recording: {
    language: 'טגאלוג',
    currentSeconds: 13,
    durationSeconds: 42,
  },
}
