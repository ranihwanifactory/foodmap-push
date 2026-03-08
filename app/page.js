"use client";
import { useState, useEffect } from "react";
import { requestNotificationPermission, getMessagingInstance } from "@/lib/firebase";
import { onMessage } from "firebase/messaging";

export default function Home() {
  const [token, setToken] = useState(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [log, setLog] = useState([]);

  useEffect(() => {
  const messaging = getMessagingInstance();
  if (!messaging) return;

  const unsubscribe = onMessage(messaging, (payload) => {
    // 로그에 추가
    setLog((prev) => [...prev, `📩 ${payload.notification.title}: ${payload.notification.body}`]);
    
    // 포그라운드에서도 직접 알림 표시
    if (Notification.permission === "granted") {
      new Notification(payload.notification.title, {
        body: payload.notification.body,
        icon: "/icon-192x192.png",
      });
    }
  });
  return () => unsubscribe();
}, []);

  const handleSend = async () => {
    if (!token) return alert("먼저 알림 권한을 허용하세요!");
    if (!title || !body) return alert("제목과 내용을 입력하세요.");

    const res = await fetch("/api/send-notification", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, title, body }),
    });

    const data = await res.json();
    if (data.success) {
      setLog((prev) => [...prev, `🚀 발송 완료: ${title}`]);
    } else {
      setLog((prev) => [...prev, `❌ 발송 실패: ${data.error}`]);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6">🗺️ FoodMap 푸시 알림</h1>

        <button
          onClick={handlePermission}
          className="w-full bg-orange-500 text-white py-3 rounded-xl font-semibold mb-4 hover:bg-orange-600"
        >
          🔔 알림 권한 허용하기
        </button>

        {token && (
          <p className="text-xs text-gray-400 break-all mb-4 bg-gray-100 p-2 rounded">
            Token: {token.slice(0, 40)}...
          </p>
        )}

        <input
          className="w-full border rounded-xl px-4 py-2 mb-3"
          placeholder="알림 제목"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="w-full border rounded-xl px-4 py-2 mb-4"
          placeholder="알림 내용"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        <button
          onClick={handleSend}
          className="w-full bg-blue-500 text-white py-3 rounded-xl font-semibold hover:bg-blue-600"
        >
          📤 푸시 알림 보내기
        </button>

        <div className="mt-6 bg-gray-100 rounded-xl p-4 text-sm text-gray-600 space-y-1 max-h-40 overflow-y-auto">
          {log.length === 0 ? <p className="text-gray-400">로그가 여기 표시됩니다</p> : log.map((l, i) => <p key={i}>{l}</p>)}
        </div>
      </div>
    </main>
  );
}
