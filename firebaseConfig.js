const firebaseConfig = {
  apiKey: "AIzaSyCdilw-0H6X3iIvF7fvXaMxPTYH-E7FJtw",
  authDomain: "elite-shoes-22396.firebaseapp.com",
  databaseURL: "https://elite-shoes-22396-default-rtdb.firebaseio.com",
  projectId: "elite-shoes-22396",
  storageBucket: "elite-shoes-22396.firebasestorage.app",
  messagingSenderId: "783308890159",
  appId: "1:783308890159:web:06480278c855e02dec66da",
  measurementId: "G-HXEKVRF24K",
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
const database = firebase.database(app);
//   const analytics = getAnalytics(app);
