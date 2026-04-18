"use client";

import { useState } from "react";

const MOCK_FEEDBACKS = [
  `첫인상: 깔끔하지만 무슨 서비스인지 3초 안에 모르겠음.
가치 제안: 히어로 카피가 추상적 — "더 나은 경험을 만듭니다" 같은 문구는 아무 의미 없음.
디자인/UX: 여백은 OK, CTA 버튼이 너무 약함. 색 대비 부족.
카피: 전문 용어 남발. 고객이 쓰는 말로 바꾸세요.
지금 당장 바꿀 것 한 가지: 히어로 문구를 "누가 / 무엇을 / 어떻게 좋아지는가" 한 문장으로 다시 써보세요.`,

  `첫인상: 뭔가 많긴 한데 시선이 어디로 가야 할지 모르겠어요.
가치 제안: 기능 나열이 너무 많아서 핵심이 묻힘.
디자인/UX: 폰트 크기 위계가 무너져 있음. 모든 게 강조되면 아무것도 강조 안 됨.
카피: "혁신", "차세대" 같은 상투어 빼세요.
지금 당장 바꿀 것 한 가지: 상단에 핵심 기능 1개만 남기고 나머지는 아래로 내리세요.`,

  `첫인상: 로딩은 빠른데 빈 느낌.
가치 제안: 누구를 위한 서비스인지 모호함. 타겟을 구체적으로.
디자인/UX: 모바일에서 CTA가 fold 아래로 떨어짐.
카피: 영어-한국어 혼용이 어색함. 하나로 통일.
지금 당장 바꿀 것 한 가지: 타겟 사용자 한 명을 정하고 그 사람에게만 말하듯 다시 쓰세요.`,
];

function pick(url: string) {
  let hash = 0;
  for (let i = 0; i < url.length; i++) hash = (hash * 31 + url.charCodeAt(i)) | 0;
  return MOCK_FEEDBACKS[Math.abs(hash) % MOCK_FEEDBACKS.length];
}

export default function Home() {
  const [url, setUrl] = useState("");
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFeedback("");
    setLoading(true);
    // 목업 데모 — 실제 AI 호출 없음
    await new Promise((r) => setTimeout(r, 600));
    setFeedback(pick(url));
    setLoading(false);
  }

  return (
    <main
      style={{
        maxWidth: 720,
        margin: "0 auto",
        padding: "64px 24px",
        fontFamily: "system-ui, -apple-system, sans-serif",
        lineHeight: 1.6,
      }}
    >
      <h1 style={{ fontSize: 40, marginBottom: 8 }}>🔥 Roast My Site</h1>
      <p style={{ color: "#666", marginBottom: 8 }}>
        URL만 넣으면 당신의 사이트를 솔직하게 피드백해드립니다.
      </p>
      <p style={{ color: "#999", fontSize: 13, marginBottom: 32 }}>
        ⚠️ 데모용 — 결과는 하드코딩된 목업 데이터입니다.
      </p>

      <form onSubmit={handleSubmit} style={{ display: "flex", gap: 8 }}>
        <input
          type="url"
          required
          placeholder="https://example.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          style={{
            flex: 1,
            padding: "12px 16px",
            border: "1px solid #ddd",
            borderRadius: 8,
            fontSize: 16,
          }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "12px 24px",
            background: "#111",
            color: "#fff",
            border: 0,
            borderRadius: 8,
            fontSize: 16,
            cursor: loading ? "wait" : "pointer",
          }}
        >
          {loading ? "분석 중…" : "피드백 받기"}
        </button>
      </form>

      {feedback && (
        <article
          style={{
            marginTop: 32,
            padding: 24,
            background: "#fafafa",
            border: "1px solid #eee",
            borderRadius: 12,
            whiteSpace: "pre-wrap",
          }}
        >
          {feedback}
        </article>
      )}
    </main>
  );
}
