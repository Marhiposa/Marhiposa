export const PLATFORMS = {
  IG: { label: 'IG', name: 'Instagram', color: '#E1306C', textColor: '#fff' },
  FB: { label: 'FB', name: 'Facebook', color: '#1877F2', textColor: '#fff' },
  TT: { label: 'TT', name: 'TikTok', color: '#010101', textColor: '#fff' },
  X:  { label: 'X',  name: 'X (Twitter)', color: '#14171A', textColor: '#fff' },
  WA: { label: 'WA', name: 'WhatsApp', color: '#25D366', textColor: '#fff' },
};

export const BUSINESSES = [
  {
    id: 'tiwa',
    name: "Tiwa's Closet",
    handle: 'tiwasc loset',
    category: 'Fashion & Lifestyle',
    initials: 'TC',
    color: '#E8973A',
    platforms: ['IG', 'FB', 'TT'],
    plan: 'Pro',
    planPrice: '₦45,000/mo',
    followers: { IG: 12400, FB: 3200, TT: 8900 },
  },
  {
    id: 'bukka',
    name: 'Bukka Hut Express',
    handle: 'bukkahutexpress',
    category: 'Food & Restaurant',
    initials: 'BH',
    color: '#E1306C',
    platforms: ['IG', 'WA', 'FB'],
    plan: 'Starter',
    planPrice: '₦20,000/mo',
    followers: { IG: 6700, WA: 1200, FB: 4500 },
  },
  {
    id: 'gymbox',
    name: 'GymBox Lekki',
    handle: 'gymboxlekki',
    category: 'Fitness & Wellness',
    initials: 'GL',
    color: '#1877F2',
    platforms: ['IG', 'TT', 'X'],
    plan: 'Agency',
    planPrice: '₦95,000/mo',
    followers: { IG: 28000, TT: 45200, X: 12100 },
  },
];

export const SCHEDULED_POSTS = {
  tiwa: [
    { id: 'tp1', platform: 'IG', content: 'New arrivals just landed 🔥 Shop our latest Ankara collection — sizes 6 to 20 available. Link in bio!', scheduledAt: '2026-06-29T10:00:00', day: 0 },
    { id: 'tp2', platform: 'TT', content: 'POV: You walk into Tiwa\'s Closet and leave with 5 outfits 😂 #FashionNaija', scheduledAt: '2026-06-29T15:30:00', day: 0 },
    { id: 'tp3', platform: 'FB', content: 'Flash sale this weekend! Get 20% off all ready-to-wear pieces. Tag a friend 💃', scheduledAt: '2026-06-30T09:00:00', day: 1 },
    { id: 'tp4', platform: 'IG', content: 'Behind the scenes at our July collection shoot 📸 Can\'t wait to show you everything!', scheduledAt: '2026-06-30T14:00:00', day: 1 },
    { id: 'tp5', platform: 'TT', content: 'How to style one Ankara fabric 5 different ways 👗✨ Save this for inspo!', scheduledAt: '2026-07-01T11:00:00', day: 2 },
    { id: 'tp6', platform: 'FB', content: 'Client spotlight: Ngozi wore our Adire set to her sister\'s wedding 💕', scheduledAt: '2026-07-02T09:00:00', day: 3 },
    { id: 'tp7', platform: 'IG', content: '📦 Order processing update: July 4 drop ships Monday. Track yours in DMs!', scheduledAt: '2026-07-03T10:00:00', day: 4 },
    { id: 'tp8', platform: 'TT', content: 'Weekend energy ✨ New lookbook dropping today, swipe through!', scheduledAt: '2026-07-05T12:00:00', day: 6 },
  ],
  bukka: [
    { id: 'bp1', platform: 'IG', content: 'Today\'s special: Ofe Oha soup + pounded yam ₦2,500. Available until 8pm! 🍲', scheduledAt: '2026-06-29T08:00:00', day: 0 },
    { id: 'bp2', platform: 'WA', content: 'Good morning fam! 🌅 Today\'s menu: Jollof rice + chicken = ₦1,800. Order now!', scheduledAt: '2026-06-29T09:30:00', day: 0 },
    { id: 'bp3', platform: 'FB', content: 'We just opened our new Ikeja branch! Free small chops for first 50 customers 🎉', scheduledAt: '2026-06-30T10:00:00', day: 1 },
    { id: 'bp4', platform: 'IG', content: 'Sunday jollof is always better at Bukka Hut 😋 Tag someone who needs this', scheduledAt: '2026-07-05T13:00:00', day: 6 },
  ],
  gymbox: [
    { id: 'gp1', platform: 'IG', content: 'Monday motivation 💪 5am class spots are filling up fast. Book yours now!', scheduledAt: '2026-06-29T06:00:00', day: 0 },
    { id: 'gp2', platform: 'TT', content: 'Watch our coach take a first-timer through their first deadlift 🏋️ #GymBoxLekki', scheduledAt: '2026-06-29T12:00:00', day: 0 },
    { id: 'gp3', platform: 'X', content: 'Reminder: Our July fitness challenge starts July 1st. 30 days. All levels welcome. DM to register 🏃‍♀️', scheduledAt: '2026-06-30T08:00:00', day: 1 },
    { id: 'gp4', platform: 'IG', content: 'Client transformation 🔥 6 months with us. The work speaks for itself. DM us!', scheduledAt: '2026-06-30T17:00:00', day: 1 },
    { id: 'gp5', platform: 'TT', content: 'New class: Afrobeats Dance Cardio 🎵 Every Friday 7pm. Limited spots!', scheduledAt: '2026-07-01T09:00:00', day: 2 },
    { id: 'gp6', platform: 'X', content: 'July challenge starts TOMORROW. Who\'s joining? Drop your name 👇', scheduledAt: '2026-06-30T20:00:00', day: 1 },
  ],
};

