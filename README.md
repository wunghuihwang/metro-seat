# Metro seat

출근길, 퇴근길  
매일 반복되는 지옥철 속에서  
조금이라도 편하게 앉아가고 싶은 사람들을 위해 만든 PWA 기반 웹앱입니다.

사용자가 직접

- 어느 역에서 내리는지
- 어느 칸에 앉아있는지
- 어느 호선 / 행선지인지

를 등록하면 다음 사용자가 빈자리를 미리 예측하고 편하게 이동할 수 있도록 도와줍니다.

---

# 프로젝트 소개

“Metro”는  
실시간 사용자 참여 기반 지하철 좌석 공유 서비스입니다.

예를 들어,

- `2호선`
- `성수행`
- `4-2칸`
- `좌측 3번째 자리`
- `왕십리역 하차 예정`

정보를 등록하면  
같은 열차를 타고 있는 다른 사용자가  
곧 비게 될 자리를 확인할 수 있습니다.

---

## 기술 스택

- Next.js 16 (App Router)
- React 19
- TypeScript
- TailwindCSS 4

- React Query (서버 데이터 관리)
- Zustand (UI 상태 관리)

- Firebase (Auth + Firestore)

---

## 주요 기능

- 지하철 선택페이지
- 상세 페이지(공유 리스트)
- 알림

- 로그인 (이메일 / 구글)

---

## 구조

```bash
src/
 ├─ app/
 ├─ entities/
 ├─ features/
 ├─ shared/
 ├─ store/
```

- 기능 단위 구분(auth, metro, notification 같은 것들)
- 공통 shared 분리

---

## 실행방법

```bash
npm install
npm run dev
```

---

## 환경변수

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

## Netlify 배포

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

빌드 설정은 `netlify.toml`에 고정되어 있습니다.

```bash
Build command: npm run build
Publish directory: .next
```
