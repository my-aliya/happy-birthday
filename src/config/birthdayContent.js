/**
 * Centralized Birthday Content Configuration
 * ------------------------------------------
 * Edit any name, message, wish card, placeholder memory, or letter below.
 * Everything across the website reads directly from this single file.
 */

const asset = (file) => `${import.meta.env.BASE_URL}images/${file}`;

export const birthdayContent = {
  recipient: {
    name: 'Aliya',
    initial: 'A',
  },
  sender: {
    name: 'Pranav',
    signature: 'Made with love by Pranav',
  },
  meta: {
    loadingText: 'Preparing something special for Aliya...',
    loadingSubtext: 'Gathering sparkles, wishes & a little bit of magic',
  },
  assets: {
    giftArt: asset('crystal-gift.jpg'),
    cakeArt: asset('birthday-cake.jpg'),
    gardenArt: asset('night-garden.jpg'),
    envelopeArt: asset('love-envelope.jpg'),
  },
  opening: {
    greeting: 'Hey Aliya!',
    subtitle: 'Someone has a little surprise for you...',
    buttonText: 'Open Your Surprise',
    tapHint: 'Tap the gift or the button below',
  },
  hero: {
    eyebrow: 'A Special Day',
    heading: 'Happy Birthday, Aliya!',
    subtitle: 'Today is all about celebrating someone truly special.',
    ctaText: 'Begin the Surprise',
    scrollHint: 'Step into your birthday journey',
  },
  specialPerson: {
    eyebrow: 'Just For You',
    heading: 'A little reminder of how special you are...',
    subtitle: 'Tap each card to reveal a little note.',
    cards: [
      {
        id: 'smile',
        title: 'Your Light',
        short: 'Your smile makes ordinary moments brighter.',
        back: 'Even the simplest days feel softer, warmer, and a little more magical with your warmth around.',
        accent: 'rose',
      },
      {
        id: 'happiness',
        title: 'All The Joy',
        short: 'You deserve all the happiness in the world.',
        back: 'Not just today, but in every sunrise, every laugh, and every quiet peaceful evening ahead of you.',
        accent: 'lavender',
      },
      {
        id: 'wonderful',
        title: 'Simply You',
        short: 'Never stop being the wonderful person you are.',
        back: 'The kindness, grace, and genuine heart you carry are truly rare. Keep shining in your own effortless way.',
        accent: 'gold',
      },
      {
        id: 'dreams',
        title: 'Endless Dreams',
        short: 'May every quiet wish find its way to you.',
        back: 'Here is to bold new dreams, gentle victories, and moments that make you pause and smile.',
        accent: 'blush',
      },
      {
        id: 'peace',
        title: 'Calm & Magic',
        short: 'You bring warmth wherever you go.',
        back: 'Like a soft glow at dusk, your presence turns small places into happy memories.',
        accent: 'plum',
      },
      {
        id: 'newyear',
        title: 'Your New Chapter',
        short: 'This year is going to be something beautiful.',
        back: 'A fresh page filled with bright mornings, exciting adventures, and everything your heart longs for.',
        accent: 'champagne',
      },
    ],
    ctaText: 'Continue the Journey',
  },
  littleThings: {
    eyebrow: 'Keepsakes & Wishes',
    heading: 'Little Things, Big Smiles',
    subtitle: 'A curated gallery of spaces ready for favorite moments and timeless wishes.',
    // Replace `image` with personal photo URLs and update titles/notes anytime.
    moments: [
      {
        id: 'moment-1',
        tag: 'Favorite Smile',
        title: 'A Moment to Frame',
        caption: 'Reserved for a snapshot that always makes you laugh.',
        note: 'You can swap this placeholder in birthdayContent.js with a favorite photo whenever you like.',
        image: asset('birthday-cake.jpg'),
        rotation: '-2deg',
      },
      {
        id: 'moment-2',
        tag: 'Dreamy Days',
        title: 'Soft & Golden Light',
        caption: 'For the calm little afternoons that feel like magic.',
        note: 'Add a favorite candid photo, date, or inside joke right here to personalize this keepsake.',
        image: asset('crystal-gift.jpg'),
        rotation: '1.8deg',
      },
      {
        id: 'moment-3',
        tag: 'Starry Wishes',
        title: 'Under the Same Sky',
        caption: 'Here is to every memory still waiting to happen.',
        note: 'A gentle placeholder for future adventures, favorite places, and unforgettable memories.',
        image: asset('night-garden.jpg'),
        rotation: '-1.2deg',
      },
      {
        id: 'moment-4',
        tag: 'Sweet Notes',
        title: 'Words Worth Keeping',
        caption: 'Little reminders tucked away for whenever you need a smile.',
        note: 'Every page of this keepsake album can easily hold your own photos and short messages.',
        image: asset('love-envelope.jpg'),
        rotation: '2.2deg',
      },
    ],
    ctaText: 'Open Your Letter',
  },
  letter: {
    eyebrow: 'Sealed With Warmth',
    heading: 'A little message from Pranav',
    prompt: 'Tap the wax seal to open your letter',
    openButton: 'Open Envelope',
    closeButton: 'Fold Letter',
    salutation: 'Dear Aliya,',
    paragraphs: [
      'On your special day, I just want to remind you how wonderful you are. I hope this new year of your life brings you countless reasons to smile, beautiful memories, exciting adventures, and everything your heart wishes for.',
      'Keep shining, keep smiling, and never stop being you.',
      'Happy Birthday, Aliya!',
    ],
    closing: 'With all my warmest wishes,',
    signoff: '— Pranav',
    ctaText: 'Make a Birthday Wish',
  },
  cake: {
    eyebrow: 'The Birthday Moment',
    heading: 'Time to Make a Wish',
    subtitle: 'Close your eyes, hold onto something lovely, and blow out the candles.',
    buttonText: 'Make a Wish',
    relightText: 'Light Candles Again',
    candlesHint: 'You can also tap individual candles',
    wishedHeading: 'Your wish is drifting among the stars',
    wishedSubtitle: 'May every single hope you held in your heart come true beautifully, Aliya.',
    ctaText: 'One More Surprise',
  },
  final: {
    eyebrow: 'Before You Go',
    heading: 'One More Thing...',
    subtitle: 'May this year be as beautiful and wonderful as you are.',
    buttonText: 'One Last Surprise',
    celebrationHeading: 'Happy Birthday Once Again, Aliya!',
    celebrationLines: [
      'Thank you for being someone so genuinely special.',
      'Here is to a year overflowing with light, laughter, and magic.',
    ],
    celebrationSignoffLabel: 'With lots of wishes,',
    celebrationSignoffName: 'Pranav',
    replayText: 'Replay the Surprise',
    hiddenSecretLabel: 'Psst... you found a hidden star',
    hiddenSecretTitle: 'A Secret Little P.S.',
    hiddenSecretMessage:
      'Whenever a day feels a little ordinary, come back to this little corner of the sky and remember how deeply appreciated and celebrated you are today—and every day after.',
    hiddenSecretSignoff: 'Always wishing you the brightest days, Pranav',
  },
  sceneLabels: [
    'Surprise',
    'Celebration',
    'Reminders',
    'Keepsakes',
    'Letter',
    'Wish Cake',
    'Final Note',
  ],
};
