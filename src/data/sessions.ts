// ATLGroup session archive — Mount Street Neighbourhood House
// Privacy rule: only lessons learned are published here. Personal stories,
// names, and anything that could embarrass a member stay out.

export type SessionStatus = 'recap' | 'planned' | 'awaiting-recap'

export interface WalkthroughStep {
  title: string
  detail: string
}

export interface Walkthrough {
  title: string
  intro?: string
  steps: WalkthroughStep[]
}

export interface Lesson {
  title: string
  text: string
}

export interface Resource {
  label: string
  url: string
  kind: 'pdf' | 'slides' | 'doc' | 'folder' | 'link'
}

export interface Session {
  id: string
  term: string
  week: number
  dateLabel: string
  title: string
  tagline: string
  topics: string[]
  discussion?: string[]
  faq?: { q: string; a: string }[]
  walkthroughs: Walkthrough[]
  lessons: Lesson[]
  resources: Resource[]
  status: SessionStatus
  highlight?: boolean
}

export const TERMS = ['Term 4 2026', 'Term 3 2026'] as const

export const DRIVE = {
  groupFolder:
    'https://drive.google.com/drive/folders/1lhDIdKHuyCf67-QvFmAqGK1RobGzUrp-',
  week4Agenda:
    'https://drive.google.com/file/d/1saP2NuzReLJu5_1abQjRoCFcA9X73T7h/view',
  googleDriveDemo:
    'https://drive.google.com/file/d/1qxyYzBw0hAzYWN_U1i4PBvN-ic6IRu37/view',
  term4Program:
    'https://drive.google.com/file/d/1HWWxuxfexZ85VAvgaIleYb0zljNEeykb/view',
  term4Outline:
    'https://drive.google.com/file/d/1tlPeJ0sXHU7meVnA3Tpy5W_wvsgAIaM0/view',
  pointOfIT:
    'https://drive.google.com/file/d/1s3C8eyqTD06erHuvz5hvoX_9Hwss1Js5/view',
  whatIsAISlides:
    'https://docs.google.com/presentation/d/15KFwJD13bgEG3ZM-pQAV3QkGcviahIT4Q4GCksV_9wY/edit',
  aiToolsSlides:
    'https://docs.google.com/presentation/d/1Q2S3MCtip5qZS-PilWvVKwK3AC7mr6HplVp-djzijBs/edit',
  passwordsMFA:
    'https://drive.google.com/file/d/1lJznqjqzhOtz4QkMi1rLyr3PqQ-i48g_/view',
  term4Folder:
    'https://drive.google.com/drive/folders/1iA5m5-ANkjHBYAPBokXE38TJ8K9Iz3jg',
  notYourDeviceSlides:
    'https://drive.google.com/file/d/1RUCno9CxtiKVRMjEwaVTCfCTmNrxQyCy/view',
  techConfidenceSlides:
    'https://drive.google.com/file/d/1Edsbg3ky3fqowa2d2CYJV0tvIk1yzohb/view',
  gmailAndApps:
    'https://drive.google.com/file/d/1_70x3a6OndyExSlOAXRAh_EF1zVH8YYh/view',
}

