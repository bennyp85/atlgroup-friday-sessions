import { DRIVE, sessions } from './sessions'

export type TaskCategoryId =
  | 'gmail-messages'
  | 'passwords-safety'
  | 'files-photos-drive'
  | 'apps-updates'
  | 'settings-storage'
  | 'phone-computer'

export interface TaskCategory {
  id: TaskCategoryId
  label: string
  shortLabel: string
  description: string
}

export interface GuideStep {
  title: string
  detail: string
}

export interface Guide {
  slug: string
  category: TaskCategoryId
  title: string
  summary: string
  beforeYouStart: string
  steps: GuideStep[]
  tip?: string
  warning?: string
  sourceLabel: string
  sessionId?: string
  sourceUrl?: string
  legacyRoute?: string
}

export const taskCategories: TaskCategory[] = [
  {
    id: 'gmail-messages',
    label: 'Gmail & Messages',
    shortLabel: 'Gmail',
    description: 'Send emails, attach photos, stop junk mail, and clear voicemail.',
  },
  {
    id: 'passwords-safety',
    label: 'Passwords & Safety',
    shortLabel: 'Safety',
    description: 'Check saved passwords, add 2-step verification, and spot scams.',
  },
  {
    id: 'files-photos-drive',
    label: 'Files, Photos & Drive',
    shortLabel: 'Files & Photos',
    description: 'Recover deleted files, save PDFs, take screenshots, and share folders.',
  },
  {
    id: 'apps-updates',
    label: 'Apps & Updates',
    shortLabel: 'Apps',
    description: 'Update apps, clear app cache when an app freezes, and use Google Lens.',
  },
  {
    id: 'settings-storage',
    label: 'Phone Settings & Storage',
    shortLabel: 'Settings',
    description: 'Use Quick Settings, check storage space, Bluetooth, vibrate, and hotspot.',
  },
  {
    id: 'phone-computer',
    label: 'Phone & Computer',
    shortLabel: 'Computer & AI',
    description: 'Link your Android phone to Windows 11, or solve problems with an AI search.',
  },
]