export const INBOX_CONVERSATIONS = {
  tiwa: [
    {
      id: 'c1', platform: 'IG', contact: 'Ngozi Eze', avatar: 'NE', avatarColor: '#E8973A',
      lastMessage: 'Do you have this dress in size 12? I need it for an event next week', time: '2m ago', unread: 2, tag: 'Order',
      messages: [
        { id: 'm1', from: 'contact', text: 'Hi! I saw your post about the new arrivals 😍', time: '10:05am' },
        { id: 'm2', from: 'contact', text: 'Do you have this dress in size 12? I need it for an event next week', time: '10:07am' },
      ],
    },
    {
      id: 'c2', platform: 'FB', contact: 'Emeka Okonkwo', avatar: 'EO', avatarColor: '#1877F2',
      lastMessage: 'What\'s your return policy if the outfit doesn\'t fit?', time: '15m ago', unread: 1, tag: 'Lead',
      messages: [
        { id: 'm1', from: 'contact', text: 'Hello, I want to buy a gift for my wife\'s birthday', time: '9:45am' },
        { id: 'm2', from: 'contact', text: 'What\'s your return policy if the outfit doesn\'t fit?', time: '9:50am' },
        { id: 'm3', from: 'business', text: 'Hi Emeka! We have a 7-day exchange policy 😊 For DM orders, we arrange fitting before final payment.', time: '9:55am' },
        { id: 'm4', from: 'contact', text: 'That\'s great! How do I place an order?', time: '9:57am' },
      ],
    },
    {
      id: 'c3', platform: 'TT', contact: 'Chidinma Obi', avatar: 'CO', avatarColor: '#E1306C',
      lastMessage: 'Loved your latest TikTok 🔥 Can I collaborate with you?', time: '1h ago', unread: 0, tag: null,
      messages: [
        { id: 'm1', from: 'contact', text: 'Loved your latest TikTok 🔥 Can I collaborate with you?', time: '9:00am' },
        { id: 'm2', from: 'business', text: 'Hi Chidinma! Thanks so much ❤️ We\'re always open to collabs. Send your media kit to info@tiwascloset.com', time: '9:15am' },
      ],
    },
    {
      id: 'c4', platform: 'IG', contact: 'Adaeze Williams', avatar: 'AW', avatarColor: '#25D366',
      lastMessage: 'Please drop your account number, I want to pay now!', time: '2h ago', unread: 0, tag: 'Order',
      messages: [
        { id: 'm1', from: 'contact', text: 'I want to buy the yellow aso-oke set for ₦35,000', time: '8:00am' },
        { id: 'm2', from: 'business', text: 'Hi Adaeze! That set is still available 😊 What size?', time: '8:05am' },
        { id: 'm3', from: 'contact', text: 'Size 14 please', time: '8:06am' },
        { id: 'm4', from: 'business', text: 'We have it! Total is ₦35,000 + ₦2,000 delivery to Lagos mainland.', time: '8:10am' },
        { id: 'm5', from: 'contact', text: 'Please drop your account number, I want to pay now!', time: '8:12am' },
      ],
    },
    {
      id: 'c5', platform: 'FB', contact: 'Fatima Abdullahi', avatar: 'FA', avatarColor: '#010101',
      lastMessage: 'Do you ship to Abuja?', time: '3h ago', unread: 0, tag: 'Lead',
      messages: [
        { id: 'm1', from: 'contact', text: 'Do you ship to Abuja?', time: '7:30am' },
        { id: 'm2', from: 'business', text: 'Yes! Nationwide delivery available. Abuja is ₦3,500, 2-3 business days 📦', time: '7:45am' },
      ],
    },
  ],
  bukka: [
    {
      id: 'c1', platform: 'WA', contact: 'Olumide Adeyemi', avatar: 'OA', avatarColor: '#25D366',
      lastMessage: 'I want to place a bulk order for 20 people for a birthday party', time: '5m ago', unread: 3, tag: 'Order',
      messages: [
        { id: 'm1', from: 'contact', text: 'Good afternoon!', time: '2:00pm' },
        { id: 'm2', from: 'contact', text: 'I want to place a bulk order for 20 people for a birthday party', time: '2:02pm' },
      ],
    },
    {
      id: 'c2', platform: 'IG', contact: 'Kemi Babatunde', avatar: 'KB', avatarColor: '#E1306C',
      lastMessage: 'Your jollof rice is the BEST in Lagos, no cap 🙌', time: '30m ago', unread: 1, tag: null,
      messages: [
        { id: 'm1', from: 'contact', text: 'Your jollof rice is the BEST in Lagos, no cap 🙌', time: '1:30pm' },
        { id: 'm2', from: 'business', text: 'Thank you Kemi! Party jollof was made with love 🍛❤️ Come again soon!', time: '1:45pm' },
      ],
    },
    {
      id: 'c3', platform: 'FB', contact: 'Biodun Ogun', avatar: 'BO', avatarColor: '#1877F2',
      lastMessage: 'What time does your Ikeja branch close?', time: '1h ago', unread: 0, tag: null,
      messages: [
        { id: 'm1', from: 'contact', text: 'What time does your Ikeja branch close?', time: '12:00pm' },
        { id: 'm2', from: 'business', text: 'We close at 10pm every day 🙂', time: '12:15pm' },
      ],
    },
  ],
  gymbox: [
    {
      id: 'c1', platform: 'IG', contact: 'Chukwuemeka Nwosu', avatar: 'CN', avatarColor: '#E8973A',
      lastMessage: 'How much is monthly membership? Do you have student discount?', time: '10m ago', unread: 2, tag: 'Lead',
      messages: [
        { id: 'm1', from: 'contact', text: 'Hello, I\'m interested in joining GymBox', time: '11:00am' },
        { id: 'm2', from: 'contact', text: 'How much is monthly membership? Do you have student discount?', time: '11:02am' },
      ],
    },
    {
      id: 'c2', platform: 'TT', contact: 'Simi Afolabi', avatar: 'SA', avatarColor: '#E1306C',
      lastMessage: 'I saw your transformation video, that\'s amazing! How long did it take?', time: '45m ago', unread: 1, tag: null,
      messages: [
        { id: 'm1', from: 'contact', text: 'I saw your transformation video, that\'s amazing! How long did it take?', time: '10:15am' },
        { id: 'm2', from: 'business', text: 'Hi Simi! That\'s our client Tayo — 6 months of consistent work 💪 We\'d love to help you too!', time: '10:30am' },
      ],
    },
  ],
};