export const sessions: Session[] = [
  {
    id: 't4w7',
    term: 'Term 4 2026',
    week: 7,
    dateLabel: 'Friday 4 December 2026',
    title: 'Term 4 Wrap-up Session',
    tagline:
      '[TO ADD: Wrap-up session summary — slides, notes and walkthroughs for Friday 4 December 2026 are not yet in the Term 4 Google Drive folder.]',
    topics: [
      '[TO ADD: Topics covered in the 4 December 2026 wrap-up session]',
    ],
    discussion: [
      '[TO ADD: Wrap-up discussion points once session notes are added to the Term 4 Drive folder]',
    ],
    walkthroughs: [],
    lessons: [
      {
        title: '[TO ADD: Key takeaways from the wrap-up session]',
        text: '[TO ADD: Lessons learned from Friday 4 December 2026 once slides or notes are uploaded to the Term 4 Drive folder.]',
      },
    ],
    resources: [
      { label: 'ATLGroup Term 4 Google Drive folder', url: DRIVE.term4Folder, kind: 'folder' },
    ],
    status: 'awaiting-recap',
  },
  {
    id: 't4w6',
    term: 'Term 4 2026',
    week: 6,
    dateLabel: 'Friday 27 November 2026',
    title: 'Not Your Device — Confidence, Competence & Comfort',
    tagline:
      'Working in groups of two or three on an unfamiliar phone or tablet to practise Confidence, Competence and Comfort — six hands-on tasks with screenshots saved to Google Drive, staying non-reactive with pop-ups, and late-November tech news.',
    topics: [
      'The three pillars: Confidence, Competence and Comfort with everyday tech',
      'Not-Your-Device Challenge: exploring an unfamiliar phone or tablet calmly in groups of 2–3',
      'Four-step evidence routine: complete the task, take a screenshot, save to Google Drive SCREENSHOTS, move on',
      'Six hands-on tasks: Bin recovery, vibrate mode, Bluetooth off, uninstalling the BOM app, Google Lens and sharing the SCREENSHOTS folder',
      'Staying non-reactive when unexpected pop-ups or alerts appear',
      'Tech news: Nvidia leadership update and Black Friday / Cyber Monday smart shopping',
    ],
    discussion: [
      'Which of the six challenge tasks felt easiest on an unfamiliar device, and which one surprised you?',
      'What helped you find your way — looking for the Settings gear icon, scanning headings, or talking it through together?',
      'What is one setting you used to hesitate to touch, and which habit feels easiest to practise this week?',
    ],
    walkthroughs: [
      {
        title: 'The four-step screenshot and save routine',
        intro:
          'The simple loop we used in the Not-Your-Device Challenge so none of our work went missing.',
        steps: [
          { title: 'Complete the task', detail: 'Finish the task together on the phone or tablet.' },
          { title: 'Take a screenshot', detail: 'Capture a screenshot showing the completed result.' },
          { title: 'Save to Google Drive', detail: 'Place the screenshot into the SCREENSHOTS folder in Google Drive.' },
          { title: 'Move to the next task', detail: 'Check the task off and move on to the next challenge card.' },
        ],
      },
      {
        title: 'Not-Your-Device Challenge: six hands-on tasks',
        intro:
          'Six everyday jobs we practised in groups of two or three on a phone or tablet we were less familiar with.',
        steps: [
          { title: 'Recover a file in the Bin', detail: 'Open the Files or Drive app, locate the Bin, and restore a deleted file back to its folder.' },
          { title: 'Put the device on vibrate mode', detail: 'Use Quick Settings or Sound settings to switch the device ringer to vibrate mode.' },
          { title: 'Turn off Bluetooth', detail: 'Find the Bluetooth toggle in Quick Settings or Connections and switch it off.' },
          { title: 'Delete the BOM app', detail: 'Press and hold the BOM app icon (or open App settings) and uninstall it.' },
          { title: 'Use Google Lens', detail: 'Open Google Lens from the search bar or camera and scan an object in the room.' },
          { title: 'Share the SCREENSHOTS folder', detail: 'Open Google Drive, find the SCREENSHOTS folder, and share the link with the WhatsApp group.' },
        ],
      },
      {
        title: 'Pause before tapping an unexpected pop-up',
        intro:
          'Being non-reactive is one of the best everyday safety habits on any phone, tablet or computer.',
        steps: [
          { title: 'Stop and take a breath', detail: 'When an unexpected pop-up, warning or alert appears, pause instead of tapping right away.' },
          { title: 'Scan the main heading calmly', detail: 'You do not need to read every word — look at the heading and main buttons to see if it makes sense.' },
          { title: 'Close it or ask someone you trust', detail: 'If it feels sudden or suspicious, close the window or bring it to the group before clicking.' },
        ],
      },
    ],
    lessons: [
      {
        title: 'Confidence grows when you explore',
        text: 'Modern phones and tablets are forgiving — you can adjust text size, brightness or volume and always change a setting back. Expect occasional layout updates calmly.',
      },
      {
        title: 'Competence means knowing where to look',
        text: 'Nobody reads every single word on a screen. Scan headings, icons and main buttons, and look for the small gear symbol to open Settings on almost any device or app.',
      },
      {
        title: 'Stay relaxed, curious and non-reactive',
        text: 'Pause and talk it through before tapping an unfamiliar prompt. Two pairs of eyes spot icons faster than one, and you cannot break a device just by looking around.',
      },
      {
        title: 'Shop smart in Black Friday and Cyber Monday sales',
        text: 'Compare exact model numbers across two or three Australian stores, check the return rules before buying, and watch out for fake deal emails.',
      },
    ],
    faq: [
      {
        q: 'Why practise on someone else’s phone or tablet?',
        a: 'Feeling slightly unfamiliar with the layout is the whole point — it lets you practise finding familiar icons like the Settings gear, Quick Settings and the Bin calmly together, without worrying about breaking your own device.',
      },
      {
        q: 'Do I need to read every word on the screen before tapping?',
        a: 'No. Experienced users scan headings, familiar icons and main buttons like Next, Save or the gear icon, and pause if an unexpected pop-up appears.',
      },
    ],
    resources: [
      { label: 'Slides: Not-Your-Device Challenge', url: DRIVE.notYourDeviceSlides, kind: 'slides' },
      { label: 'Slides: Confidence, Competence & Comfort with Tech', url: DRIVE.techConfidenceSlides, kind: 'slides' },
      { label: 'ATLGroup Term 4 Google Drive folder', url: DRIVE.term4Folder, kind: 'folder' },
    ],
    status: 'recap',
    highlight: true,
  },
  {
    id: 't4w5',
    term: 'Term 4 2026',
    week: 5,
    dateLabel: 'Friday 13 November 2026',
    title: 'Our Digital Life — eScripts, Payments & the Big Quiz',
    tagline:
      'A packed Friday: eScripts and the difference between pension and seniors cards, PayPal vs BPAY, recycling old devices at Officeworks — and a term quiz that proved how much the group has kept. Plus the 25% storage rule, smart TV fixes with an AI search, and taming a full message bank.',
    topics: [
      'eScripts — getting medicine without the paper prescription',
      'Pension Concession Card vs Seniors Card — what each one gives us',
      'Paying online: PayPal vs BPAY — when each one shines',
      'The ATLGroup Term 4 quiz — and how much we remembered',
      'Handing old devices to Officeworks for recycling',
      'PowerPal — watching home electricity use from an app',
      'The 25% rule: why a full phone stops updating',
      'Smart TV connection problems and fixing them with an AI search',
      'Coming up: Gmail management (labels and the 30-day bin) and clearing message bank',
    ],
    discussion: [
      'How did the quiz feel — and what did it prove about what we have learned together?',
      'How does everyone pay bills and shop online today — bank, BPAY or PayPal?',
      'What should we cover when we look at Gmail management together?',
    ],
    walkthroughs: [
      {
        title: 'Check your storage — the 25% rule',
        intro:
          'A phone or tablet with a full drive cannot update, and updates are our security lifeline. Two minutes in Settings tells us where we stand.',
        steps: [
          { title: 'Open Settings', detail: 'Tap the gear icon, or swipe down twice and tap the gear in quick settings.' },
          { title: 'Find Storage', detail: 'Scroll to Storage (on Samsung phones: Battery and device care → Storage).' },
          { title: 'Read the bar', detail: 'It shows what is using the space — photos, apps, downloads.' },
          { title: 'Aim to keep 25% free', detail: 'If the bar is nearly full, delete old downloads and unused apps, or let Google Photos back up (and free) your pictures.' },
          { title: 'Re-check after a clean-out', detail: 'Watch the bar shrink. A phone with breathing room updates happily.' },
        ],
      },
      {
        title: 'Fix things with an AI search',
        intro:
          'When the smart TV would not connect, we asked an AI search instead of guessing. The trick is describing the problem in plain words — and changing one thing at a time.',
        steps: [
          { title: 'Describe the problem plainly', detail: 'In Google (or Gemini), type what is happening in everyday words: “smart TV connected to wifi but no internet”.' },
          { title: 'Read the top answers', detail: 'Look for the simple suggestions that keep appearing — the same fix showing up twice is usually the right one.' },
          { title: 'Try one fix at a time', detail: 'Change one thing (restart the router, re-enter the Wi-Fi password), then test. Small steps beat one big guess.' },
          { title: 'Not fixed? Add a detail and search again', detail: 'Each extra detail — the TV brand, an error message — sharpens the answer.' },
          { title: 'Still stuck? Bring it to Friday', detail: 'Twenty heads are better than one search box.' },
        ],
      },
      {
        title: 'Clear a full message bank',
        intro:
          'When voicemail fills up, callers cannot leave messages — and may not even know. Every carrier has its own access number; the dance is the same.',
        steps: [
          { title: 'Find your carrier’s voicemail number', detail: 'Check your carrier’s app or website — commonly 101 for Telstra, 321 for Optus, 121 for Vodafone.' },
          { title: 'Dial it like a normal call', detail: 'Call the number from your own phone. It may ask for a PIN set up long ago — carriers can reset a forgotten one.' },
          { title: 'Listen, then delete one by one', detail: 'Follow the prompts — usually a key like 3 or 7 deletes each message. Most carriers still make us clear them one at a time.' },
          { title: 'Hang up and test', detail: 'Have a friend leave a quick message to prove the bank is accepting messages again.' },
        ],
      },
    ],
    lessons: [
      {
        title: 'A full phone stops learning',
        text: 'Updates need room to move into. A device with all its storage used cannot update — and an un-updated device is an open door. Keeping about a quarter of the storage free keeps everything flowing.',
      },
      {
        title: 'Wipe before you hand over',
        text: 'Officeworks will take old phones, tablets, laptops and even TVs for recycling — brilliant. But first: sign out of accounts and do a factory reset, so our photos and logins do not leave with the device.',
      },
      {
        title: 'The quiz proved it — we are retaining this',
        text: 'The Term 4 quiz showed the group remembering what we have covered together. A little cognitive load, worked through side by side, is exactly how confidence sticks.',
      },
      {
        title: 'Watch the meter without squinting',
        text: 'PowerPal is a free app that pairs with a home smart electricity meter and shows usage in plain, friendly charts — handy for spotting what is quietly costing us.',
      },
    ],
    faq: [
      {
        q: 'What is the difference between a pension card and a seniors card?',
        a: 'The Pensioner Concession Card comes from Centrelink and is based on income — it brings the bigger discounts, including on medicines. The Seniors Card is simply for being over 60 (or pension age) and gives discounts on things like transport and local businesses. Many of us qualify for one, the other, or both.',
      },
      {
        q: 'Should I pay with PayPal or BPAY?',
        a: 'They solve different problems. PayPal hides your card details from online shops and adds buyer protection — great for eBay and unfamiliar stores. BPAY pays bills straight from your bank using the biller code on the bill — simple and direct for utilities and council bills.',
      },
      {
        q: 'What is an eScript, exactly?',
        a: 'Instead of a paper prescription, the doctor sends a digital token — a QR code by SMS or email. The pharmacist scans it and the medicine is dispensed. Nothing physical to lose, and repeats live on your phone.',
      },
    ],
    resources: [],
    status: 'recap',
  },
  {
    id: 't4w4',
    term: 'Term 4 2026',
    week: 4,
    dateLabel: 'Friday 30 October 2026',
    title: 'How Our Phones Talk to Us — UI, UX & Quick Settings',
    tagline:
      'A safari into the look and feel of Android: what “UI” and “UX” mean in plain words, the quick settings panel hiding two swipes away, and the tap-versus-tap-and-hold secret that unlocks menus everywhere. Plus sharing the phone’s internet with a hotspot — and plenty of phone-upgrade questions.',
    topics: [
      'UI and UX, in plain words — how a screen looks versus how it feels to use',
      'Quick Settings: the control panel behind two swipes',
      'Tap vs tap-and-hold — the modern “right-click”',
      'Tooltips and hidden menus: how modern apps share their secrets',
      'Turning the phone into a Wi-Fi hotspot',
      'Phone upgrades: the questions the group asked',
    ],
    discussion: [
      'Who already knew a tap-and-hold opens extra menus — and who learned it today?',
      'What else might hide behind a long press? Let’s go hunting on Friday.',
      'The settings safari continues next week — which of the eight areas do we open first?',
      'What do we want to know before upgrading a phone?',
    ],
    walkthroughs: [
      {
        title: 'Quick Settings: the panel behind two swipes',
        intro:
          'The perfect example of UI (how it looks) meeting UX (how it feels). Two swipes and the phone’s most-used switches are at our fingertips.',
        steps: [
          { title: 'Swipe down once', detail: 'Notifications appear — the phone’s way of tapping us on the shoulder.' },
          { title: 'Swipe down twice', detail: 'The full quick settings panel opens: Wi-Fi, Bluetooth, torch, hotspot and friends.' },
          { title: 'Tap a tile', detail: 'A tap switches something on or off — Wi-Fi, for example.' },
          { title: 'Tap-and-hold a tile', detail: 'This is the trick we learned: holding a tile jumps straight to that setting’s full page. Try it on Wi-Fi or Bluetooth.' },
          { title: 'Make it yours', detail: 'Tap the pencil (edit) icon to rearrange the tiles so your favourites sit on top. The panel should fit your hand, not the other way around.' },
        ],
      },
      {
        title: 'Turn your phone into a Wi-Fi hotspot',
        intro:
          'Share the phone’s mobile internet with a laptop or tablet — brilliant when the home internet is having a nap. The hotspot switch lives right there in quick settings.',
        steps: [
          { title: 'Open quick settings', detail: 'Swipe down twice from the top of the screen.' },
          { title: 'Find the Hotspot tile', detail: 'Tap-and-hold the Hotspot tile to open its settings. (No tile? Go to Settings → Network & internet → Hotspot & tethering → Wi-Fi hotspot.)' },
          { title: 'Turn it on and check the name & password', detail: 'The phone shows its network name and a password. You can change them here if you like.' },
          { title: 'Join from the laptop', detail: 'On the laptop, connect to Wi-Fi as usual and pick the phone’s network name. Enter the password when asked.' },
          { title: 'Mind the data and the battery', detail: 'The laptop uses your mobile data, so keep an eye on it if your plan is small — and turn the hotspot off when you are done.' },
        ],
      },
    ],
    lessons: [
      {
        title: 'Tap-and-hold is the new right-click',
        text: 'Modern phones hide their extra options behind a gentle long press — that is how menus, tooltips and shortcuts appear. You cannot break anything by holding a second longer, so it is always worth a try.',
      },
      {
        title: 'The devices changed, not us',
        text: 'Feeling “stuck in the old ways” is not a personal failing — the rules of phones and apps changed underneath us, and nobody handed us the new manual. One new gesture a week is plenty. That is exactly what Fridays are for.',
      },
      {
        title: 'Quick Settings is mission control',
        text: 'Two swipes from the top of any screen, and the phone’s most-used switches are there — and we can rearrange the tiles so our favourites sit on top. Small panel, big sense of control.',
      },
    ],
    faq: [
      {
        q: 'What is the difference between a tap and a tap-and-hold?',
        a: 'A tap selects or opens something. Holding your finger for about a second is the modern “right-click” — it reveals extra options, menus and tooltips. Try it on any quick settings tile and see where it takes you.',
      },
      {
        q: 'How do I know if a button has a hidden menu?',
        a: 'Look for three dots, a small arrow, or a dimmed label — or simply try a gentle long press. Nothing breaks from holding, and a tooltip will usually appear telling you what is possible.',
      },
      {
        q: 'Is it time to upgrade my phone?',
        a: 'Consider it when the security updates have stopped, the battery struggles to last the day, or it can no longer run the apps you rely on. Our Phone guide page (top menu) lays out the budget, mid-range and flagship options — and we can set a new phone up together on a Friday.',
      },
    ],
    resources: [
      { label: 'Android Help — official guides from Google', url: 'https://support.google.com/android', kind: 'link' },
    ],
    status: 'recap',
  },
  {
    id: 't4w3',
    term: 'Term 4 2026',
    week: 3,
    dateLabel: 'Friday 23 October 2026',
    title: 'Passwords, MFA & Moving Files Between Apps',
    tagline:
      'How a small hiccup passing the slides around became one of our best lessons: moving a PDF from WhatsApp to email and Google Drive, making strong passwords, and ticking off our Security tasks.',
    topics: [
      'Sharing files between apps: WhatsApp → email → Google Drive',
      'Backing up our files to the ATLGroup Drive folder',
      'What makes a password strong — with passwordmonster.com',
      'Security tasks: two of three now complete',
      'Captchas: why sites ask us to tick the box',
    ],
    discussion: [
      'What went wrong when we passed the slides around on WhatsApp?',
      'Which is easier: sending a file to yourself, or saving it straight to Drive?',
      'Where should the group keep session files so everyone can find them?',
    ],
    walkthroughs: [
      {
        title: 'Send a PDF from WhatsApp to your own email',
        intro:
          'Handy when you want the file on your laptop and it is sitting in a WhatsApp chat on your phone.',
        steps: [
          { title: 'Open the chat', detail: 'In WhatsApp, open the conversation that has the PDF.' },
          { title: 'Tap the file', detail: 'Tap the PDF so it opens full screen.' },
          { title: 'Tap the three dots', detail: 'Top-right corner — then choose Share (or Send).' },
          { title: 'Pick your email app', detail: 'Choose Gmail. The file is attached to a new email automatically.' },
          { title: 'Address it to yourself', detail: 'Type your own email address, add a subject like "Week 2 slides", and tap Send.' },
          { title: 'Open it on your laptop', detail: 'On the laptop, open your email, find the message, and download the attachment. The file has travelled from one app to another — nicely done.' },
        ],
      },
      {
        title: 'Save a WhatsApp PDF straight into the ATLGroup Drive folder',
        intro:
          'The better long-term home for our files: one original copy in the shared folder, instead of copies buried in chats. This doubles as a backup.',
        steps: [
          { title: 'Open the PDF in WhatsApp', detail: 'Tap the file in the chat so it opens full screen.' },
          { title: 'Tap Share', detail: 'Three dots → Share, just like before.' },
          { title: 'Choose Drive', detail: 'Pick the Google Drive icon from the share sheet.' },
          { title: 'Sign in if asked', detail: 'Use your Google account — the same one you use for Gmail.' },
          { title: 'Pick the ATLGroup folder', detail: 'Browse to My Drive → the ATLGroup folder and tap Save.' },
          { title: 'Check on the laptop', detail: 'Open drive.google.com in the browser — the file is there for everyone, and it is safely backed up.' },
        ],
      },
      {
        title: 'Upload a file to the ATLGroup folder from your laptop',
        intro:
          'For when the file is already on the laptop — the same move as our Drive workout, worth practising until it is boring.',
        steps: [
          { title: 'Open Google Drive in the browser', detail: 'Go to drive.google.com and sign in.' },
          { title: 'Open the ATLGroup folder', detail: 'Double-click our shared folder.' },
          { title: 'Click New → File upload', detail: 'The New button is top-left.' },
          { title: 'Choose the file', detail: 'Find the PDF in your Downloads folder and click Open.' },
          { title: 'Watch it upload', detail: 'A little progress circle appears. When it finishes, the file is shared with the whole group.' },
        ],
      },
    ],
    lessons: [
      {
        title: 'A hiccup is a lesson in disguise',
        text: 'Passing the slides around on WhatsApp got confusing — and turned into the group learning three different ways to move a file between apps. Every snag we hit on a Friday is future curriculum.',
      },
      {
        title: 'WhatsApp is for chatting, Drive is for keeping',
        text: 'Files sent through chats get buried, compressed and lost. The ATLGroup Drive folder is our library: one original copy, findable by everyone, and backed up.',
      },
      {
        title: 'Test the pattern, never the real password',
        text: 'passwordmonster.com shows how quickly a password falls — try a made-up one with the same style as yours. Never type your actual password into any website, even a checker.',
      },
      {
        title: 'Every layer is a hurdle for scammers',
        text: 'We completed two of our three Security tasks. Each extra step — a strong password, a second-factor code, even ticking a captcha box — makes it harder for anyone to pretend to be us.',
      },
    ],
    faq: [
      {
        q: 'Why not just keep sending files through WhatsApp?',
        a: 'Because chats bury files — scrolling back to find a PDF from three weeks ago is painful, and copies can be compressed. The Drive folder keeps one original that everyone can find.',
      },
      {
        q: 'Is it safe to type a password into passwordmonster.com?',
        a: 'Only ever test a made-up password with the same pattern as yours. Never type your real password into any website — a checker is for learning what makes passwords strong.',
      },
      {
        q: 'What is the captcha actually checking?',
        a: 'That you are human. Tick the box (and pick the traffic lights when asked) and you prove to the website it is dealing with a person, not an automated bot.',
      },
    ],
    resources: [
      { label: 'Session slides: Passwords & MFA (PDF)', url: DRIVE.passwordsMFA, kind: 'pdf' },
      { label: 'Password Monster — password strength checker', url: 'https://www.passwordmonster.com/', kind: 'link' },
      { label: 'ATLGroup Google Drive folder', url: DRIVE.groupFolder, kind: 'folder' },
    ],
    status: 'recap',
  },
  {
    id: 't4w2',
    term: 'Term 4 2026',
    week: 2,
    dateLabel: 'Friday 16 October 2026',
    title: 'What Is the Point of Information Technology?',
    tagline:
      'Our big idea for the term: IT is about creating, processing, storing and transmitting information — and we prove it with one grand Google Drive exercise.',
    topics: [
      'What information technology actually means',
      'The four jobs of IT: create, process, store, transmit',
      'A full Google Drive workout: from download to share',
      'Wrap-up discussion: how one file touches all four jobs',
    ],
    discussion: [
      'Where does a file "live" when we say it is in the cloud?',
      'What is the difference between storing and transmitting?',
      'When would you share a file by email, and when by link?',
    ],
    walkthroughs: [
      {
        title: 'The Great Google Drive Workout',
        intro:
          'Follow these steps on the session laptop or your own device. Take it slowly — there is no rush, and celebrating at the end is a required step!',
        steps: [
          { title: 'Download a file', detail: 'Save any file from the internet. It usually lands in your Downloads folder.' },
          { title: 'Find it in Downloads', detail: 'Open the Files app and look in Downloads so you know where things go.' },
          { title: 'Move it into the ATLGroup folder', detail: 'In Google Drive, move the file into our shared ATLGroup folder.' },
          { title: 'Create a new folder', detail: 'Make a brand-new folder inside the ATLGroup folder and give it a clear name.' },
          { title: 'Move the file again', detail: 'Move your downloaded file into the new folder.' },
          { title: 'Send it as an email attachment', detail: 'Compose an email and attach the file — that is transmitting.' },
          { title: 'Share it with a Drive link', detail: 'Right-click the file, choose Share, and copy a link for a friend.' },
          { title: 'Delete the file', detail: 'Move the file to the Trash.' },
          { title: 'Empty the Trash', detail: 'Go into Trash and empty it so the file is truly gone.' },
          { title: 'Celebrate!', detail: 'You just created, processed, stored and transmitted information. Well done!' },
        ],
      },
    ],
    lessons: [
      {
        title: 'One exercise, the whole of IT',
        text: 'Downloading, moving, attaching, sharing and deleting one small file touches every part of information technology. Nothing we do on a device is ever "just one thing".',
      },
    ],
    faq: [
      {
        q: 'If I delete it, is it gone forever?',
        a: 'It goes to the Trash first; that’s why step 9 (emptying the Trash) is separate — it gives you a safety net.',
      },
      {
        q: 'What’s the difference between attaching and a link?',
        a: 'An attachment sends a copy to one person; a link lets many people view the same original file.',
      },
      {
        q: 'Why do I need folders at all?',
        a: 'Same reason as a filing cabinet at home — so you can find things again.',
      },
    ],
    resources: [
      { label: 'Session handout: What is the Point of IT?', url: DRIVE.pointOfIT, kind: 'pdf' },
      { label: 'ATLGroup Google Drive folder', url: DRIVE.groupFolder, kind: 'folder' },
    ],
    status: 'recap',
  },
  {
    id: 't4w1',
    term: 'Term 4 2026',
    week: 1,
    dateLabel: 'Friday 9 October 2026',
    title: 'Welcome Back — Term 4 Kick-off',
    tagline: 'First session of Term 4. Recap to be added after the session notes are filed.',
    topics: [],
    walkthroughs: [],
    lessons: [],
    resources: [],
    status: 'awaiting-recap',
  },
  {
    id: 't3w4',
    term: 'Term 3 2026',
    week: 4,
    dateLabel: 'Friday 11 September 2026',
    title: 'Tech Then & Now — 25 Years of Change',
    tagline:
      'A look back from 2001 to 2026: how our daily technology, our connections, and even our health have been shaped by the digital age.',
    topics: [
      'Recap of Weeks 2 & 3, and follow-up questions',
      'Tech news and seniors news — the sites we trust',
      'Open discussion: how technology has changed over 25 years',
    ],
    discussion: [
      'Have we grown more comfortable using our devices?',
      'Do we feel we can solve our own — or help others with — Android issues?',
      'Are we more or less connected to friends, family and the community than 25 years ago?',
      'Have we seen an improvement in our health and well-being thanks to technology?',
    ],
    walkthroughs: [],
    lessons: [
      {
        title: 'Our news sources are worth sharing',
        text: 'Everyone has websites they trust. Swapping our favourites is one of the easiest ways the group helps each other stay informed.',
      },
    ],
    faq: [
      {
        q: 'Is it too late for me to get comfortable with all this?',
        a: 'Everyone in the group has felt that at some point. Comfort comes from repetition, not talent — that’s why we recap each week.',
      },
      {
        q: 'Are the websites I use every day keeping my details safe?',
        a: 'The big banks and government sites invest heavily in security. The weak point is usually a reused password or a scam message — which is exactly what we practise on Fridays.',
      },
      {
        q: 'Should I be worried about AI?',
        a: 'Like any tool, it helps or harms depending on how it’s used. Our AI sessions this term are about staying informed and in control.',
      },
    ],
    resources: [
      { label: 'Week 4 meeting agenda', url: DRIVE.week4Agenda, kind: 'pdf' },
    ],
    status: 'recap',
  },
  {
    id: 't3w3',
    term: 'Term 3 2026',
    week: 3,
    dateLabel: 'Friday 4 September 2026',
    title: 'Passwords, Cloud Storage & Shopping Safely',
    tagline:
      'From strong passwords to prepaid cards — how to lock down our accounts and keep our money safe online.',
    topics: [
      'What makes a strong password',
      'Password managers — and why a notebook is still okay',
      'Where our logins are saved (Google account settings)',
      'Cloud storage vs local storage (15 GB free from Google)',
      'The Brave browser: ads, blocking and built-in passwords',
      'Safe online purchases: separate accounts and prepaid cards',
      'Multi-factor authentication (MFA / 2FA)',
      'Why unsupported devices are a security risk',
    ],
    walkthroughs: [
      {
        title: 'Check which passwords Google has saved',
        intro: 'A quick audit so we know exactly what is stored on our device.',
        steps: [
          { title: 'Open Settings', detail: 'Tap the Settings app (the gear icon).' },
          { title: 'Tap Google', detail: 'Scroll down and tap Google, then Manage your Google Account.' },
          { title: 'Open the Security tab', detail: 'Swipe across to Security at the top.' },
          { title: 'Tap Password Manager', detail: 'Here is the full list. You can view, update or remove any saved password.' },
          { title: 'Remove anything old', detail: 'If you no longer use a site, delete its entry. Tidy is safe.' },
        ],
      },
      {
        title: 'Turn on 2-step verification',
        intro: 'One extra step at sign-in makes it dramatically harder for anyone else to get in.',
        steps: [
          { title: 'Go to your Google Account', detail: 'Settings → Google → Manage your Google Account.' },
          { title: 'Open Security', detail: 'Tap the Security tab, then 2-Step Verification.' },
          { title: 'Tap Get Started', detail: 'Follow the prompts and confirm it is really you.' },
          { title: 'Choose how to verify', detail: 'A text message code is the simplest. Google Authenticator is even stronger — we will demo it in a future session.' },
          { title: 'Test it', detail: 'Sign out and back in once so the extra step feels familiar, not frightening.' },
        ],
      },
    ],
    lessons: [
      {
        title: 'A strong password is a long password',
        text: 'A passphrase like "birdtreerose85$" mixes random words with numbers and symbols — a computer would need decades to guess it. Length beats cleverness.',
      },
      {
        title: 'Old devices stop receiving security updates',
        text: 'Once a phone or tablet is unsupported, new holes are never patched. Upgrading is not about having the latest toy — it is our first line of defence.',
      },
      {
        title: 'A physical notebook is not "wrong"',
        text: 'Some of us feel safer writing passwords in a notebook kept at home. That is a valid choice — the goal is strong, unique passwords, however you store them.',
      },
      {
        title: 'Separate the shopping money',
        text: 'Using a separate account — or a prepaid card from the supermarket — for online purchases means only ever risking small amounts.',
      },
    ],
    faq: [
      {
        q: 'What happens if I forget my one master password?',
        a: 'That’s the one password you must never lose — most of us keep it written down at home. Recovery is possible but slow, so a written copy in a safe place beats a simple password.',
      },
      {
        q: 'If I delete a photo from my phone, is it gone from the cloud too?',
        a: 'Usually yes — when backup is on, the phone and the cloud stay in sync, so deleting in one place deletes in both. Always check the bin before emptying it.',
      },
      {
        q: 'Is a text-message code good enough for 2FA?',
        a: 'Much better than no second step at all. It’s not perfect, which is why the Google Authenticator app is the stronger option — we’ll set it up together in a future session.',
      },
      {
        q: 'Why not just use one good password everywhere?',
        a: 'Because when one site has a leak — and sites do — every account with that password is at risk. Unique passwords contain the damage to one place.',
      },
    ],
    resources: [],
    status: 'recap',
  },
  {
    id: 't3w1',
    term: 'Term 3 2026',
    week: 1,
    dateLabel: 'Friday 21 August 2026',
    title: 'First Session: Our Devices & the Essentials',
    tagline:
      'Where it all began — the apps and services we rely on every day, from the weather to WhatsApp, and the ground rules that guide our group.',
    topics: [
      'Cloud drives — what they are and why they matter',
      'eBooks — reading on a tablet',
      'Scams — how to recognise them',
      'Google Maps — finding our way',
      'WhatsApp — staying in touch',
      'BOM weather app',
      'Banking apps',
      'Password managers & Google Authenticator',
    ],
    walkthroughs: [
      {
        title: 'Check the weather with the BOM app',
        intro: 'The Bureau of Meteorology app is free, ad-free and more accurate than most.',
        steps: [
          { title: 'Open the Play Store', detail: 'Tap the Play Store icon on your home screen.' },
          { title: 'Search for "BOM Weather"', detail: 'Look for the Bureau of Meteorology — the official one.' },
          { title: 'Install it', detail: 'Tap Install and wait a moment.' },
          { title: 'Open it and allow location', detail: 'The app shows your local forecast and radar straight away.' },
          { title: 'Try the radar', detail: 'Tap the map tab to see rain moving in real time. Great for planning a walk!' },
        ],
      },
      {
        title: 'The 30-second scam check',
        intro: 'Before tapping any link or opening any attachment, run this quick check.',
        steps: [
          { title: 'Who sent it?', detail: 'A message from an unknown number or address is the first warning sign.' },
          { title: 'Is it pushing urgency?', detail: '"Act now or lose access!" — pressure is the oldest trick in the book.' },
          { title: 'Does it ask for details or money?', detail: 'Banks and government services never ask for passwords or payment by text or email.' },
          { title: 'When in doubt, do nothing', detail: 'Close the message. Ask the group on Friday — that is what we are here for.' },
        ],
      },
    ],
    lessons: [
      {
        title: 'Our ground rules',
        text: 'Two things define this group: independence to solve our own tech issues, and calmness when using our devices. Nobody rushes, nobody is judged.',
      },
      {
        title: 'Which devices still get updates',
        text: 'In Term 3 we checked the devices in the group: the S24 Ultra, A26 and A55 are still receiving security updates from their maker. The A50, A51, A52 and Galaxy S20/S21 are not — worth knowing when planning an upgrade.',
      },
    ],
    faq: [
      {
        q: 'If Google saves my passwords, can someone at Google see them?',
        a: 'Your saved passwords are locked to your account and stored encrypted — you need your phone\'s PIN or fingerprint to view them. Even so, never save your banking password anywhere except your head or a notebook at home.',
      },
      {
        q: 'How do I know if a WhatsApp message is a scam?',
        a: 'Treat any unexpected message about money, codes or links like a stranger at the door — verify by calling the person on a number you already have. When in doubt, do nothing and bring it to Friday.',
      },
      {
        q: 'Does the BOM weather app cost anything?',
        a: 'No — the Bureau of Meteorology app is free, with no ads. If an app store shows a paid "BOM weather" app, that is not the official one.',
      },
    ],
    resources: [
      { label: 'Google Drive demo notes (Term 3)', url: DRIVE.googleDriveDemo, kind: 'pdf' },
    ],
    status: 'recap',
  },
]

