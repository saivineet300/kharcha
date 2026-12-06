// Firebase settings for the website version of Kharcha (Google sign-in + shared books).
// From Firebase console → Project settings → Your apps → Web app.
// These values are meant to be public; your data is protected by firestore.rules.
// Set it to null and the website works without accounts, saving to this browser only.
window.KHARCHA_FIREBASE = {
  apiKey: 'AIzaSyDmG5Z7zpWNNCu3Y0Gysf4-6w4J1QtifAg',
  authDomain: 'kharcha-a8a57.firebaseapp.com',
  projectId: 'kharcha-a8a57',
  storageBucket: 'kharcha-a8a57.firebasestorage.app',
  messagingSenderId: '893581353074',
  appId: '1:893581353074:web:b82123574ea2331232e2eb',
};

// The website's address, for links the Android app shares (such as shared-book invitations).
window.KHARCHA_SITE = 'https://saivineet300.github.io/kharcha/';
