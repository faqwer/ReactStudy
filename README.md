# ReactStudy

React 연습용 저장소입니다. React의 기본 개념을 작은 예제로 직접 만들어 보며 익히고 있습니다.

## 기술 스택

- React 19
- TypeScript
- Vite
- Oxlint, Prettier

## 예제

| 예제 | 파일 | 연습한 내용 |
| --- | --- | --- |
| Box | `src/component/BoxEx.tsx` | props 전달 |
| Counter | `src/component/CounterEx.tsx` | 전역 변수, 지역 변수, state의 차이 |
| 가위바위보 | `src/component/RPS/` | state, 이벤트 처리, 컴포넌트 분리, 조건부 렌더링 |

## 실행 방법

```bash
npm install
npm run dev
```

| 명령어 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 타입 체크 후 빌드 |
| `npm run lint` | Oxlint 검사 |
| `npm run preview` | 빌드 결과 미리보기 |
