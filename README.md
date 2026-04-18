# 🔥 Roast My Site

내 서비스 URL을 입력하면, 내 서비스에 대해 솔직한 피드백을 돌려주는 서비스입니다.

**🌐 Live Demo:** https://roast-my-site-navy.vercel.app

> ⚠️ **데모용입니다.** 실제 AI 분석은 동작하지 않으며, 결과는 하드코딩된 목(mock) 데이터로 반환됩니다.
> 이 레포는 `url-to-skill` 스킬을 테스트하기 위한 샘플 서비스입니다.

## 기능

- URL을 입력한다
- "피드백 받기" 버튼을 누른다
- 사이트에 대한 피드백이 나온다 (목업)

## 기술 스택

- Next.js (App Router) — 클라이언트 컴포넌트만 사용
- 서버/API 라우트 없음 → Vercel에 정적으로 배포 가능
- 외부 API 키 불필요

## 로컬 실행

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000) 에서 확인.

## 배포

Vercel에 배포되어 있습니다 → https://roast-my-site-navy.vercel.app

`main` 브랜치에 push하면 자동으로 프로덕션 재배포됩니다. 환경변수 설정 불필요.
