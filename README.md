# 송재원 포트폴리오

> AI 서비스 백엔드 개발자

[![Portfolio](https://img.shields.io/badge/Portfolio-sjoneon.github.io-27374D?style=flat-square)](https://sjoneon.github.io/projects/)
[![GitHub](https://img.shields.io/badge/GitHub-Sjoneon-181717?style=flat-square&logo=github)](https://github.com/Sjoneon)
[![Email](https://img.shields.io/badge/Email-spdjdps1649@gmail.com-EA4335?style=flat-square&logo=gmail)](mailto:spdjdps1649@gmail.com)

> **이력서 다운로드 · 미완성** — 현재 버튼은 한 장짜리 PDF 이력서에 연결돼 있습니다. 표준 이력서 양식은 추후 반영할 예정입니다.

## 소개

AI가 판단할 일과 서버가 직접 확인할 일을 나눠 설계합니다. Let’s LATS에서는 AI가 놓친 층간 배관을 원도면과 대조해 판독 규칙을 고쳤습니다. HomeCare AI에서는 국내 수리 사례와 해외 부품 가격을 바탕으로 예상 수리비 범위를 계산했습니다.

C언어로 프로그래밍을 시작해 Spring Boot와 FastAPI로 백엔드를 개발하고 Spring AI로 상담 도구를 연동했습니다.

DaySync에서는 변경할 일정을 찾지 못하면 저장을 막고 채팅으로 이유를 안내했습니다.

**주요 경험**
- Spring AI로 제조사 자료를 검색하고 MCP 도구 9개를 연결했습니다.
- Gemini가 요청한 일정 변경을 FastAPI 서버에서 검증하고 반영했습니다.
- React 웹과 Android 앱을 개발하고 서버를 AWS에 배포했습니다.
- 5인 팀에서 기획을 맡아 기능 명세를 작성하고 팀원들의 코드를 리뷰했습니다.

---

## 기술 스택

### Backend
![Java](https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=spring&logoColor=white)
![Spring Data JPA](https://img.shields.io/badge/Spring_Data_JPA-6DB33F?style=for-the-badge&logo=spring&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)

### AI
![Spring AI](https://img.shields.io/badge/Spring_AI-6DB33F?style=for-the-badge&logo=spring&logoColor=white)
![FastMCP](https://img.shields.io/badge/FastMCP-1F2937?style=for-the-badge&logo=python&logoColor=white)
![OpenAI API](https://img.shields.io/badge/OpenAI_API-412991?style=for-the-badge&logo=openai&logoColor=white)
![Gemini](https://img.shields.io/badge/Gemini_Function_Calling-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)

### Database
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Oracle](https://img.shields.io/badge/Oracle-F80000?style=for-the-badge&logo=oracle&logoColor=white)

### Frontend & Mobile
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![MUI](https://img.shields.io/badge/MUI-007FFF?style=for-the-badge&logo=mui&logoColor=white)
![Android](https://img.shields.io/badge/Android-3DDC84?style=for-the-badge&logo=android&logoColor=white)

### Cloud & DevOps
![AWS](https://img.shields.io/badge/AWS_EC2/RDS/S3-FF9900?style=for-the-badge&logo=amazon-aws&logoColor=white)
![CloudFront](https://img.shields.io/badge/CloudFront/WAF-8C4FFF?style=for-the-badge&logo=amazon-aws&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)

---

## 학력 및 교육

**서원대학교 컴퓨터공학과**
- 2020.03 ~ 2026.02 졸업
- 주요 이수 과목: 자료구조, 알고리즘, 데이터베이스, 소프트웨어공학, 운영체제, 컴퓨터네트워크, Java, 모바일프로그래밍 등

**LG전자 AX School 1기**
- 2026.07 ~ 2026.12 (수료)
- AI 애플리케이션 개발자 과정 (960시간): Python, DB, ML/DL, LLM API 및 팀 프로젝트

**클라우드 서버 엔지니어 양성 교육**
- 2025.10 ~ 12 이수 (충북인공지능산업협회)
- 서버/네트워크 구축 및 백업/복구, 클라우드 인프라 구성/운영 실습

---

## 프로젝트

### [Let’s LATS](https://letslats.lat/) — 도면 판독부터 LATS 설계 초안까지

**2026.11 – 12 | LG전자 AX School 팀 프로젝트 | 백엔드 개발**

팀원들이 설비 전문점과 협력사에 전화해 도면을 받은 뒤 어떤 순서로 일하는지 물었습니다. 설계자는 CAD에서 배관 길이를 구간마다 직접 재서 LATS에 다시 입력한다고 했습니다. 설계자는 길이를 정리한 표보다 LATS에서 바로 열리는 파일을 원했습니다. 표를 받아도 값을 다시 옮겨야 하기 때문입니다. 저는 배관이 어떻게 이어지는지 판독해 구간별 길이를 계산하고 설계자가 검토해 확정한 계통만 SHD 초안으로 내보내도록 구현했습니다.

**담당 범위** · Spring Boot API, PostgreSQL 작업 큐, Python 도면 판독과 계통 계산, AI 호출 모듈, SHD 출력과 배포를 담당했습니다.

[![9개 배관 구간을 확정한 도면 검토 화면](image/LetsLATS/summary.png)](https://letslats.lat/)

- **구간별 검산** · 실제 도면 한 장의 3계통에서 배관 34구간을 기준값과 대조했습니다. 34구간 모두 평면 길이 오차가 5cm 이내였습니다. 배관을 꺾을 때 쓰는 엘보의 개수도 모든 구간에서 일치했습니다.
- **도면 판독** · 신규 도면 3장의 첫 평가에서 20계통 중 15계통을 연결했습니다. 층간 배관 기호를 대조하는 규칙을 보완한 뒤 같은 도면에서 20계통을 연결했습니다. 기존 18장의 48계통과 602구간은 유지했습니다.
- **워커 장애 복구** · 워커가 강제로 종료돼도 DB에는 작업이 실행 중으로 남았습니다. 재시작한 워커는 대기 중인 작업만 조회했습니다. 점유 기한이 지난 작업도 새 실행 번호로 가져오도록 고치고 저장 시 실행 번호를 대조했습니다. 수정 전에는 673초 동안 재실행이 없었습니다. 수정 후에는 종료 614초 뒤 두 번째 실행이 검토 대기에 도달했습니다. 로컬 Docker Compose에서 전후 각 1회 시험했습니다.
- **AI 활용** · 연결 27곳을 세 번씩 평가해 기존 추천을 가린 상태에서 69회 정답, 12회 보류를 확인했습니다. 새 도면 3장에서 AI 조사 기능이 추가로 맞힌 연결은 0건이어서 운영에선 꺼 뒀습니다.
- **완료 판정** · SHD 파일 15개를 받았는데 완료 작업이 0건으로 표시되는 문제를 재현했습니다. 검토 버전과 파일 해시를 대조해 4계통을 모두 받은 두 작업과 8계통 중 7개를 받은 작업을 구분했습니다.
- **실제 파일 검증** · 기존 도면의 48계통 중 필수 값이 확인된 11계통을 LATS에 가져와 저장하고 다시 열었습니다. 장비 모델 105개와 배관 길이 177개가 일치했습니다. 1계통에 용량 주의가 떴습니다. 실내기 94대의 정격전력과 전류가 0으로 바뀌어 두 계통의 사본으로 시험했습니다. 속성 창에서 ‘확인’을 누른 7대는 원래 값으로 돌아왔습니다. ‘취소’를 누른 사본은 0으로 남았습니다. 나머지 87대는 아직 시험하지 않았습니다.

[구형 DWG 변환 오류](https://sjoneon.github.io/projects/#lats-dwg) · [발표 피드백](https://sjoneon.github.io/projects/#lats-feedback) · [분석 워커 복구](https://sjoneon.github.io/projects/#lats-queue) · [다운로드 완료 판정](https://sjoneon.github.io/projects/#lats-download) · [AI 배관 연결 검증](https://sjoneon.github.io/projects/#lats-ai) · [도면별 호출 비용](https://sjoneon.github.io/projects/#lats-cost)

### HomeCare AI - 가전 고장 증상 기반 AI 상담 웹 서비스
**2026.10.01 ~ 10.18 | LG전자 AX School 팀 프로젝트 (5명) | 팀장**

가전제품 수리를 맡기기 전에 증상별 자가점검 방법과 보증기간, 참고 수리비를 확인하는 상담 서비스입니다. 자가점검 방법은 제조사 자료에서 찾고, 예상 수리비는 부품별 기준 범위에 방문 월과 시간대별 출장비 할증을 반영했습니다. 공식 A/S 접수처도 안내합니다.

**Tech Stack**

![Java](https://img.shields.io/badge/Java_21-ED8B00?style=flat-square&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=flat-square&logo=spring&logoColor=white)
![Spring AI](https://img.shields.io/badge/Spring_AI-6DB33F?style=flat-square&logo=spring&logoColor=white)
![FastMCP](https://img.shields.io/badge/FastMCP-1F2937?style=flat-square&logo=python&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white)

**주요 기능**
- 팀장으로 기획을 총괄하고 기능명세, 시퀀스, ERD 작성, 상담 흐름과 동작 규칙 결정
- Spring AI로 품목/모델 적용 조건을 먼저 거른 뒤 제조사 근거를 검색 (제조사 자료 1,542건 구조화)
- Spring AI(Java MCP 클라이언트)와 Python FastMCP로 읽기 전용 조회 도구 9개 연결, 요청별 JWT 전달
- 일반 문의는 AI가 도구를 선택합니다. Spring 도구 API는 제품 소유자와 상담 상태를 확인하고 보증 조건과 비용을 판단합니다.
- 제품 소유권과 단계/상태 버전을 서버에서 검증해 오래된 카드와 중복 제출을 409로 거부

**개선 성과**
- **문서 임베딩 인덱스 재사용:** 자료/모델 설정의 SHA-256 지문 비교로 재시작 시 재임베딩 요청 25회 → 0회
- **답변 구성 평가:** 같은 14문항에서 기준을 통과한 답변이 4개에서 14개로 늘었습니다. 제조사 자료 8문항과 보증 4문항, 비용 2문항으로 시험했습니다. 필수 안내문은 원문과 대조했습니다. 근거가 있는 질문에는 인용이 있어야 하고 자료가 없을 때는 근거가 부족하다고 밝혀야 합니다. 필수 문구와 금지 문구도 확인했습니다. 고정 안내로 대신한 답변은 통과로 세지 않았습니다.
- **자가점검 단계 제출:** 중간 단계를 React에서 처리해 5단계 제출 요청 5회 → 1회 (80% 감소)

**링크:** [GitHub](https://github.com/Sjoneon/AX_core_project) · [서비스 바로가기](https://homecare-omega-eight.vercel.app/)

---

### SOS Renewal - SSR 쇼핑몰을 React SPA + REST API로 전환
**2026.05 1차 마감 | 1인 개발**

Thymeleaf 쇼핑몰의 상품 검색과 장바구니, 주문 화면을 React로 옮겼습니다. React는 Spring Boot REST API만 호출합니다. 기존 로그인 세션은 유지하고 공개 API에서 재고 수량과 판매자 ID를 뺐습니다. 설계와 구현부터 AWS 배포와 운영 점검까지 직접 했습니다.

**Tech Stack**

![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite_7-646CFF?style=flat-square&logo=vite&logoColor=white)
![MUI](https://img.shields.io/badge/MUI_7-007FFF?style=flat-square&logo=mui&logoColor=white)
![Java](https://img.shields.io/badge/Java_21-ED8B00?style=flat-square&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot_3.3.5-6DB33F?style=flat-square&logo=spring&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL_8-4479A1?style=flat-square&logo=mysql&logoColor=white)
![AWS](https://img.shields.io/badge/EC2·RDS·S3·CloudFront·WAF-FF9900?style=flat-square&logo=amazon-aws&logoColor=white)

**주요 기능**
- React와 Spring Boot REST API로 검색, 장바구니, 주문 연결
- 키워드 선택 기반 추천을 대화형 AI 추천과 사용자/판매자 흐름으로 확장
- EC2/RDS 분리와 local/S3 이미지 저장 전략, CloudFront/WAF 적용 및 복구 기준 정리

**트러블 슈팅**
- **문제:** 같은 컨트롤러가 화면과 API를 처리했습니다. 화면을 분리해도 로그인과 주문 처리는 유지해야 했습니다.
- **수정:** React는 `/api/v1` 경로로 요청을 보냅니다. 기존 서비스와 세션 인증을 재사용했습니다.
- **결과:** 기존 서비스 메서드 32개를 유지한 채 React가 REST API만 호출하도록 바꿨습니다. 인증과 권한을 테스트하고 직렬화 테스트로 공개 응답에서 재고 수량과 판매자 ID가 빠졌는지 확인했습니다.
- **공개 범위:** 화면에서 숨긴 값도 개발자 도구로 응답을 열면 볼 수 있어 재고 수량과 판매자 ID는 서버에서 뺐습니다.

**링크:** [GitHub](https://github.com/Sjoneon/Style-of-Simplicity-renewal)

---

### DaySync - 하루를 시작할 때 필요한 정보를 한곳에서
**2025.03 ~ 11 | 캡스톤 프로젝트 | 1인 개발**

Android 앱 하나에서 일정과 이동 경로를 확인하고 날씨도 볼 수 있습니다. 채팅에 한 문장을 입력해 일정과 알람을 등록할 수 있습니다.

**Tech Stack**

![Android](https://img.shields.io/badge/Android_(Java)-3DDC84?style=flat-square&logo=android&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)
![Gemini](https://img.shields.io/badge/Gemini_2.5_Flash-8E75B2?style=flat-square&logo=googlegemini&logoColor=white)
![AWS](https://img.shields.io/badge/AWS_EC2-FF9900?style=flat-square&logo=amazon-aws&logoColor=white)
![Naver Maps](https://img.shields.io/badge/네이버지도·공공_데이터_API-03C75A?style=flat-square&logo=naver&logoColor=white)

**주요 기능**
- **AI 채팅으로 일정/알람 관리:** 채팅 한 문장으로 일정과 알람을 등록하고 수정, 삭제할 수 있게 Gemini와 연결
- **지도, 교통, 날씨 API:** 일정과 이동 경로를 확인하면서 날씨도 볼 수 있도록 Android 앱에 연결
- **설계:** 클라이언트/서버 구조, 시스템 아키텍처와 기능별 시퀀스 정리
- **서버:** FastAPI REST API 구현, 외부 서비스 연동과 에러 핸들링
- **앱/배포:** Android(Java) 앱 구현, REST API 연동과 AWS EC2 서버 배포

**서버 핵심 로직**
- Gemini가 고른 9개 함수 중 쓰기 6개와 조회 1개는 FastAPI가 실행합니다. 2개는 앱으로 넘깁니다. 모델이 실행 결과를 받아 답변을 만듭니다.
- 실행 전에 필수 값을 확인하고 요청의 `user_uuid`로 조회 범위를 제한. 값이나 대상이 없으면 `status: error`를 모델에 돌려줘 답변으로 안내
- 세션과 메시지를 MySQL에 저장하고 최근 10개만 모델에 보냅니다. 30일간 사용하지 않은 세션은 정리합니다. 같은 경로를 24시간 안에 다시 검색할 때 좌표 차이가 약 100m 이내이면 기존 결과를 사용합니다.

**설계 산출물**

![DaySync 시스템 아키텍처](image/DaySync/daysync_architecture.png)

| 문서 | 링크 |
|------|------|
| 아키텍처 (4종) | [보기](https://github.com/Sjoneon/DaySync/tree/main/docs/architecture) |
| 시퀀스 다이어그램 (5종) | [보기](https://github.com/Sjoneon/DaySync/tree/main/docs/diagrams) |

**트러블 슈팅 · Retrofit으로 날씨 API 재시도 구현**
- **문제:** 날씨 API가 계속 실패하면 불필요한 요청이 쌓이고 사용자가 오래 기다릴 수 있었습니다.
- **재시도:** 기상청 API 호출에 실패하면 Retrofit으로 2초 간격을 두고 최대 3회 다시 요청했습니다.
- **재시도 중단:** 마지막 시도까지 실패하면 오류를 알립니다. 화면을 닫으면 예약해 둔 재시도를 취소합니다.

**남은 과제**
- 앱에서 받은 `user_uuid`를 신뢰하는 구조를 JWT 인증으로 바꿀 예정입니다.
- 경로를 찾는 데 40~50초가 걸립니다. 정류장 검색 10회를 병렬로 처리하고 캐시를 공유하는 방안을 검토하고 있습니다.
- 대중교통 환승 경로를 추가할 계획입니다.

**링크:** [GitHub](https://github.com/Sjoneon/DaySync)

---

### SOS (Style of Simplicity) - 키워드로 옷을 찾는 Spring Boot 쇼핑몰
**2024.03 ~ 06, 09 ~ 11 | 개인 프로젝트**

옷 이름을 몰라도 체형과 상황에 맞는 스타일 키워드를 고르면 상품을 찾을 수 있습니다. Spring Boot, Thymeleaf, JPA로 검색부터 장바구니 주문과 주문 내역 조회까지 구현했습니다. 이후 SOS Renewal로 구조를 전환했습니다.

**Tech Stack**

![Java](https://img.shields.io/badge/Java-ED8B00?style=flat-square&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=flat-square&logo=spring&logoColor=white)
![Spring Data JPA](https://img.shields.io/badge/Spring_Data_JPA-6DB33F?style=flat-square&logo=spring&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)
![Thymeleaf](https://img.shields.io/badge/Thymeleaf-005F0F?style=flat-square&logo=thymeleaf&logoColor=white)
![Maven](https://img.shields.io/badge/Maven-C71A36?style=flat-square&logo=apachemaven&logoColor=white)

**주요 기능**
- Controller(요청 수신, Model 전달) → Service(회원, 상품, 주문 처리) → Repository(JPA CRUD, 조회 쿼리) 계층형 구조 설계
- Product-Keyword 다대다 관계로 체형, 스타일, 상황별 상품 매칭
- Cart와 Order로 장바구니와 주문 및 재고 차감 연결
- 세션 기반 로그인과 회원/판매자 권한별 접근 제어

**트러블 슈팅 · DB 연결 환경**
- **증상:** DB에 연결할 수 없어 상품을 조회하거나 주문하는 과정을 시험하기 어려웠습니다.
- **수정:** 의존성 호환 문제를 의심해 pom.xml에서 MySQL Connector 버전을 점검하고 DB 연결 설정을 수정했습니다.
- **결과:** DB 연결을 복구한 뒤 상품을 조회하고 주문까지 실행했습니다. 다음 프로젝트인 DaySync에서는 먼저 API 명세와 ERD를 작성했습니다. 시퀀스 다이어그램에 요청 순서를 그려 앱과 서버가 맡을 일을 나눈 뒤 구현했습니다.

---

### 렌터카 관리 시스템
**2024.03 ~ 05**

Java로 렌터카를 관리하는 데스크톱 앱을 만들었습니다. MVC로 화면과 업무 처리를 나누고 DAO에서 회원과 차량, 예약 정보를 조회했습니다.

**Tech Stack**

![Java](https://img.shields.io/badge/Java-ED8B00?style=flat-square&logo=openjdk&logoColor=white)
![Swing](https://img.shields.io/badge/Java_Swing-ED8B00?style=flat-square&logo=openjdk&logoColor=white)
![Oracle](https://img.shields.io/badge/Oracle-F80000?style=flat-square&logo=oracle&logoColor=white)

**주요 기능**
- AbstractBaseDAO 클래스 도입으로 다중 DAO의 DB 연결 관리 문제 해결
- MVC 패턴 기반 아키텍처로 View-Business Logic 분리
- JCalendar에서 예약 날짜 선택
- 회원/차량/예약 통합 관리 기능 개발

**트러블 슈팅**
- **문제:** 회원, 차량, 예약 DAO마다 DB 연결 코드가 반복됐습니다. 연결이 닫히지 않을 위험도 있었습니다.
- **수정:** 공통 연결 정보와 `getConnection()`을 `AbstractBaseDAO`로 옮겼습니다.
- **결과:** 각 DAO는 상속받은 메서드로 DB에 연결합니다. 연결 설정을 한 곳에서 관리할 수 있습니다.

---

### 대기줄 관리 시스템
**2023.09 ~ 11**

복학 후 C로 처음 만든 프로그램입니다. 업무 현장에서 차례를 기다리는 불편을 줄이기 위해 전화번호로 미리 예약하고 대기 내역을 조회할 수 있게 했습니다.

**Tech Stack**

![C](https://img.shields.io/badge/C-A8B9CC?style=flat-square&logo=c&logoColor=black)

**주요 기능**
- 전화번호 기반 예약 등록/조회 시스템 구현
- 문의 등록 및 답변 시스템 개발
- 블랙리스트 관리 시스템 구축
- 파일 I/O 기반 데이터 관리 및 자동 정리 기능

**학습 성과**

전화번호로 예약을 등록하고 조회하는 기능부터 정리했습니다. 문의와 답변은 따로 관리하고 파일에 저장한 기록은 자동으로 정리하도록 했습니다.

---

### 최적 경로 탐색 시스템
**2023.03 ~ 05 | 팀 프로젝트 (4명) | 개인 기여도 35%**

자료구조 수업에서 배운 다익스트라 알고리즘을 C로 구현했습니다. 여러 교통수단을 고려해 최단 경로를 찾는 4인 팀 프로젝트입니다.

**Tech Stack**

![C](https://img.shields.io/badge/C-A8B9CC?style=flat-square&logo=c&logoColor=black)

**주요 기능**
- TUI(Terminal User Interface) 전체 설계 및 단독 구현
- Dijkstra 알고리즘 핵심 로직 구현 보조 (30% 기여)
- 4가지 교통수단별 가중치 계산 로직 개발
- 검색 기록 저장/조회 기능 구현

**팀에서 맡은 일**

팀장과 함께 개발을 이끌었습니다. 화면 설계와 구현은 혼자 맡았고 최단 경로를 계산하는 코드도 팀원과 함께 작성했습니다.

---

## 연락처

- **Email:** spdjdps1649@gmail.com
- **GitHub:** [github.com/Sjoneon](https://github.com/Sjoneon)
- **Portfolio:** [sjoneon.github.io/projects/](https://sjoneon.github.io/projects/)

---

## 포트폴리오 파일

이 저장소에는 다음 파일들이 포함되어 있습니다:

- `projects/index.html` - 이력서와 프로젝트 5개를 선택해 볼 수 있는 웹 포트폴리오
- `index.html` - A4 13페이지 포트폴리오의 페이지 목록 (GitHub Pages가 `_includes/`의 파일을 합쳐 한 페이지로 만들고 인쇄나 PDF 저장 시 페이지 단위로 나뉨)
- `_includes/` - 페이지별 HTML, 목차, SVG 그림
- `css/`, `js/` - 화면 스타일과 인쇄 설정, 화면 배율과 MCP 흐름도, 목차 동작
- `image/` - 프로젝트 화면 및 아키텍처 다이어그램
- `README.md` - 본 파일 (GitHub용 포트폴리오)

**포트폴리오 보는 방법**
1. https://sjoneon.github.io/projects/     브라우저에서 열기

---

## 핵심 강점

### API와 데이터 설계
- API 명세로 요청과 응답을 정리하고 ERD와 시퀀스 다이어그램으로 데이터 처리 위치와 호출 순서 확인
- DaySync에서 아키텍처 문서 4종과 시퀀스 다이어그램 5종 작성
- HomeCare AI에서 팀장으로 기능명세, 시퀀스, ERD 작성

### AI 서비스 개발 경험
- Spring AI와 FastMCP로 AI 상담 도구 9개를 연결하고 서버 검증과 역할을 분리
- AI가 고른 근거 ID를 서버에서 확인한 뒤 자가점검 방법은 제조사 원문으로 표시
- 미국·영국·독일의 부품 가격과 기술료, 국내 수리 사례를 바탕으로 부품군별 수리비 범위를 추정
- 같은 14문항에서 답변 구성 기준을 통과한 문항이 4개에서 14개로 증가 (고정 안내 제외)
- Gemini가 고른 쓰기 함수 6개와 조회 함수 1개는 FastAPI가 실행하고 나머지 2개는 앱으로 전달

### 사용자에게 필요한 정보
- 채팅 한 문장으로 일정과 알람 등록, 수정, 삭제
- 대기 예약 프로그램은 전화번호로 예약 조회, 쇼핑몰은 체형과 상황에 맞는 상품 검색 지원
- 일정 관리 앱에서는 저장이 막힌 이유를 채팅으로 알리고 가전 상담에서는 예상 수리비를 서버에서 계산해 범위로 안내

### 개발 환경
- C로 최단 경로 탐색 구현, Spring Boot로 쇼핑몰 개발, FastAPI와 Spring AI로 AI 서비스 연동
- 데스크톱(Java Swing), 웹(Spring Boot, React), 모바일(Android) 개발 개발
- MySQL, Oracle 등 다양한 데이터베이스와 AWS(EC2, RDS, S3, CloudFront) 운영 경험

### 오류를 재현하고 고친 사례
- 외부 날씨 API 오류 지속 → 재시도 횟수와 간격 제한, 화면 종료 시 재시도 취소로 해결
- 자가점검 5단계에서 React가 답변을 모아 한 번만 제출. 최종 상태와 이전 카드 거부 여부 확인
- DB 연결 오류 → pom.xml의 MySQL Connector 버전 점검 후 DB 연결 설정 변경
- DAO별 중복 연결 코드 → AbstractBaseDAO 상속 구조로 해결

### 협업 및 커뮤니케이션
- 5인 팀에서 기획을 총괄하고 기능별 명세와 상담 단계별 규칙 작성
- 팀원 코드를 리뷰하고 기능 명세를 문서로 공유
- Git과 GitHub로 변경 내역 관리

---

<div align="center">

**AI가 판단할 일과 서버가 직접 확인할 일을 나눠 설계합니다.**

</div>
