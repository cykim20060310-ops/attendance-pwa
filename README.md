# 교회 출석체크 PWA (MVP)

## 프로젝트 개요
교회 모임(기도회, 새벽예배, 해외연수, 행사 등)의 출석을 빠르게 체크하고
카카오톡 공유용 형식으로 결과를 자동 생성하는 모바일 우선 PWA입니다.

## 완성된 사용자 흐름
```
메인 화면 (저장된 명단 목록)
   ↓ 명단 카드 클릭
행사 정보 입력 (행사명 / 날짜 / 인도 / 반주)
   ↓ 출석 시작
출석 체크 (그룹별 체크, 전체선택/해제, 그룹 접기/펼치기, 검색)
   ↓ 결과 생성
결과 확인 (미리보기)
   ↓ 복사하기
"복사되었습니다" 토스트 → 완료 → 메인 화면 복귀
```
새 명단은 메인 화면 우측 하단 + 버튼으로 언제든 만들 수 있고,
각 명단 카드의 ✏️ 버튼으로 그룹/이름을 언제든 수정할 수 있습니다.

## 기술 스택
- HTML5 / CSS3 / Vanilla JavaScript (ES Modules)
- Supabase (PostgreSQL + Auth + Storage)
- PWA (manifest.json + service worker)

## 폴더 구조
```
attendance-pwa/
├── index.html              # 메인: 저장된 명단 목록(카드), 검색
├── list-edit.html          # 명단 생성/편집: 그룹·이름 입력, 붙여넣기 파싱
├── event-info.html          # 행사 정보 입력: 행사명/날짜/인도/반주
├── attendance.html          # 출석 체크 + 결과 확인(같은 페이지 내 화면 전환)
├── manifest.json / sw.js    # PWA 설정 및 오프라인 캐싱
├── css/
│   ├── base.css             # 색상/폰트/간격 등 디자인 토큰
│   ├── components.css       # 버튼, 카드, 체크 아이템 등 공통 컴포넌트
│   └── pages.css            # 페이지별 레이아웃, 토스트, 결과 미리보기 스타일
├── js/
│   ├── config.js             # Supabase URL/KEY
│   ├── main.js                # 메인 화면 로직
│   ├── listEdit.js            # 명단 생성/편집 로직
│   ├── eventInfo.js           # 행사 정보 입력 로직
│   ├── attendance.js          # 출석 체크 + 결과 생성/복사 로직
│   ├── services/
│   │   ├── supabaseClient.js
│   │   ├── listService.js     # 명단 CRUD + 통계(총 인원수) 조회
│   │   ├── groupService.js
│   │   └── memberService.js
│   ├── components/
│   │   ├── listCard.js        # 명단 카드 (이름/총인원/수정일/편집버튼)
│   │   ├── groupSection.js    # 그룹 섹션 (전체선택/접기/카운트)
│   │   └── memberItem.js      # 개별 체크 아이템
│   └── utils/
│       ├── textParser.js      # 이름 붙여넣기 파싱
│       ├── storage.js         # 체크상태(LocalStorage) + 행사정보(SessionStorage)
│       ├── clipboard.js       # 클립보드 복사
│       └── toast.js           # 토스트 메시지
├── icons/                   # PWA 아이콘
└── supabase/
    └── schema.sql            # DB 스키마 (attendance_lists, groups, members 등)
```

## Supabase 설정 방법
1. Supabase 프로젝트 생성 후 `supabase/schema.sql`을 SQL Editor에서 실행
2. `js/config.js`의 `SUPABASE_CONFIG.url`, `anonKey`를 본인 프로젝트 값으로 교체
3. Authentication에서 사용할 로그인 방식을 설정하거나, 우선 테스트 시에는 익명 사용자로 진행 가능