export const ANALYTICS_DATA = {
  tiwa: {
    stats: [
      { label: 'Total Reach', value: '48,200', change: 12.4, up: true },
      { label: 'Engagements', value: '6,840', change: 8.1, up: true },
      { label: 'Profile Visits', value: '3,120', change: 2.3, up: false },
      { label: 'Link Clicks', value: '892', change: 24.7, up: true },
    ],
    chartData: [
      { platform: 'Instagram', Reach: 28400, Engagement: 4200 },
      { platform: 'Facebook', Reach: 12000, Engagement: 1400 },
      { platform: 'TikTok', Reach: 7800, Engagement: 1240 },
    ],
    topPosts: [
      { id: 'tp1', platform: 'IG', content: 'New Ankara collection drop 🔥', reach: 12400, engagement: 890, date: 'Jun 22' },
      { id: 'tp2', platform: 'TT', content: 'Styling one fabric 5 ways tutorial', reach: 9200, engagement: 1240, date: 'Jun 20' },
      { id: 'tp3', platform: 'FB', content: 'Flash sale announcement — 20% off', reach: 6800, engagement: 420, date: 'Jun 18' },
    ],
  },
  bukka: {
    stats: [
      { label: 'Total Reach', value: '22,100', change: 5.2, up: true },
      { label: 'Engagements', value: '2,980', change: 11.3, up: true },
      { label: 'Profile Visits', value: '1,840', change: 3.7, up: true },
      { label: 'Link Clicks', value: '340', change: 8.1, up: false },
    ],
    chartData: [
      { platform: 'Instagram', Reach: 12200, Engagement: 1800 },
      { platform: 'WhatsApp', Reach: 5400, Engagement: 820 },
      { platform: 'Facebook', Reach: 4500, Engagement: 360 },
    ],
    topPosts: [
      { id: 'bp1', platform: 'IG', content: 'Sunday jollof is ready 🍛', reach: 6200, engagement: 980, date: 'Jun 21' },
      { id: 'bp2', platform: 'FB', content: 'New Ikeja branch opening!', reach: 4800, engagement: 620, date: 'Jun 25' },
    ],
  },
  gymbox: {
    stats: [
      { label: 'Total Reach', value: '124,000', change: 18.9, up: true },
      { label: 'Engagements', value: '18,240', change: 22.4, up: true },
      { label: 'Profile Visits', value: '8,900', change: 14.2, up: true },
      { label: 'Link Clicks', value: '2,140', change: 31.8, up: true },
    ],
    chartData: [
      { platform: 'Instagram', Reach: 48000, Engagement: 7200 },
      { platform: 'TikTok', Reach: 68000, Engagement: 9800 },
      { platform: 'X', Reach: 8000, Engagement: 1240 },
    ],
    topPosts: [
      { id: 'gp1', platform: 'TT', content: 'Client transformation — 6 months 🔥', reach: 42000, engagement: 6800, date: 'Jun 24' },
      { id: 'gp2', platform: 'IG', content: '5am warriors showing up daily 💪', reach: 18000, engagement: 2400, date: 'Jun 21' },
      { id: 'gp3', platform: 'X', content: 'July fitness challenge announcement', reach: 4200, engagement: 890, date: 'Jun 26' },
    ],
  },
};