export const guides: Guide[] = [
  // --- Gmail & Messages ---
  {
    slug: 'attach-photo-or-file-in-gmail',
    category: 'gmail-messages',
    title: 'Attach a photo or file in Gmail',
    summary: 'Send a picture or document from your phone or tablet inside an email.',
    beforeYouStart:
      'Start on your phone or tablet home screen. Know the email address of the person you are writing to.',
    steps: [
      {
        title: 'Open the Gmail app',
        detail: 'Find the Gmail icon (the colourful M envelope) on your home screen and tap it.',
      },
      {
        title: 'Tap Compose',
        detail: 'Tap the Compose button (the pencil icon in the bottom-right corner) to start a new email.',
      },
      {
        title: 'Write who it is for and a subject',
        detail: 'Tap the To box and type the email address. Tap Subject and write a few words about what you are sending.',
      },
      {
        title: 'Tap the paperclip icon',
        detail: 'Look along the top of the screen and tap the paperclip icon, then tap Attach file.',
      },
      {
        title: 'Choose Photos or Files',
        detail: 'Pick Photos (or Gallery / Images) for a picture, or Files / Downloads for a document, then tap the item you want.',
      },
      {
        title: 'Tap Send',
        detail: 'Once you see the file name attached inside your email, tap the paper-plane icon in the top-right corner to send it.',
      },
    ],
    tip: 'Make sure the file appears inside your message before tapping Send.',
    sourceLabel: 'Term 4 handout: Gmail & Apps (PDF)',
    sourceUrl: DRIVE.gmailAndApps,
  },
  {
    slug: 'unsubscribe-from-junk-mail',
    category: 'gmail-messages',
    title: 'Unsubscribe from unwanted emails',
    summary: 'Stop newsletters and store offers from filling up your inbox.',
    beforeYouStart:
      'Start in your Gmail inbox. Only use Unsubscribe on real shops or newsletters you recognise — if an email looks like a scam, delete it instead.',
    steps: [
      {
        title: 'Open the unwanted email',
        detail: 'In Gmail, tap the newsletter or store email you no longer want to receive.',
      },
      {
        title: 'Scroll to the very bottom',
        detail: 'Slide your finger up the screen to scroll all the way down past the pictures and fine print.',
      },
      {
        title: 'Tap Unsubscribe',
        detail: 'Look for the word Unsubscribe (usually a small underlined link near the bottom) and tap it.',
      },
      {
        title: 'Tap Confirm',
        detail: 'A short page or box will ask if you are sure. Tap Unsubscribe or Confirm to finish.',
      },
    ],
    tip: 'This works for newsletters, store offers and bulk emails — the Unsubscribe link is nearly always at the very bottom.',
    sourceLabel: 'Term 4 handout: Gmail & Apps (PDF)',
    sourceUrl: DRIVE.gmailAndApps,
  },
  {
    slug: 'tidy-gmail-with-stars-and-labels',
    category: 'gmail-messages',
    title: 'Tidy your Gmail with Stars and Labels',
    summary: 'Find important emails faster using Stars and Labels (Gmail’s folders).',
    beforeYouStart:
      'Start on your home screen and open the Gmail app. New emails always land in your Inbox first.',
    steps: [
      {
        title: 'Open Gmail and view your Inbox',
        detail: 'Tap the Gmail app. The main list you see is your Inbox, where new emails arrive.',
      },
      {
        title: 'Tap the star on important emails',
        detail: 'Tap the small star outline next to an email you want to keep handy. It turns gold or yellow so you can spot it easily.',
      },
      {
        title: 'Open the side menu',
        detail: 'Tap the three horizontal lines (☰) in the top-left corner of Gmail to open the side menu.',
      },
      {
        title: 'Open Starred or Labels',
        detail: 'Tap Starred to see every email you starred, or scroll down in that menu to open your Labels (which work just like folders).',
      },
    ],
    tip: 'In Gmail, Labels act like folders — one email can have a label without disappearing from your account.',
    sourceLabel: 'Term 4 handout: Gmail & Apps (PDF)',
    sourceUrl: DRIVE.gmailAndApps,
  },
  {
    slug: 'clear-full-voicemail-message-bank',
    category: 'gmail-messages',
    title: 'Clear a full voicemail message bank',
    summary: 'Delete old voicemails so friends and doctors can leave messages again.',
    beforeYouStart:
      'Start on your phone’s home screen. Have a pen handy if you need to check your carrier’s voicemail number.',
    steps: [
      {
        title: 'Find your carrier’s voicemail number',
        detail: 'Check your mobile provider’s app or website — commonly 101 for Telstra, 321 for Optus, and 121 for Vodafone.',
      },
      {
        title: 'Open the Phone app and dial it',
        detail: 'Tap the Phone icon on your home screen, tap Keypad, type the voicemail number, and tap the green Call button.',
      },
      {
        title: 'Enter your PIN if asked',
        detail: 'Type your voicemail PIN on the keypad if prompted. If you set it up long ago and forgot it, your carrier can reset it.',
      },
      {
        title: 'Listen and delete one by one',
        detail: 'Follow the voice prompts — usually pressing 3 or 7 deletes each message. Most carriers still ask you to clear them one at a time.',
      },
      {
        title: 'Hang up and test',
        detail: 'Tap the red Hang Up button, then ask a friend to leave a quick test message to prove your message bank has space again.',
      },
    ],
    sourceLabel: 'Term 4 Week 5 (13 Nov)',
    sessionId: 't4w5',
  },

  // --- Passwords & Safety ---
  {
    slug: 'pause-before-tapping-popup',
    category: 'passwords-safety',
    title: 'What to do when a sudden pop-up appears',
    summary: 'Stay calm and non-reactive when an unfamiliar alert or warning pops up.',
    beforeYouStart:
      'You can use these steps on any phone, tablet or computer whenever something unexpected jumps onto your screen.',
    steps: [
      {
        title: 'Stop and take a calm breath',
        detail: 'Do not tap any button right away, especially if the message tries to rush or frighten you.',
      },
      {
        title: 'Scan the main heading calmly',
        detail: 'You do not have to read every word. Look at the main title and ask: did I just tap something that should open this?',
      },
      {
        title: 'Close it or ask before tapping',
        detail: 'If it feels sudden or suspicious, tap the X or Back button to close it — or leave it and ask someone you trust on Friday.',
      },
    ],
    tip: 'Being non-reactive is one of the best online safety habits. Taking one calm breath keeps you in control.',
    sourceLabel: 'Term 4 Week 6 (27 Nov)',
    sessionId: 't4w6',
    sourceUrl: DRIVE.techConfidenceSlides,
  },
  {
    slug: 'thirty-second-scam-check',
    category: 'passwords-safety',
    title: 'Run the 30-second scam check',
    summary: 'Four quick questions to ask before tapping a link or opening a file.',
    beforeYouStart:
      'Use this check whenever you receive an unexpected text message, WhatsApp message, email or phone call.',
    steps: [
      {
        title: 'Check who sent it',
        detail: 'Look at the sender’s phone number or email address. An unknown number or strange address is the first warning sign.',
      },
      {
        title: 'Check if it pushes urgency',
        detail: 'Messages saying “Act now or lose access!” try to make you rush. Pressure is the oldest trick in the book.',
      },
      {
        title: 'Check if it asks for details or money',
        detail: 'Banks, Centrelink, Medicare and government services never ask for passwords, logins or payment by text or email.',
      },
      {
        title: 'When in doubt, do nothing',
        detail: 'Close the message without tapping any links or files. To check for real, open the official app yourself or bring it to Friday.',
      },
    ],
    warning: 'Never open unexpected PDF or file attachments — even PDFs can carry viruses.',
    sourceLabel: 'Term 3 Week 1 (21 Aug)',
    sessionId: 't3w1',
  },
  {
    slug: 'check-saved-google-passwords',
    category: 'passwords-safety',
    title: 'Check which passwords Google has saved',
    summary: 'See every website login stored in your Google account and remove old ones.',
    beforeYouStart:
      'Start on your Android phone or tablet home screen. Make sure you know your phone’s PIN or fingerprint, as Google asks for it before showing passwords.',
    steps: [
      {
        title: 'Open Settings',
        detail: 'Find the Settings app (the gear icon) on your home screen or app list and tap it.',
      },
      {
        title: 'Tap Google',
        detail: 'Scroll down and tap Google, then tap Manage your Google Account.',
      },
      {
        title: 'Open the Security tab',
        detail: 'Near the top of the page, swipe across the tabs and tap Security.',
      },
      {
        title: 'Tap Password Manager',
        detail: 'Scroll down to Password Manager and tap it to see the full list of saved logins.',
      },
      {
        title: 'Remove anything old',
        detail: 'Tap any old site you no longer use, unlock with your phone PIN or fingerprint if asked, and tap Delete. Tidy is safe.',
      },
    ],
    tip: 'Never save your banking password in a browser — keep it in your head or in a safe notebook at home.',
    sourceLabel: 'Term 3 Week 3 (4 Sep)',
    sessionId: 't3w3',
  },
  {
    slug: 'turn-on-two-step-verification',
    category: 'passwords-safety',
    title: 'Turn on 2-step verification on your Google account',
    summary: 'Add a second lock at sign-in so a stolen password alone is not enough.',
    beforeYouStart:
      'Start on your Android phone or tablet home screen. Keep your phone beside you so you can receive a verification prompt or text code.',
    steps: [
      {
        title: 'Open your Google Account',
        detail: 'Open Settings (the gear icon), scroll down and tap Google, then tap Manage your Google Account.',
      },
      {
        title: 'Open the Security tab',
        detail: 'Swipe across the tabs near the top and tap Security, then tap 2-Step Verification.',
      },
      {
        title: 'Tap Get Started',
        detail: 'Read the short intro and tap Get Started, then follow the prompts to confirm it is really you.',
      },
      {
        title: 'Choose how to verify',
        detail: 'Pick a prompt on your phone or a text-message code (the simplest option). Google Authenticator is even stronger.',
      },
      {
        title: 'Test it once',
        detail: 'Try signing in once so the extra step feels familiar, not frightening.',
      },
    ],
    sourceLabel: 'Term 3 Week 3 (4 Sep)',
    sessionId: 't3w3',
  },

  // --- Files, Photos & Drive ---
  {
    slug: 'recover-file-from-bin',
    category: 'files-photos-drive',
    title: 'Recover a deleted file from the Bin',
    summary: 'Bring back a photo or document you deleted by mistake within the last 30 days.',
    beforeYouStart:
      'Start on your phone or tablet home screen. Deleted files usually wait in the Bin (or Trash) for about 30 days before disappearing for good.',
    steps: [
      {
        title: 'Open Files or Google Drive',
        detail: 'Tap the Files app (folder icon) or the Google Drive app (colourful triangle) on your home screen.',
      },
      {
        title: 'Open the menu and tap Bin (or Trash)',
        detail: 'Tap the three horizontal lines (☰) in the top-left corner and choose Bin (on some phones it is called Trash).',
      },
      {
        title: 'Find your deleted file',
        detail: 'Scroll through the list until you see the file or photo you deleted.',
      },
      {
        title: 'Tap the three dots and choose Restore',
        detail: 'Tap the three dots next to the file (or tap and hold the file), then tap Restore. It moves right back to its original folder.',
      },
    ],
    tip: 'If you are not sure whether you deleted a file from your device or the cloud, check the Bin in both Files and Google Drive.',
    sourceLabel: 'Term 4 Week 6 (27 Nov)',
    sessionId: 't4w6',
    sourceUrl: DRIVE.notYourDeviceSlides,
  },
  {
    slug: 'whatsapp-pdf-to-email',
    category: 'files-photos-drive',
    title: 'Send a PDF from WhatsApp to your own email',
    summary: 'Move a document sitting in a WhatsApp chat onto your laptop using email.',
    beforeYouStart:
      'Start on your phone home screen. Know your own email address so you can send the file to yourself.',
    steps: [
      {
        title: 'Open WhatsApp and open the chat',
        detail: 'Tap the WhatsApp app (green speech bubble), then tap the conversation that has the PDF.',
      },
      {
        title: 'Tap the PDF file',
        detail: 'Tap the PDF in the chat so it opens full screen.',
      },
      {
        title: 'Tap the three dots and choose Share',
        detail: 'Tap the three dots in the top-right corner, then tap Share (or Send).',
      },
      {
        title: 'Pick Gmail',
        detail: 'Choose Gmail from the list of apps. A new email opens with the PDF already attached.',
      },
      {
        title: 'Address it to yourself and tap Send',
        detail: 'Type your own email address in the To box, add a clear Subject like “Session slides”, and tap the paper-plane Send icon.',
      },
      {
        title: 'Open it on your laptop',
        detail: 'On your laptop, open your email, open that message, and download the attachment.',
      },
    ],
    sourceLabel: 'Term 4 Week 3 (23 Oct)',
    sessionId: 't4w3',
  },
  {
    slug: 'whatsapp-pdf-to-drive',
    category: 'files-photos-drive',
    title: 'Save a WhatsApp PDF straight to Google Drive',
    summary: 'Store a shared document safely in Google Drive instead of losing it in chat messages.',
    beforeYouStart:
      'Start on your phone home screen. Make sure you are signed in with your Google account (the same one you use for Gmail).',
    steps: [
      {
        title: 'Open the PDF in WhatsApp',
        detail: 'Tap WhatsApp, open the chat, and tap the PDF file so it opens full screen.',
      },
      {
        title: 'Tap the three dots and choose Share',
        detail: 'Tap the three dots in the top-right corner, then tap Share.',
      },
      {
        title: 'Choose Google Drive',
        detail: 'Tap the Google Drive icon (colourful triangle) from the share choices.',
      },
      {
        title: 'Sign in if asked',
        detail: 'If it asks you to choose an account, pick your usual Google account.',
      },
      {
        title: 'Pick the folder and tap Save',
        detail: 'Tap the Folder box, browse to My Drive → the ATLGroup folder (or your own folder), and tap Save.',
      },
      {
        title: 'Check it on your laptop',
        detail: 'Open drive.google.com in your laptop’s web browser — the file is waiting there and safely backed up.',
      },
    ],
    tip: 'WhatsApp is for chatting; Google Drive is for keeping. One copy in Drive is easy for everyone to find.',
    sourceLabel: 'Term 4 Week 3 (23 Oct)',
    sessionId: 't4w3',
  },
  {
    slug: 'upload-file-from-laptop-to-drive',
    category: 'files-photos-drive',
    title: 'Upload a file from your laptop to Google Drive',
    summary: 'Put a PDF or photo from your computer’s Downloads folder into Google Drive.',
    beforeYouStart:
      'Start on your laptop with an internet connection. Open your web browser (Chrome, Edge, or Brave).',
    steps: [
      {
        title: 'Open Google Drive in the browser',
        detail: 'Go to drive.google.com and sign in with your Google account if asked.',
      },
      {
        title: 'Open the folder you want',
        detail: 'Double-click the ATLGroup folder (or whichever folder you want to save into).',
      },
      {
        title: 'Click New, then File upload',
        detail: 'Click the + New button in the top-left corner, then click File upload.',
      },
      {
        title: 'Choose the file from your laptop',
        detail: 'Open your Downloads (or Documents) folder, click the file once, and click Open.',
      },
      {
        title: 'Wait for the green tick',
        detail: 'A small progress circle appears in the bottom-right corner. Once it turns into a green tick, your file is saved in Drive.',
      },
    ],
    sourceLabel: 'Term 4 Week 3 (23 Oct)',
    sessionId: 't4w3',
  },
  {
    slug: 'share-drive-folder-to-whatsapp',
    category: 'files-photos-drive',
    title: 'Share a Google Drive folder with WhatsApp',
    summary: 'Send a link to a shared folder so group members can open the files inside.',
    beforeYouStart:
      'Start on your phone or tablet home screen. Make sure the files you want to share are already inside the Google Drive folder.',
    steps: [
      {
        title: 'Open Google Drive',
        detail: 'Tap the Google Drive icon (colourful triangle) on your home screen.',
      },
      {
        title: 'Find the folder',
        detail: 'Tap Files at the bottom right and scroll to the folder you want to share (for example, SCREENSHOTS).',
      },
      {
        title: 'Tap the three dots next to the folder',
        detail: 'Tap the three vertical dots beside the folder’s name, then tap Share (or Manage access / Copy link).',
      },
      {
        title: 'Copy the link or share directly',
        detail: 'Tap the link icon in the top-right corner to copy the link (check access is set to anyone with the link if needed).',
      },
      {
        title: 'Paste it into WhatsApp',
        detail: 'Open WhatsApp, open the group chat, tap and hold the message box, tap Paste, and tap the green Send button.',
      },
    ],
    sourceLabel: 'Term 4 Week 6 (27 Nov)',
    sessionId: 't4w6',
    sourceUrl: DRIVE.notYourDeviceSlides,
  },
  {
    slug: 'take-screenshot-and-save-to-drive',
    category: 'files-photos-drive',
    title: 'Take a screenshot and save it to Google Drive',
    summary: 'Capture what is on your screen and keep a copy in a Drive folder.',
    beforeYouStart:
      'Open the screen you want to capture before you begin. On most Android phones, pressing Volume Down + Power at the same time takes a screenshot.',
    steps: [
      {
        title: 'Finish the task on screen',
        detail: 'Get the screen showing the exact result you want to keep.',
      },
      {
        title: 'Take the screenshot',
        detail: 'Press the Volume Down and Power side buttons together for a brief moment until the screen flashes.',
      },
      {
        title: 'Open the Google Drive app',
        detail: 'Go to your home screen and tap the Google Drive app, then open the folder where you want to store it (such as SCREENSHOTS).',
      },
      {
        title: 'Tap the + button and Upload',
        detail: 'Tap the + (plus) button at the bottom right, tap Upload, and pick your new screenshot from Photos or Images.',
      },
    ],
    sourceLabel: 'Term 4 Week 6 (27 Nov)',
    sessionId: 't4w6',
    sourceUrl: DRIVE.notYourDeviceSlides,
  },
  {
    slug: 'great-google-drive-workout',
    category: 'files-photos-drive',
    title: 'The Great Google Drive Workout (from download to share)',
    summary: 'Practise all four jobs of IT — create, process, store and transmit — with one practice file.',
    beforeYouStart:
      'Use a laptop or tablet with Google Drive open. Use a harmless practice file, not something important.',
    steps: [
      {
        title: 'Download a file',
        detail: 'Save any practice file from the internet. It usually lands in your Downloads folder.',
      },
      {
        title: 'Find it in Downloads',
        detail: 'Open the Files app and look inside Downloads so you know where saved files go.',
      },
      {
        title: 'Move it into your Drive folder',
        detail: 'Open drive.google.com and upload or move the file into your practice folder (or the shared ATLGroup folder).',
      },
      {
        title: 'Create a new folder',
        detail: 'Click + New → New folder inside Drive and give it a clear name.',
      },
      {
        title: 'Move the file into the new folder',
        detail: 'Click the three dots on your practice file, choose Organise → Move, and place it inside the new folder.',
      },
      {
        title: 'Send it as an email attachment',
        detail: 'Open Gmail, click Compose, attach the file, and send it to yourself — that is transmitting.',
      },
      {
        title: 'Share it with a Drive link',
        detail: 'In Drive, click the three dots on the file, choose Share, and copy a link for a friend.',
      },
      {
        title: 'Delete the practice file',
        detail: 'Click the three dots on the file and choose Move to bin (or Trash).',
      },
      {
        title: 'Empty the Bin',
        detail: 'Open Bin (or Trash) in the left menu and empty it so the practice file is truly gone — then celebrate!',
      },
    ],
    sourceLabel: 'Term 4 Week 2 (16 Oct)',
    sessionId: 't4w2',
  },

  // --- Apps & Updates ---
  {
    slug: 'check-and-update-apps',
    category: 'apps-updates',
    title: 'Check and update your apps in the Play Store',
    summary: 'Keep your apps fresh, working smoothly, and protected with security fixes.',
    beforeYouStart:
      'Connect to Wi-Fi before updating apps, because updates can use a lot of mobile data.',
    steps: [
      {
        title: 'Open the Play Store',
        detail: 'From your home screen, tap the Google Play Store icon (the colourful sideways triangle).',
      },
      {
        title: 'Tap your profile picture',
        detail: 'Tap your round profile picture or initial in the top-right corner.',
      },
      {
        title: 'Tap Manage apps & device',
        detail: 'In the menu that opens, tap Manage apps & device.',
      },
      {
        title: 'Check for updates',
        detail: 'You will see either “Updates available” or “All apps up to date”. Tap Updates available if updates are waiting.',
      },
      {
        title: 'Tap Update all (or update one app)',
        detail: 'Tap Update all to refresh every app at once, or tap Update next to a single app you want to fix.',
      },
    ],
    tip: 'Use Wi-Fi when updating apps — updates can be large.',
    sourceLabel: 'Term 4 handout: Gmail & Apps (PDF)',
    sourceUrl: DRIVE.gmailAndApps,
  },
  {
    slug: 'clear-app-cache',
    category: 'apps-updates',
    title: 'Fix a frozen app by clearing its cache',
    summary: 'Clear built-up temporary files when an app like CommBank freezes or shows old information.',
    beforeYouStart:
      'Start on your phone or tablet home screen. Know the name of the app that is misbehaving.',
    steps: [
      {
        title: 'Open Settings',
        detail: 'Tap the Settings app (the gear icon) on your home screen.',
      },
      {
        title: 'Tap Apps',
        detail: 'Scroll down and tap Apps to see the list of apps on your device.',
      },
      {
        title: 'Tap the app that is freezing',
        detail: 'Scroll down or use the search magnifying glass to find and tap the app (for example, CommBank).',
      },
      {
        title: 'Tap Storage',
        detail: 'On the app info page, tap Storage (or Storage & cache).',
      },
      {
        title: 'Tap Clear cache',
        detail: 'Tap Clear cache at the bottom. Nothing important is lost — only temporary junk files are removed.',
      },
    ],
    warning: 'Tap “Clear cache” ONLY — do NOT tap “Clear data” (Clear data signs you out and wipes app settings).',
    sourceLabel: 'Term 4 handout: Gmail & Apps (PDF)',
    sourceUrl: DRIVE.gmailAndApps,
  },
  {
    slug: 'uninstall-an-app',
    category: 'apps-updates',
    title: 'Delete (uninstall) an app you no longer want',
    summary: 'Remove an unused app cleanly to free up space and keep your home screen tidy.',
    beforeYouStart:
      'Find the app icon on your home screen or app list. You can always reinstall free apps later from the Play Store.',
    steps: [
      {
        title: 'Find the app icon',
        detail: 'Look on your home screen or swipe up to open your full app list and find the app you want to remove (for example, the BOM app).',
      },
      {
        title: 'Tap and hold the app icon',
        detail: 'Keep your finger resting gently on the app icon for about one second until a small menu pops up.',
      },
      {
        title: 'Tap Uninstall',
        detail: 'Tap Uninstall (or the small bin / i icon → Uninstall), then tap OK or Uninstall again to confirm.',
      },
    ],
    tip: 'If you do not see Uninstall in the pop-up menu, open Settings → Apps → tap the app → tap Uninstall.',
    sourceLabel: 'Term 4 Week 6 (27 Nov)',
    sessionId: 't4w6',
    sourceUrl: DRIVE.notYourDeviceSlides,
  },
  {
    slug: 'install-bom-weather-app',
    category: 'apps-updates',
    title: 'Install and check the free BOM Weather app',
    summary: 'Get the official, ad-free Bureau of Meteorology forecast and live rain radar.',
    beforeYouStart:
      'Connect to Wi-Fi and start on your home screen. Make sure you pick the free official Bureau of Meteorology app.',
    steps: [
      {
        title: 'Open the Play Store',
        detail: 'Tap the Google Play Store icon on your home screen.',
      },
      {
        title: 'Search for BOM Weather',
        detail: 'Tap the search bar, type “BOM Weather”, and tap the search button on your keyboard.',
      },
      {
        title: 'Check it is the official free app',
        detail: 'Look for “BOM Weather” published by the Bureau of Meteorology. It is completely free with no ads.',
      },
      {
        title: 'Tap Install',
        detail: 'Tap the Install button and wait a moment for it to download, then tap Open.',
      },
      {
        title: 'Allow location and try the radar',
        detail: 'Allow location when asked so it shows your local forecast straight away. Tap the Map / Radar tab to see rain moving in real time.',
      },
    ],
    sourceLabel: 'Term 3 Week 1 (21 Aug)',
    sessionId: 't3w1',
  },
  {
    slug: 'use-google-lens',
    category: 'apps-updates',
    title: 'Scan an object or text with Google Lens',
    summary: 'Point your camera at a plant, label, product or sign to look it up straight away.',
    beforeYouStart:
      'Start on your phone or tablet home screen with an internet connection.',
    steps: [
      {
        title: 'Open Google Lens',
        detail: 'Tap the small camera icon inside the Google search bar on your home screen (or open the Camera app and tap Lens).',
      },
      {
        title: 'Allow camera access if asked',
        detail: 'If this is your first time, tap While using the app so Lens can see through your camera.',
      },
      {
        title: 'Point at the object and tap the search button',
        detail: 'Hold your phone steady over the object or label in front of you and tap the magnifying glass button at the bottom.',
      },
      {
        title: 'Read the results',
        detail: 'Swipe up on the bottom panel to see what Google found — or tap Text to copy or translate words on a page.',
      },
    ],
    sourceLabel: 'Term 4 Week 6 (27 Nov)',
    sessionId: 't4w6',
    sourceUrl: DRIVE.notYourDeviceSlides,
  },

  // --- Phone Settings & Storage ---
  {
    slug: 'open-and-customise-quick-settings',
    category: 'settings-storage',
    title: 'Open and customise Quick Settings',
    summary: 'Reach Wi-Fi, torch, brightness and hotspot in two swipes — and put your favourites on top.',
    beforeYouStart:
      'You can do this from any screen on your Android phone or tablet.',
    steps: [
      {
        title: 'Swipe down once from the very top',
        detail: 'Place your finger at the very top edge of the screen and slide down once. Your notifications appear.',
      },
      {
        title: 'Swipe down a second time',
        detail: 'Slide down from the top once more to open the full Quick Settings panel with switches for Wi-Fi, Bluetooth, torch and more.',
      },
      {
        title: 'Tap a tile to switch it on or off',
        detail: 'A quick tap turns a feature on or off — try tapping the Torch tile on and off.',
      },
      {
        title: 'Tap and hold a tile to open its full settings',
        detail: 'Hold your finger on a tile (such as Wi-Fi or Bluetooth) for one second to jump straight to that setting’s full page.',
      },
      {
        title: 'Rearrange your tiles',
        detail: 'Tap the pencil (Edit) icon in Quick Settings to drag your favourite switches to the top so the panel fits your hand.',
      },
    ],
    tip: 'Tap-and-hold is the modern “right-click” — you cannot break anything by holding a button for a second.',
    sourceLabel: 'Term 4 Week 4 (30 Oct)',
    sessionId: 't4w4',
  },
  {
    slug: 'turn-off-bluetooth',
    category: 'settings-storage',
    title: 'Turn Bluetooth off (or back on)',
    summary: 'Switch Bluetooth off when you are not using wireless headphones, speakers or a car kit.',
    beforeYouStart:
      'You can do this from any screen using Quick Settings, or inside the Settings app.',
    steps: [
      {
        title: 'Swipe down twice from the top',
        detail: 'Slide down twice from the very top edge of your screen to open the Quick Settings panel.',
      },
      {
        title: 'Find the Bluetooth tile',
        detail: 'Look for the Bluetooth icon (a sharp B-shaped symbol). If you do not see it, swipe left across the tiles.',
      },
      {
        title: 'Tap Bluetooth to switch it off',
        detail: 'Tap the tile once. When it turns grey or un-highlighted, Bluetooth is off. Tap again whenever you want it back on.',
      },
    ],
    tip: 'You can also open Settings (gear icon) → Connections (or Connected devices) → Bluetooth and tap the switch off.',
    sourceLabel: 'Term 4 Week 6 (27 Nov)',
    sessionId: 't4w6',
    sourceUrl: DRIVE.notYourDeviceSlides,
  },
  {
    slug: 'put-device-on-vibrate-mode',
    category: 'settings-storage',
    title: 'Put your phone on vibrate mode',
    summary: 'Silence your ringtone for a meeting, class or cinema while still feeling calls.',
    beforeYouStart:
      'You can switch to vibrate from Quick Settings or from the Settings app.',
    steps: [
      {
        title: 'Swipe down twice from the top',
        detail: 'Slide down twice from the very top of your screen to open Quick Settings.',
      },
      {
        title: 'Find the Sound / Ring tile',
        detail: 'Look for the speaker icon labelled Sound, Ring, or Vibrate (swipe across the tiles if needed).',
      },
      {
        title: 'Tap until it shows Vibrate',
        detail: 'Tap the tile once or twice until the label says Vibrate (on Samsung phones it cycles Sound → Vibrate → Mute).',
      },
    ],
    tip: 'Prefer the full menu? Open Settings (gear icon) → Sound & vibration → tap Vibrate. Remember to switch Sound back on afterwards!',
    sourceLabel: 'Term 4 Week 6 (27 Nov)',
    sessionId: 't4w6',
    sourceUrl: DRIVE.notYourDeviceSlides,
  },
  {
    slug: 'check-phone-storage-25-percent-rule',
    category: 'settings-storage',
    title: 'Check your phone storage (the 25% rule)',
    summary: 'Make sure your phone has enough free breathing room so security updates still install.',
    beforeYouStart:
      'Start on your phone or tablet home screen.',
    steps: [
      {
        title: 'Open Settings',
        detail: 'Tap the Settings app (the gear icon) on your home screen, or swipe down twice and tap the gear icon.',
      },
      {
        title: 'Find Storage',
        detail: 'Scroll down and tap Storage. (On Samsung phones, tap Device care or Battery and device care → Storage.)',
      },
      {
        title: 'Read the storage bar',
        detail: 'Look at how much space is used and what is taking it up — photos, apps, or downloads.',
      },
      {
        title: 'Aim to keep at least 25% free',
        detail: 'If the bar is nearly full, delete old files in Downloads, uninstall unused apps, or back up photos to Google Photos first.',
      },
      {
        title: 'Re-check after a clean-out',
        detail: 'Open Storage again to confirm you have breathing room. A phone with space updates happily.',
      },
    ],
    tip: 'A full phone stops receiving updates, and updates are our security lifeline.',
    sourceLabel: 'Term 4 Week 5 (13 Nov)',
    sessionId: 't4w5',
  },
  {
    slug: 'turn-phone-into-wifi-hotspot',
    category: 'settings-storage',
    title: 'Turn your phone into a Wi-Fi hotspot',
    summary: 'Share your phone’s mobile internet with your laptop or tablet when home Wi-Fi is down.',
    beforeYouStart:
      'Make sure your phone has mobile data switched on and enough battery (a hotspot uses battery and mobile data faster).',
    steps: [
      {
        title: 'Open Quick Settings',
        detail: 'Swipe down twice from the very top of your phone screen.',
      },
      {
        title: 'Tap and hold the Hotspot tile',
        detail: 'Find Mobile Hotspot (or Hotspot) and hold your finger on it for one second. (No tile? Open Settings → Network & internet → Hotspot & tethering → Wi-Fi hotspot.)',
      },
      {
        title: 'Turn it on and check the name and password',
        detail: 'Switch the Hotspot toggle on. Read the network name and password shown on screen.',
      },
      {
        title: 'Connect from your laptop or tablet',
        detail: 'On your laptop, click the Wi-Fi icon, choose your phone’s network name, and type that password.',
      },
      {
        title: 'Switch it off when finished',
        detail: 'When you are done, swipe down on your phone and tap the Hotspot tile off to save mobile data and battery.',
      },
    ],
    sourceLabel: 'Term 4 Week 4 (30 Oct)',
    sessionId: 't4w4',
  },

  // --- Phone & Computer ---
  {
    slug: 'link-android-to-windows-11',
    category: 'phone-computer',
    title: 'Link your Android phone to a Windows 11 laptop',
    summary: 'See phone messages, photos and notifications on your computer screen using Phone Link.',
    beforeYouStart:
      'Put both your phone and Windows 11 laptop on the same Wi-Fi network, and have your Microsoft account login ready. Link only a computer you own and trust.',
    steps: [
      {
        title: 'Open Phone Link on the laptop',
        detail: 'On your Windows 11 laptop, click the Start button, type “Phone Link”, click it, choose Android, and sign in with your Microsoft account. A QR code will appear.',
      },
      {
        title: 'Open Link to Windows on the phone',
        detail: 'On your phone, swipe down twice for Quick Settings and tap-and-hold the “Link to Windows” tile. (No tile? Open Settings → Connected devices → Link to Windows.)',
      },
      {
        title: 'Sign in and scan the QR code',
        detail: 'Sign in with the same Microsoft account, then point your phone’s camera at the QR code on the laptop screen.',
      },
      {
        title: 'Allow the permissions you want',
        detail: 'Your phone will ask whether the laptop may see notifications, messages, photos and calls. Allow the ones you want.',
      },
      {
        title: 'Try dragging a photo or replying to a text',
        detail: 'In Phone Link on the laptop, open Photos to drag a picture straight onto your desktop, or reply to a text with your full keyboard.',
      },
    ],
    tip: 'Phone Link is built into Windows 11 for free and uses Wi-Fi, not your mobile data.',
    sourceLabel: 'Link to Windows guide',
    legacyRoute: '/link-to-windows',
  },
  {
    slug: 'fix-problems-with-ai-search',
    category: 'phone-computer',
    title: 'Fix everyday tech hiccups with an AI search',
    summary: 'Describe a problem in plain words and test one simple fix at a time.',
    beforeYouStart:
      'Open Google or Gemini on a working phone, tablet or laptop.',
    steps: [
      {
        title: 'Describe the problem in everyday words',
        detail: 'Type what is happening plainly — for example: “smart TV connected to wifi but no internet”.',
      },
      {
        title: 'Read the top suggestions',
        detail: 'Look for simple steps that appear in more than one answer. The same fix showing up twice is usually worth trying first.',
      },
      {
        title: 'Try one fix at a time',
        detail: 'Change only one thing (for example, restart the router or re-enter the Wi-Fi password), then test before changing anything else.',
      },
      {
        title: 'Add a detail if you are still stuck',
        detail: 'Add your TV or phone brand, or the exact error message, and search again to narrow down the answer.',
      },
      {
        title: 'Still stuck? Bring it to Friday',
        detail: 'Write down what you tried and bring it to our next Friday session — twenty heads are better than one search box.',
      },
    ],
    sourceLabel: 'Term 4 Week 5 (13 Nov)',
    sessionId: 't4w5',
  },
]

