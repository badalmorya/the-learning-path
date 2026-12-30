import { ChatSituation } from '../types';

export const CHAT_SITUATIONS: ChatSituation[] = [
  {
    id: 'foreign-teen',
    title: 'Chatting with a Foreign Teenager',
    shortTitle: 'Foreign Teen',
    personaName: 'Sam',
    personaRole: 'Grade 8 student & indie music fan',
    personaLocation: 'Dublin, Ireland',
    personaAvatar: '🧑‍🎤',
    accentColor: '#3AE08F',
    levelRange: 'A1–B1',
    goal: 'Introduce yourself, talk about hobbies or school life, and ask Sam at least 2 follow-up questions.',
    contextDescription:
      'You just joined an international school pen-pal audio room. Sam says hello and wants to know what life is like in your town!',
    openingLines: {
      A1: "Hey! I'm Sam from Dublin. Nice to meet you! What's your name and what do you like doing after school?",
      A2: "Hey there! I'm Sam from Dublin, Ireland. I love skateboarding and indie music. Tell me about yourself — what are your favourite hobbies?",
      B1: "Hey! I'm Sam from Dublin — our school just joined this exchange club! I'm super curious about your daily life and music taste. What's something fun people your age do after school?",
    },
    approaches: [
      {
        id: 'music',
        label: 'Bond over music & games',
        description: 'Casual, friendly energy using likes/dislikes.',
        starterLine: "Hi Sam! I'm really into listening to music and playing games after school. What bands do you like?",
      },
      {
        id: 'school',
        label: 'Compare school life',
        description: 'Ask curious questions about Ireland.',
        starterLine: 'Nice to meet you, Sam! School just finished here. What is a normal school day like in Dublin?',
      },
      {
        id: 'city',
        label: 'Share about your hometown',
        description: 'Practice descriptive adjectives & culture.',
        starterLine: "Hey Sam! I'm from a lively city with lots of parks. Have you ever visited somewhere far from Ireland?",
      },
    ],
    languageSupport: {
      starters: [
        "I'm really into...",
        'In my free time, I usually...',
        'That sounds awesome! What about you?',
        'One fun thing about my school is...',
      ],
      keyVocab: [
        { word: 'hang out', note: 'spend relaxed time with friends' },
        { word: 'huge fan of', note: 'really enjoy something' },
        { word: 'playlist', note: 'a collection of favorite songs' },
        { word: 'recommend', note: 'suggest something good to try' },
      ],
      followUps: [
        'What kind of music do you listen to?',
        'Do you play any sports at school?',
        'Have you ever tried learning another language?',
      ],
    },
    sampleReplyPool: [
      {
        triggers: ['music', 'song', 'band', 'guitar', 'listen', 'pop', 'rock'],
        responses: [
          "No way, I love discovering new playlists! Right now I'm practicing guitar every evening. Who's your favorite artist at the moment?",
          'Music makes studying English way more fun, right? Do you usually listen while walking to school or doing homework?',
        ],
      },
      {
        triggers: ['game', 'sport', 'football', 'soccer', 'basketball', 'skate', 'tennis', 'run'],
        responses: [
          'Awesome! I tried playing Gaelic football last autumn and it was super fast. How often do you practice during the week?',
          'Nice choice! Playing with friends keeps energy high. Do you prefer playing outside or relaxing indoors on weekends?',
        ],
      },
      {
        triggers: ['school', 'dublin', 'ireland', 'class', 'teacher', 'subject', 'homework'],
        responses: [
          'In Dublin we wear school uniforms and usually finish around 3:30 PM! We also get a lot of rainy walks home. What is your favorite subject?',
          "My favorite class is definitely art and drama because we don't just sit quietly! What about your school — do you have fun clubs?",
        ],
      },
    ],
    closingReplies: [
      "It was genuinely awesome talking to you! Let's trade playlists next time. Would you like to hear my speaking feedback now?",
      'I really enjoyed our chat — your English felt super natural and friendly! Let me check how you did.',
    ],
    pronunciationFocus: [
      { phrase: 'What do you like doing?', ipaHint: '/ˈwɒt də jʊ laɪk ˈduːɪŋ/', stressTip: 'Stress LIKE and DO-ing; keep "do you" soft and fast.' },
      { phrase: 'That sounds awesome!', ipaHint: '/ðæt saʊndz ˈɔːsəm/', stressTip: 'Clear "th" /ð/ in THAT; lengthen AW in AWE-some.' },
      { phrase: 'Ireland', ipaHint: '/ˈaɪələnd/', stressTip: 'Two smooth beats: EYE-er-lund, soft final "d".' },
    ],
  },
  {
    id: 'hotel-booking',
    title: 'Booking a Hotel',
    shortTitle: 'Book a Hotel',
    personaName: 'Clara',
    personaRole: 'Front Desk Receptionist',
    personaLocation: 'The Willow Inn, London',
    personaAvatar: '🛎️',
    accentColor: '#E69D45',
    levelRange: 'A2–B1',
    goal: 'Book a room clearly: state your dates, number of guests, room preference, and ask one question (breakfast/Wi-Fi).',
    contextDescription:
      'You are calling a boutique hotel near Hyde Park in London to reserve a stay for your family trip.',
    openingLines: {
      A1: 'Good afternoon, The Willow Inn! How can I help you today?',
      A2: "Good afternoon, you've reached The Willow Inn in London. This is Clara speaking — are you calling to make a reservation?",
      B1: "Good afternoon, thank you for calling The Willow Inn near Hyde Park! My name is Clara. I'd be delighted to help arrange your stay — what dates did you have in mind?",
    },
    approaches: [
      {
        id: 'family',
        label: 'Family room for 3 nights',
        description: 'Classic polite booking dialogue.',
        starterLine: "Hello Clara! I'd like to book a family room for three nights next weekend, please.",
      },
      {
        id: 'twin',
        label: 'Twin room + breakfast check',
        description: 'Combine reservation with an inquiry.',
        starterLine: 'Good afternoon! Do you have a twin room available from Friday to Sunday? Also, is breakfast included?',
      },
      {
        id: 'budget',
        label: 'Compare room prices',
        description: 'Ask about rates and location.',
        starterLine: 'Hi! Could you tell me how much a double room costs per night, and is it close to the metro station?',
      },
    ],
    languageSupport: {
      starters: [
        "I'd like to book a ... room for ... nights.",
        'Is breakfast included in the price?',
        'What time is check-in and check-out?',
        'Could we have a quiet room, please?',
      ],
      keyVocab: [
        { word: 'available', note: 'free and ready to reserve' },
        { word: 'reservation', note: 'a booked room or table' },
        { word: 'check-in', note: 'arrival time at the hotel' },
        { word: 'included', note: 'already part of the price' },
      ],
      followUps: [
        'Does the hotel have free Wi-Fi?',
        'Can we cancel if our plans change?',
        'How far is the nearest underground station?',
      ],
    },
    sampleReplyPool: [
      {
        triggers: ['night', 'friday', 'saturday', 'sunday', 'weekend', 'date', 'twin', 'family', 'double', 'single', 'room'],
        responses: [
          "Let me check the calendar... Yes! We have a bright room available for those dates at £95 per night. Would you like breakfast added as well?",
          'Wonderful — that room faces our quiet courtyard. May I ask how many guests will be staying, and do you have any special requests?',
        ],
      },
      {
        triggers: ['breakfast', 'wifi', 'wi-fi', 'check', 'time', 'price', 'cost', 'much', 'cancel', 'station'],
        responses: [
          'Great question! Full breakfast is included from 7:00 to 10:00 AM, Wi-Fi is free everywhere, and check-in starts at 2:00 PM. Shall I go ahead and hold the reservation?',
          'The underground station is just a four-minute walk away! Would you like to confirm under your name or ask anything else about London?',
        ],
      },
    ],
    closingReplies: [
      "Perfect, your booking inquiry is all set — thank you for speaking so politely! Let's review your speaking feedback report.",
    ],
    pronunciationFocus: [
      { phrase: 'I would like to book a room.', ipaHint: '/aɪ wʊd laɪk tə bʊk ə ruːm/', stressTip: 'Short vowel /ʊ/ in BOOK, long /uː/ in ROOM.' },
      { phrase: 'reservation', ipaHint: '/ˌrezəˈveɪʃən/', stressTip: 'Primary stress on VAY: rez-er-VAY-shun.' },
      { phrase: 'available', ipaHint: '/əˈveɪləbəl/', stressTip: 'Stress on VAY: uh-VAY-luh-bul.' },
    ],
  },
  {
    id: 'buying-clothes',
    title: 'Buying Clothes',
    shortTitle: 'Buy Clothes',
    personaName: 'Leo',
    personaRole: 'Friendly Shop Assistant',
    personaLocation: 'North Street Apparel',
    personaAvatar: '👕',
    accentColor: '#6BA0A8',
    levelRange: 'A1–A2',
    goal: 'Ask for an item, size, and color, request to try it on, and ask the price politely.',
    contextDescription:
      'You are shopping for a new hoodie or jacket for an autumn school trip. Leo welcomes you as you walk in.',
    openingLines: {
      A1: 'Hi! Welcome to North Street Apparel. Can I help you find something?',
      A2: 'Hey there! Welcome in — we just got a fresh autumn collection of hoodies and jackets. Are you looking for anything special today?',
      B1: "Welcome to North Street Apparel! I'm Leo. Let me know if you'd like help finding a size, color, or matching style for the season!",
    },
    approaches: [
      {
        id: 'hoodie',
        label: 'Look for a green hoodie',
        description: 'Practice colors, sizes & fitting room.',
        starterLine: "Hi! I'm looking for a dark green hoodie. Do you have it in size medium?",
      },
      {
        id: 'jacket',
        label: 'Need a rain jacket',
        description: 'Ask about features and price.',
        starterLine: 'Excuse me, I need a light jacket for a school trip. How much is the blue one over there?',
      },
      {
        id: 'gift',
        label: 'Shopping for a friend',
        description: 'Explain style & ask for advice.',
        starterLine: 'Hello! I am buying a gift for my friend who loves vintage sneakers. What do you recommend?',
      },
    ],
    languageSupport: {
      starters: [
        'Do you have this in size ...?',
        'Can I try it on, please?',
        'Where are the fitting rooms?',
        'Do you have this in a darker color?',
      ],
      keyVocab: [
        { word: 'fitting room', note: 'place to try clothes on' },
        { word: 'medium / large', note: 'standard clothing sizes' },
        { word: 'receipt', note: 'proof of payment' },
        { word: 'discount', note: 'a lower sale price' },
      ],
      followUps: [
        'How much is it altogether?',
        'Can I pay by card or cash?',
        'Is there a student discount?',
      ],
    },
    sampleReplyPool: [
      {
        triggers: ['size', 'small', 'medium', 'large', 'green', 'blue', 'black', 'red', 'hoodie', 'jacket', 'shirt', 'color', 'colour'],
        responses: [
          'Good taste! We do have that color in stock right here. Would you like to head to the fitting rooms to try it on?',
          "Oh, that one is super cozy! Let me grab a size up too just in case. Does it feel like your style?",
        ],
      },
      {
        triggers: ['try', 'fitting', 'much', 'price', 'cost', 'card', 'cash', 'discount', 'buy', 'take'],
        responses: [
          'The fitting rooms are right behind the wooden mirror! It is £28, and with our school-week offer there is a 10% student discount. Would you like to take it?',
          'You can pay by card or cash at the desk, and I will pop the receipt inside your bag. Anything else you want to look at?',
        ],
      },
    ],
    closingReplies: [
      "Awesome pick — that really suits you! Thanks for shopping with me. Ready to check your speaking score?",
    ],
    pronunciationFocus: [
      { phrase: 'Do you have this in medium?', ipaHint: '/də jʊ hæv ðɪs ɪn ˈmiːdiəm/', stressTip: 'Say MEE-dee-um cleanly; soft /ð/ on "this".' },
      { phrase: 'clothes', ipaHint: '/kloʊðz/', stressTip: 'One smooth syllable — rhymes closely with "close"!' },
      { phrase: 'receipt', ipaHint: '/rɪˈsiːt/', stressTip: 'Silent "p"! Pronounce it re-SEET.' },
    ],
  },
  {
    id: 'asking-directions',
    title: 'Asking for Directions',
    shortTitle: 'Directions',
    personaName: 'Maya',
    personaRole: 'Local Cyclist & Guide',
    personaLocation: 'Old Town, Edinburgh',
    personaAvatar: '🧭',
    accentColor: '#3AE08F',
    levelRange: 'A1–A2',
    goal: 'Politely ask how to reach a landmark, repeat back 2 directions to confirm, and thank the helper.',
    contextDescription:
      'You just stepped out of the bus stop in Edinburgh looking for the National Museum before it closes.',
    openingLines: {
      A1: 'Oh, hello! Do you need help finding a place on the map?',
      A2: "Hi there! You look a tiny bit lost — I'm Maya, I live around here. Where are you trying to get to?",
      B1: "Hey! Welcome to Edinburgh — the hills can be tricky at first! I've got a couple minutes before my train; which spot are you looking for?",
    },
    approaches: [
      {
        id: 'museum',
        label: 'Find the Museum',
        description: 'Ask distance & walking route.',
        starterLine: 'Excuse me, could you tell me the way to the museum? How far is it on foot?',
      },
      {
        id: 'bus',
        label: 'Catch the right bus',
        description: 'Check stop location & timing.',
        starterLine: 'Sorry to bother you — which bus stop goes to the castle, and is it straight ahead?',
      },
      {
        id: 'bookshop',
        label: 'Hidden café or bookshop',
        description: 'Practice landmarks (past, corner, left).',
        starterLine: 'Hi Maya! Do you know a good bookshop near here? I turned left by the clock tower.',
      },
    ],
    languageSupport: {
      starters: [
        'Excuse me, could you tell me the way to...?',
        'So I go straight ahead and turn left?',
        'How long does it take on foot?',
        'Thank you so much for your help!',
      ],
      keyVocab: [
        { word: 'straight ahead', note: 'keep walking forward' },
        { word: 'cross the street', note: 'walk to the opposite side' },
        { word: 'on your right', note: 'located to the right side' },
        { word: 'traffic lights', note: 'red/green road signals' },
      ],
      followUps: [
        'Is it easier to walk or take a bus?',
        'Should I pass the park or stay on High Street?',
        'Will I see a big sign outside?',
      ],
    },
    sampleReplyPool: [
      {
        triggers: ['museum', 'castle', 'bookshop', 'way', 'where', 'find', 'cafe', 'station', 'park'],
        responses: [
          'Easy! Go straight ahead to the traffic lights, turn left past the yellow bakery, and you will see the big stone entrance on your right. It takes about 6 minutes!',
          "Follow this hill up two blocks, cross the street beside the fountain, and turn right. Should I repeat that slowly?",
        ],
      },
      {
        triggers: ['straight', 'left', 'right', 'bus', 'walk', 'far', 'minutes', 'foot', 'repeat', 'thank'],
        responses: [
          "Spot on — you remembered the whole route! Walking is faster than waiting for the bus right now. Enjoy exploring Old Town!",
          'Exactly right! Keep an eye out for the green clock on the corner — you cannot miss it.',
        ],
      },
    ],
    closingReplies: [
      'You confirmed the directions super clearly — have a brilliant day in Edinburgh! Let us peek at your feedback score.',
    ],
    pronunciationFocus: [
      { phrase: 'Excuse me, could you tell me...?', ipaHint: '/ɪkˈskjuːz mi kʊd jʊ ˈtel mi/', stressTip: 'Stress SKYOOZ; silent "l" in COULD.' },
      { phrase: 'straight ahead', ipaHint: '/streɪt əˈhed/', stressTip: 'Clear "str" start; stress HED.' },
      { phrase: 'Edinburgh', ipaHint: '/ˈedɪnbərə/', stressTip: 'Say ED-in-bruh (soft ending, never "-burg"!).' },
    ],
  },
  {
    id: 'making-plans',
    title: 'Making Plans with Friends',
    shortTitle: 'Make Plans',
    personaName: 'Zoe',
    personaRole: 'Classmate & Best Friend',
    personaLocation: 'School Group Chat',
    personaAvatar: '🎬',
    accentColor: '#E69D45',
    levelRange: 'A1–B1',
    goal: 'Suggest an activity, agree on a day/time/place, and handle one schedule change smoothly.',
    contextDescription:
      'Exams just finished! You and Zoe want to plan a fun Saturday hangout with a couple of classmates.',
    openingLines: {
      A1: 'Exams are over! Let’s do something fun on Saturday. Do you want to go to the cinema?',
      A2: "Finally, no more tests this week! Should we hang out on Saturday? I was thinking cinema or bowling — what do you fancy?",
      B1: "We survived exam week!! Let's celebrate this Saturday. I'm free after noon — would you rather catch that new sci-fi movie, grab pizza, or hit the park?",
    },
    approaches: [
      {
        id: 'cinema',
        label: 'Movie + snacks',
        description: 'Pick showtime & meeting spot.',
        starterLine: 'Definitely! How about seeing the new movie at 3 PM and getting milkshakes after?',
      },
      {
        id: 'park',
        label: 'Park picnic & bikes',
        description: 'Outdoor plan with weather backup.',
        starterLine: "If it's sunny, let's bring bikes and snacks to the park! If it rains, we can play board games.",
      },
      {
        id: 'reschedule',
        label: 'Propose Sunday instead',
        description: 'Practice polite negotiation.',
        starterLine: "I'd love to hang out, but I have football practice on Saturday morning. Could we meet on Sunday at 2?",
      },
    ],
    languageSupport: {
      starters: [
        'How about meeting at ...?',
        "I'd rather ... because ...",
        "That works for me! Let's invite ...",
        'What if it rains?',
      ],
      keyVocab: [
        { word: 'catch a movie', note: 'informal way to say watch a film' },
        { word: 'reschedule', note: 'move a plan to a different time' },
        { word: 'sounds like a plan', note: 'enthusiastic agreement' },
        { word: 'meet up', note: 'get together with friends' },
      ],
      followUps: [
        'Shall we meet outside the café?',
        'Should I text Max too?',
        'Who is bringing the snacks?',
      ],
    },
    sampleReplyPool: [
      {
        triggers: ['movie', 'cinema', 'film', 'park', 'bike', 'pizza', 'bowling', 'food', 'snack', 'game'],
        responses: [
          "Ooh, yes! Wait — my mum just reminded me I have to drop off a library book until 2:30. Could we meet at 3:15 right by the fountain?",
          "Love that idea! Should we invite Max and Alina too, or keep it just us two first?",
        ],
      },
      {
        triggers: ['sunday', 'saturday', '3', '2', '4', '5', 'time', 'rain', 'invite', 'ok', 'sure', 'great'],
        responses: [
          "Sounds like a plan! I'll grab the tickets tonight and text the group chat so nobody forgets. Any snack requests?",
          'Awesome, locked in! Bring a hoodie just in case it gets chilly later.',
        ],
      },
    ],
    closingReplies: [
      "Best weekend plan ever — I'm so excited! Let's see how smoothly you negotiated our chat.",
    ],
    pronunciationFocus: [
      { phrase: 'How about meeting at three?', ipaHint: '/haʊ əˈbaʊt ˈmiːtɪŋ æt θriː/', stressTip: 'Put your tongue gently between teeth for THREE /θ/.' },
      { phrase: 'Sounds like a plan!', ipaHint: '/saʊndz laɪk ə plæn/', stressTip: 'Link "like a" smoothly: LIE-kuh.' },
      { phrase: 'schedule', ipaHint: '/ˈskedʒuːl/ or /ˈʃedjuːl/', stressTip: 'Both US (SKED-jool) and UK (SHED-yool) are great!' },
    ],
  },
  {
    id: 'instagram-post',
    title: 'Writing an Instagram Post',
    shortTitle: 'Instagram Post',
    personaName: 'Nina',
    personaRole: 'Creative Media Mentor',
    personaLocation: 'School Digital Club',
    personaAvatar: '📸',
    accentColor: '#C92E24',
    levelRange: 'A2–B1',
    goal: 'Co-create a lively English Instagram post (hook, caption, hashtags) and pitch it aloud in a confident tone.',
    contextDescription:
      'Your school club wants to post a recap photo from English Day. Brainstorm a catchy caption and hashtags with Nina!',
    openingLines: {
      A1: 'Hi! Let’s write a fun English Instagram post about our school day! What is in your photo?',
      A2: "Hey creator! Ready to craft an awesome English caption? Tell me what photo you're posting and the vibe you want — funny, proud, or chill?",
      B1: "Welcome to the Digital Studio! Today we're turning your photo into a scroll-stopping English post. Describe the shot first, then let's nail the hook and call-to-action!",
    },
    approaches: [
      {
        id: 'funny',
        label: 'Funny behind-the-scenes',
        description: 'Casual idioms, punchy hook & emojis.',
        starterLine: "It's a photo of our class playing an escape room game — we laughed so hard! Let's write a funny caption.",
      },
      {
        id: 'travel',
        label: 'Weekend adventure reel',
        description: 'Vivid adjectives & storytelling.',
        starterLine: 'I took a sunset photo near the bridge with my friends. I want an inspiring caption plus three cool hashtags.',
      },
      {
        id: 'proud',
        label: 'School club highlight',
        description: 'Clear, upbeat community tone.',
        starterLine: 'Our speaking club finished a big challenge today! Can we write a short proud caption that asks followers a question?',
      },
    ],
    languageSupport: {
      starters: [
        'The vibe of this photo is...',
        'What do you think of this caption:',
        'Let’s add a question at the end to get comments!',
        'Should we use hashtags like #...?',
      ],
      keyVocab: [
        { word: 'caption', note: 'short text under a photo' },
        { word: 'hook', note: 'first line that grabs attention' },
        { word: 'call-to-action', note: 'question inviting replies' },
        { word: 'authentic', note: 'real, honest, and natural' },
      ],
      followUps: [
        'Does that sound natural to native teens?',
        'Is this caption too long or just right?',
        'Which emoji matches the mood best?',
      ],
    },
    sampleReplyPool: [
      {
        triggers: ['photo', 'funny', 'sunset', 'club', 'escape', 'bridge', 'friends', 'proud', 'chill', 'trip'],
        responses: [
          'Ooh, I picture it already! How about this hook: "Zero silence, 100% teamwork — somehow we cracked the code!" Now try reading or typing your own caption twist + 2 hashtags.',
          'Love that vibe! Great English posts end with a follower question like "Which game should we try next?" What question would you ask?',
        ],
      },
      {
        triggers: ['caption', 'hashtag', '#', 'emoji', 'comment', 'natural', 'short', 'question', 'post'],
        responses: [
          'Instant double-tap! Short, punchy, and genuinely authentic. Give your final caption a quick read-aloud check before publishing!',
          'Great hashtags — clear and searchable! Adding one specific verb makes captions pop even more.',
        ],
      },
    ],
    closingReplies: [
      "Your post is ready to go live — brilliant English voice and energy! Let's check your 4-skill feedback report.",
    ],
    pronunciationFocus: [
      { phrase: 'What do you think of this caption?', ipaHint: '/ˈwɒt də jʊ θɪŋk əv ðɪs ˈkæpʃən/', stressTip: 'Stress THINK and CAP-shun; clear /θ/ sound.' },
      { phrase: 'authentic', ipaHint: '/ɔːˈθentɪk/', stressTip: 'Stress THEN: aw-THEN-tik.' },
      { phrase: 'hashtag', ipaHint: '/ˈhæʃtæɡ/', stressTip: 'Even punchy stress on HASH.' },
    ],
  },
  {
    id: 'summer-course',
    title: 'Applying for a Summer Course',
    shortTitle: 'Summer Course',
    personaName: 'Dr. Bennett',
    personaRole: 'Summer Camp Coordinator',
    personaLocation: 'Cambridge Youth Academy',
    personaAvatar: '🎓',
    accentColor: '#16302B',
    levelRange: 'A2–B1',
    goal: 'Introduce your strengths clearly, explain why you want to join the course, and ask one thoughtful question.',
    contextDescription:
      'You are having a friendly 3-minute online interview for a two-week summer English & Creativity course in Cambridge.',
    openingLines: {
      A1: 'Hello! Welcome to Cambridge Youth Academy. Why do you want to join our summer course?',
      A2: "Good morning! Thanks for joining today's short chat. Could you tell me a little about yourself and which workshop interests you most?",
      B1: "Good morning, and welcome! I'm Dr. Bennett from Cambridge Youth Academy. We love hearing students' goals — what inspired you to apply for our summer programme, and what do you hope to improve?",
    },
    approaches: [
      {
        id: 'speaking',
        label: 'Focus on speaking confidence',
        description: 'Share goals with formal warmth.',
        starterLine: "Good morning, Dr. Bennett! I'm applying because I want to speak English more confidently with international students.",
      },
      {
        id: 'projects',
        label: 'Highlight creative projects',
        description: 'Connect hobbies to teamwork.',
        starterLine: 'Thank you for interviewing me! I really enjoy storytelling and drama, so the media workshop sounds perfect for me.',
      },
      {
        id: 'future',
        label: 'Ask about daily schedule',
        description: 'Show curiosity and preparedness.',
        starterLine: "I'm excited to practice English every day this summer. Could you tell me what a typical morning class looks like?",
      },
    ],
    languageSupport: {
      starters: [
        "I'm applying because I hope to...",
        'One of my strengths is...',
        'In the future, I would love to...',
        'I look forward to hearing from you.',
      ],
      keyVocab: [
        { word: 'confident', note: 'feeling sure of your abilities' },
        { word: 'collaborate', note: 'work together with a team' },
        { word: 'experience', note: 'learning by actually doing' },
        { word: 'workshop', note: 'hands-on practical class' },
      ],
      followUps: [
        'How many students are in each speaking group?',
        'Are there weekend cultural trips included?',
        'What should I prepare before July?',
      ],
    },
    sampleReplyPool: [
      {
        triggers: ['speak', 'confident', 'improve', 'english', 'international', 'learn', 'practice', 'goal'],
        responses: [
          'That is a wonderful motivation — fluency really blossoms when you meet peers from different countries! What is one strength you bring to group teamwork?',
          'I appreciate how clearly you stated your goal. Could you share an example of a school project or hobby you feel proud of?',
        ],
      },
      {
        triggers: ['team', 'drama', 'project', 'music', 'art', 'science', 'schedule', 'trip', 'group', 'question'],
        responses: [
          'Groups are small (around 10 students), with morning speaking workshops and afternoon trips around Cambridge. Do you have any final questions before we wrap up?',
          "You would fit right in! Hearing students reflect on teamwork always impresses our admissions team.",
        ],
      },
    ],
    closingReplies: [
      'Thank you for a thoughtful, well-structured interview! You are invited to review your detailed Cambridge-aligned feedback.',
    ],
    pronunciationFocus: [
      { phrase: "I'm looking forward to joining!", ipaHint: '/aɪm ˈlʊkɪŋ ˈfɔːwəd tə ˈdʒɔɪnɪŋ/', stressTip: 'Stress LOOK, FOR, and JOIN — smooth upbeat rhythm.' },
      { phrase: 'collaborate', ipaHint: '/kəˈlæbəreɪt/', stressTip: 'Primary stress on LAB: kuh-LAB-uh-rayt.' },
      { phrase: 'opportunity', ipaHint: '/ˌɒpəˈtjuːnəti/', stressTip: 'Stress TUNE: op-er-TYOO-nuh-tee.' },
    ],
  },
];