// Standalone lessons from our Friday discussions — shared anonymously.
export const sharedLessons: Lesson[] = [
  {
    title: '“Centrelink” texts are a favourite trick',
    text: 'Another member received a message pretending to be from Centrelink, asking to confirm details or risk a payment being stopped. Services Australia never asks for personal details, logins or payment by SMS or email. If a message claims to be from Centrelink or Medicare, open the myGov app yourself or call the number from the official website — never the one in the message.',
  },
  {
    title: 'You never owe a website your email',
    text: 'Pop-ups asking for your email “to continue”, or offering a discount in exchange for it, are almost never mandatory. Look for the small “No thanks” or the X in the corner and simply click away. Every address we hand out is another door for scammers — the smaller our online footprint, the less there is to steal.',
  },
  {
    title: 'Attachments can carry viruses — even PDFs',
    text: 'A scam email arrived with a PDF attachment, and one of us very nearly opened it. The antivirus scanner caught it just in time — phew! The lesson: if an email is unexpected, do not open the file. Your scanner is a safety net, not a guarantee.',
  },
  {
    title: 'AI is a helper, not a ghostwriter',
    text: 'Universities now check assignments for AI-written work — a grandchild of one of our members learned that the hard way. A good conversation to have with the young ones: use AI to understand and learn, never to answer for you.',
  },
  {
    title: 'Scammers do not care how careful you are — until you are',
    text: 'Every scam we spot together makes the whole group safer. If something feels off, mention it on Friday. Chances are someone else got the same message.',
  },
]