export type FaqGroupId =
  | 'passwords-safety'
  | 'files-storage'
  | 'phones-settings'
  | 'everyday-services'

export interface FaqEntry {
  question: string
  answer: string
  group: FaqGroupId
  sourceLabel: string
  sessionId?: string
}

export const faqGroups: { id: FaqGroupId; label: string }[] = [
  { id: 'passwords-safety', label: 'Passwords, Scams & Safety' },
  { id: 'files-storage', label: 'Files, Photos & Cloud Storage' },
  { id: 'phones-settings', label: 'Phones, Settings & Upgrades' },
  { id: 'everyday-services', label: 'Everyday Services, AI & Our Group' },
]

function classifyFaqGroup(question: string): FaqGroupId {
  const q = question.toLowerCase()
  if (
    q.includes('password') ||
    q.includes('2fa') ||
    q.includes('scam') ||
    q.includes('captcha') ||
    q.includes('safe') ||
    q.includes('off this week')
  ) {
    return 'passwords-safety'
  }
  if (
    (q.includes('whatsapp') && q.includes('file')) ||
    q.includes('delete') ||
    q.includes('attach') ||
    q.includes('folder') ||
    q.includes('cloud')
  ) {
    return 'files-storage'
  }
  if (
    q.includes('tap') ||
    q.includes('button') ||
    q.includes('upgrade') ||
    q.includes('huawei') ||
    q.includes('samsung') ||
    q.includes('unfamiliar') ||
    q.includes('every word') ||
    q.includes('bom') ||
    q.includes('phone link') ||
    q.includes('cost anything')
  ) {
    return 'phones-settings'
  }
  return 'everyday-services'
}

