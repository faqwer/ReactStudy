# ReactStudy

React 연습용 저장소입니다. React의 기본 개념을 작은 예제로 직접 만들어 보며 익히고 있습니다.

## 기술 스택

- React 19
- TypeScript
- Vite
- React Router
- Zustand (전역 상태 관리)
- MUI (Material UI)
- Oxlint, Prettier

## 예제

예제는 React Router로 연결되어 있어서, 개발 서버를 띄운 뒤 상단 메뉴에서 각 페이지로 이동할 수 있습니다.

| 예제 | 경로 | 파일 | 연습한 내용 |
| --- | --- | --- | --- |
| Counter | `/counterEx` | `src/component/CounterEx/` | 전역 변수, 지역 변수, state의 차이 |
| 가위바위보 | `/rps` | `src/component/RPS/` | state, 이벤트 처리, 컴포넌트 분리, 조건부 렌더링 |
| 생명주기 (함수형) | `/reactLifeCycle` | `src/component/ReactLifeCycle/` | `useEffect`의 의존성 배열, cleanup 함수로 타이머 정리 |
| 날씨 앱 | `/weather` | `src/component/WeatherApp/` | OpenWeatherMap API 호출, Geolocation, 로딩 스피너(react-spinners) |
| 라우터 | `/`, `/products`, `/login`, `/user` | `src/component/RouterPage/` | `Routes`/`Route`, `Link`, `useNavigate`, `useParams`, `useSearchParams`, 로그인 여부에 따른 리다이렉트 |
| Zustand 카운터 | `/zustand` | `src/component/Zustand/ZustandPage.tsx`, `CountBox.tsx`, `src/stores/counterStore.ts` | `create`로 스토어 만들기, 액션(`set`)으로 상태 변경, props 없이 여러 컴포넌트가 같은 상태 공유 |
| Zustand 연락처 | `/zustandContactList` | `src/component/Zustand/ZustandContactList.tsx`, `ContactForm.tsx`, `ContactList.tsx`, `src/stores/phoneBookStore.ts` | 배열 상태에 항목 추가, 입력 폼과 목록 컴포넌트 간 상태 공유, 이름 검색, MUI(`Grid`, `TextField`, `Button`) |
| Box | - | `src/component/BoxEx.tsx` | props 전달 |
| 생명주기 (클래스형) | - | `src/AppClass.tsx`, `src/component/BoxClassEx.tsx` | `componentDidMount`, `componentDidUpdate`, `componentWillUnmount` |

클래스형 생명주기 예제는 라우터에 연결되어 있지 않습니다. 보려면 `src/main.tsx`에서 `App` 대신 `AppClass`를 렌더링하세요.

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
