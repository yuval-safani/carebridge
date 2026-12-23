import michal from '../assets/michal.jpg'

export const familyDashboard = {
  user: {
    greeting: 'שלום, מיכל',
    avatar: { src: michal, alt: 'תמונת הפרופיל של מיכל' },
  },
  today: 'יום רביעי, 16 בדצמבר',
  parent: {
    title: 'אבא: משה, 85',
    caregiver: 'מטפלת: מריה',
    status: 'מחובר',
  },
  todayReport: {
    time: '14:15',
    summary:
      'אבא קם הבוקר רגוע, אכל ארוחת בוקר מלאה ולקח את התרופות בזמן. יצאנו להליכה קצרה בגינה והוא חייך בשיחת הווידאו.',
    tags: [
      { icon: 'restaurant', label: 'אכל' },
      { icon: 'medication', label: 'תרופות' },
      { icon: 'sentiment_satisfied', label: 'מצב רוח: טוב', tone: 'success' },
    ],
    href: '#full-summary',
  },
  previousDays: [
    {
      day: 'אתמול',
      date: '15 בדצמבר',
      summary: 'אכל טוב בארוחת הערב, לקח תרופות בזמן וישן בשלווה.',
      href: '#report-dec-15',
    },
    {
      day: 'יום שני',
      date: '14 בדצמבר',
      summary: 'ביקור שגרתי רגוע, שתה הרבה מים וצפה בחדשות אחר הצהריים.',
      href: '#report-dec-14',
    },
    {
      day: 'יום ראשון',
      date: '13 בדצמבר',
      summary: 'יום שקט ונעים, שוחח בטלפון עם הנכדים לפני השינה.',
      href: '#report-dec-13',
    },
  ],
}