export const TEAM_DATA = {
  tiwa: {
    members: [
      { id: 't1', name: 'Tiwa Adeleke', role: 'Owner', initials: 'TA', color: '#E8973A', lastActive: 'Just now', email: 'tiwa@tiwascloset.com' },
      { id: 't2', name: 'Blessing Osei', role: 'Manager', initials: 'BO', color: '#1877F2', lastActive: '2h ago', email: 'blessing@tiwascloset.com' },
      { id: 't3', name: 'Amara Okafor', role: 'Editor', initials: 'AO', color: '#25D366', lastActive: '1d ago', email: 'amara@tiwascloset.com' },
    ],
    approvalQueue: [
      { id: 'aq1', author: 'Amara Okafor', authorInitials: 'AO', platform: 'IG', content: 'Our mid-year sale is LIVE! 🎉 Get up to 40% off on select pieces. This weekend only — don\'t sleep on it! Shop the link in bio 🛍️', submittedAt: '1h ago' },
      { id: 'aq2', author: 'Amara Okafor', authorInitials: 'AO', platform: 'FB', content: 'New stock alert! Our Adire collection is now available in plus sizes. Tag a curvy queen who deserves this 💕', submittedAt: '3h ago' },
    ],
    recentActivity: [
      { id: 'a1', user: 'Blessing Osei', action: 'published a post to Instagram', time: '45m ago', type: 'post' },
      { id: 'a2', user: 'Amara Okafor', action: 'submitted a draft for approval', time: '1h ago', type: 'draft' },
      { id: 'a3', user: 'Tiwa Adeleke', action: 'approved a post for TikTok', time: '2h ago', type: 'approve' },
      { id: 'a4', user: 'Blessing Osei', action: 'replied to 3 inbox messages', time: '3h ago', type: 'reply' },
      { id: 'a5', user: 'Amara Okafor', action: 'scheduled 2 posts for next week', time: '5h ago', type: 'schedule' },
    ],
  },
  bukka: {
    members: [
      { id: 't1', name: 'Chukwuemeka Okafor', role: 'Owner', initials: 'CO', color: '#E1306C', lastActive: '30m ago', email: 'emeka@bukkahut.com' },
      { id: 't2', name: 'Yetunde Bello', role: 'Editor', initials: 'YB', color: '#E8973A', lastActive: '4h ago', email: 'yetunde@bukkahut.com' },
    ],
    approvalQueue: [
      { id: 'aq1', author: 'Yetunde Bello', authorInitials: 'YB', platform: 'FB', content: 'Celebrating our 3rd anniversary! 🎂 Free small chops with every order this Friday. Come through, bring the family!', submittedAt: '2h ago' },
    ],
    recentActivity: [
      { id: 'a1', user: 'Yetunde Bello', action: 'submitted a draft for approval', time: '2h ago', type: 'draft' },
      { id: 'a2', user: 'Chukwuemeka Okafor', action: 'replied to 4 WhatsApp messages', time: '3h ago', type: 'reply' },
    ],
  },
  gymbox: {
    members: [
      { id: 't1', name: 'Kemi Adeyemi', role: 'Owner', initials: 'KA', color: '#1877F2', lastActive: 'Just now', email: 'kemi@gymboxlekki.com' },
      { id: 't2', name: 'Seun Oladele', role: 'Manager', initials: 'SO', color: '#E8973A', lastActive: '1h ago', email: 'seun@gymboxlekki.com' },
      { id: 't3', name: 'Tunde Fashola', role: 'Manager', initials: 'TF', color: '#25D366', lastActive: '2h ago', email: 'tunde@gymboxlekki.com' },
      { id: 't4', name: 'Chioma Eze', role: 'Editor', initials: 'CE', color: '#E1306C', lastActive: '1d ago', email: 'chioma@gymboxlekki.com' },
    ],
    approvalQueue: [
      { id: 'aq1', author: 'Chioma Eze', authorInitials: 'CE', platform: 'TT', content: 'Yoga at sunrise 🌅 Join our new morning flow class. Every Tuesday and Thursday, 6am. Only 10 spots left!', submittedAt: '30m ago' },
    ],
    recentActivity: [
      { id: 'a1', user: 'Seun Oladele', action: 'published 2 posts to TikTok', time: '1h ago', type: 'post' },
      { id: 'a2', user: 'Chioma Eze', action: 'submitted a draft for approval', time: '1h ago', type: 'draft' },
      { id: 'a3', user: 'Kemi Adeyemi', action: 'invited Tunde Fashola to the team', time: '2h ago', type: 'invite' },
      { id: 'a4', user: 'Tunde Fashola', action: 'replied to 7 Instagram messages', time: '3h ago', type: 'reply' },
    ],
  },
};

