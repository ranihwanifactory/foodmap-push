importScripts("https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.7.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyD8dsOCAgQULxE_PMc-_M0we-3fGdCA7uY",
  authDomain: "foodmap-347b3.firebaseapp.com",
  projectId: "foodmap-347b3",
  storageBucket: "foodmap-347b3.firebasestorage.app",
  messagingSenderId: "480140006620",
  appId: "1:480140006620:web:08e02966aed64d3e521019",
});

const messaging = firebase.messaging();

// 백그라운드 메시지 처리
messaging.onBackgroundMessage((payload) => {
  console.log("백그라운드 메시지 수신:", payload);

  const { title, body, icon } = payload.notification;

  self.registration.showNotification(title, {
    body: body,
    icon: icon || "/icon-192x192.png",
  });
});