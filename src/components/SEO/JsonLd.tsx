export default function JsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Focus Waves',
    description: 'A beautiful Pomodoro timer featuring ambient sounds, customizable work sessions, and a distraction-free environment.',
    applicationCategory: 'Productivity',
    operatingSystem: 'Any',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD'
    },
    featureList: [
      'Pomodoro Timer',
      'Ambient Sounds',
      'Customizable Work Sessions',
      'Distraction-free Environment',
      'Beautiful User Interface'
    ],
    url: 'https://focuswaves.vercel.app'
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