export const programInfo = {
  regular: {
    name: 'Advanced Androids (ATLGroup)',
    day: 'Fridays, 9:30 – 11:00 am',
    dates: '9 October – 11 December 2026',
    sessions: '10 sessions',
    fee: '$75 for the term',
    note: 'Session fee includes morning tea. Bring your own Android phone or tablet.',
  },
  events: [
    {
      date: 'Fri 9 Oct, 12:15 – 1:15 pm',
      title: 'Safe Seniors — Police information session',
      detail: 'Safety at home and out and about. Free, part of Seniors Week.',
    },
    {
      date: 'Tue 13 Oct, 10 am – 1 pm',
      title: 'Introduction to AI',
      detail: 'A friendly first look at artificial intelligence. Free.',
    },
    {
      date: 'Tue 20 & 27 Oct, 10 am – 12 pm',
      title: 'Using AI',
      detail: 'Two hands-on follow-up sessions. $5 per session.',
    },
    {
      date: 'Thu 29 Oct, 9:30 am – 12:30 pm',
      title: 'Selling & Buying Online',
      detail: 'Free session — bring your own device.',
    },
    {
      date: 'Sat 14 Nov, 10 am – 3 pm',
      title: 'Artful Connections — Art & Craft Exhibition',
      detail: 'Craft stalls, Devonshire tea and much more.',
    },
  ],
  termOutline: {
    bigIdea: 'Fostering social interactions within a technology-based environment.',
    guidingQuestion:
      'How does technology affect the day-to-day lives of senior citizens in Australia in the 2020s and beyond?',
    goals: [
      'Explore what we can learn from countries and cultures that are more progressive with technology.',
      'Discuss our triumphs, worries, and joys while using technology.',
      'Identify ways technology can assist and promote wellness in later stages of life.',
      'Consider how our wisdom can help inform the younger generation as society’s technologies change.',
    ],
  },
  resources: [
    { label: 'Term 4 2026 program (full centre program)', url: DRIVE.term4Program, kind: 'pdf' as const },
    { label: 'ATLGroup Term 4 program outline', url: DRIVE.term4Outline, kind: 'doc' as const },
    { label: 'Slides: What is AI?', url: DRIVE.whatIsAISlides, kind: 'slides' as const },
    { label: 'Slides: Machine Learning & Day-to-Day AI Tools', url: DRIVE.aiToolsSlides, kind: 'slides' as const },
    { label: 'ATLGroup Google Drive folder', url: DRIVE.groupFolder, kind: 'folder' as const },
  ],
}