export const AI_CAPTIONS = {
  tiwa: [
    "New season, new energy ✨ Our latest Ankara collection just dropped and she is STUNNING. From bold prints to subtle earth tones — every piece tells a story. Shop now, link in bio 🛍️ #TiwaCloset #AnkaraFashion #NaijaFashion",
    "The dress you've been waiting for 🤍 Beautifully crafted, available in sizes 6–20. Because every body deserves to feel seen. DM us to order 💛 #FashionNaija #AfricanFashion",
  ],
  bukka: [
    "Weekend plans? Sorted 🍲 Our Saturday special is live — Oha soup, egusi, and the jollof rice Lagos can't stop talking about. Come in or order online. ₦1,800 gets you the works 😋 #BukkaHut #LagosFoodies",
    "There's jollof, and then there's PARTY jollof 🔥 You already know where to find the best in Lagos. Dine in or delivery — your choice! #NaijaFood #JollofRice",
  ],
  gymbox: [
    "Results don't lie 💪 Our members show up, put in the work, and the transformation is REAL. Ready to start your own journey? July challenge kicks off soon — DM us to register 🏃‍♀️ #GymBoxLekki #FitnessNaija",
    "5am. Lagos is asleep. But our warriors are already moving 🌅 If you're serious about change, this is your sign. Book your spot — link in bio. #MorningWorkout #LagosGym",
  ],
};

export const AI_REPLIES = {
  Order: "Hi! Thank you for reaching out 😊 Yes, we have that available in your size. To place your order, kindly send your delivery address and we'll confirm the total including shipping. We accept bank transfer and we'll send you the account details once you're ready to proceed!",
  Lead: "Thanks for your interest! We'd love to help you find the perfect option. Could you tell us a bit more about what you're looking for? We're available Monday–Saturday, 9am–7pm and always happy to assist 🙏",
  default: "Hi! Thanks for your message 😊 We'll get back to you shortly. If it's urgent, you can also reach us on WhatsApp at 08012345678.",
};
