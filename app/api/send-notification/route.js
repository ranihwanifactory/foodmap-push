import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getMessaging } from "firebase-admin/messaging";

// Firebase Admin 초기화
if (!getApps().length) {
  initializeApp({
    credential: cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY)),
  });
}

export async function POST(request) {
  try {
    const { token, title, body } = await request.json();

    const message = {
      token: token,
      notification: { title, body },
      webpush: {
        notification: {
          title,
          body,
          icon: "/icon-192x192.png",
          click_action: "/",
        },
      },
    };

    const response = await getMessaging().send(message);
    return Response.json({ success: true, messageId: response });
  } catch (error) {
    console.error("푸시 발송 오류:", error);
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}