# 링크나무

내 모든 링크를 한 페이지에 모아두고, 하나의 URL로 공유하는 서비스입니다.

## 실행

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인할 수 있습니다.

## 설정

- 프로필과 링크: `src/data/profile.ts`
- 프로필 사진: `public/`에 넣고 `profile.image` 경로를 변경
- 만든 서비스: `src/data/profile.ts`의 `services`. 화면 캡처(1440x900)는 `public/services/`에 넣고, 실제 데이터가 보이지 않는 예시 화면만 사용. 아직 공개 전이면 `url` 대신 `notice`에 알릴 문구를 적음
- 클릭 수 집계: `.env.example`을 `.env.local`로 복사하고 MongoDB Atlas 연결 문자열을 `MONGODB_URI`에 입력

클릭 수는 `clicks` 컬렉션에 링크별로 저장됩니다. `MONGODB_URI`가 없어도 페이지와 링크는 동작하지만 클릭 수는 저장되지 않습니다.