const sessionFaqs: FaqEntry[] = sessions.flatMap((session) =>
  (session.faq ?? []).map((item) => ({
    question: item.q,
    answer: item.a,
    group: classifyFaqGroup(item.q),
    sourceLabel: `${session.term} Week ${session.week}`,
    sessionId: session.id,
  })),
)

const extraSiteFaqs: FaqEntry[] = [
  {
    question: 'What about Huawei phones?',
    answer:
      'Huawei makes beautiful phones, but newer ones do not come with Google apps or the Play Store — no Google Maps as we know it, and banking and myGov apps become a struggle. For our group that is a deal-breaker, which is why we suggest Samsung or Oppo instead.',
    group: 'phones-settings',
    sourceLabel: 'Phone buying guide',
  },
  {
    question: 'Does Phone Link / Link to Windows cost anything?',
    answer:
      'No — Phone Link is a free part of Windows 11, and Link to Windows is free on the phone. It uses Wi-Fi, not mobile data.',
    group: 'phones-settings',
    sourceLabel: 'Link to Windows guide',
  },
  {
    question: 'My phone isn’t a Samsung — will Link to Windows still work?',
    answer:
      'Most likely, yes. Many brands including Oppo, Honor and Motorola support it. Look for “Link to Windows” under Settings → Connected devices.',
    group: 'phones-settings',
    sourceLabel: 'Link to Windows guide',
  },
  {
    question: 'Is Link to Windows safe? Who can see my phone?',
    answer:
      'Only your own computer can see it, and only while the link is active — you can unlink in a tap in your phone’s Link to Windows settings. As always, link only to a computer you own and trust.',
    group: 'passwords-safety',
    sourceLabel: 'Link to Windows guide',
  },
  {
    question: 'I missed a session — can I catch up?',
    answer:
      'Yes. Every session has a recap under Sessions, and every step-by-step guide starts from the beginning under How-to guides. Bring any questions to the next Friday.',
    group: 'everyday-services',
    sourceLabel: 'About ATLGroup',
  },
  {
    question: 'Something online felt off this week — what should I do?',
    answer:
      'Mention it on Friday — chances are someone else saw the same thing, and we can all learn from it.',
    group: 'passwords-safety',
    sourceLabel: 'About ATLGroup',
  },
]

export const allFaqs: FaqEntry[] = [...sessionFaqs, ...extraSiteFaqs]
