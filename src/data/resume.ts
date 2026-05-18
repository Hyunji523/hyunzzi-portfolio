import type { Profile, Experience, SkillGroup } from "@/types";

export const profile: Profile = {
  name: "이현지",
  role: "백엔드 개발자",
  tagline: "Java · Spring · OpenStack · Kubernetes",
  intro: [
    "API Gateway, 모니터링 시스템, 공통 권한 모듈 등 플랫폼 레이어 공통 기능을 혼자 설계하고 운영까지 책임진 경험이 있습니다.",
    "장애가 발생하면 원인을 끝까지 파고들고, 다음엔 자동으로 복구되는 구조를 만드는 걸 좋아합니다.",
  ],
  strengths: [
    "플랫폼 레이어 설계",
    "장애 분석 · 자동 복구",
    "공통 필터 · 모듈 구현",
    "상태 머신 기반 비동기 처리",
  ],
  stats: [
    { value: "3년 9개월", label: "총 개발 경력" },
    { value: "7+",        label: "완료 프로젝트" },
    { value: "Java",      label: "주력 언어" },
    { value: "단독 설계", label: "API Gateway" },
  ],
  contact: {
    email: "hj.lee5@okestro.com",
    github: "https://github.com/Hyunji523",
    notion: "https://hyunzzi.notion.site",
  },
};

export const experiences: Experience[] = [
  {
    company: "오케스트로",
    role: "백엔드 개발자",
    start: "2025.01",
    end: "현재",
    description:
      "OpenStack / Kubernetes 기반 클라우드 인프라 관리 플랫폼에서 API Gateway, 모니터링·알림, 오토스케일링 등 공통 기반 서비스를 단독 설계·개발했습니다.",
    items: [
      {
        title: "API Gateway 단독 설계 · 구현 · 운영 안정화",
        summary:
          "Spring Cloud Gateway 기반 게이트웨이 전체를 혼자 맡아 초기 설계부터 운영 안정화까지 완료했습니다.",
        tags: ["Spring Cloud Gateway", "Redis Cluster", "JWT", "Trie", "JdbcTemplate"],
        subItems: [
          {
            title: "Trie 기반 RBAC 인가 시스템",
            bullets: [
              "API 경로의 계층적 prefix 구조에 착안해 Trie 자료구조로 경로-역할 매핑을 구현했습니다. Path Variable이 포함된 경로도 세그먼트 단위로 안정적으로 처리합니다.",
              "부팅 시 DB 조회 결과를 JVM 인메모리에 캐싱해 약 500–700개 경로-역할 매핑을 런타임 재조회 없이 처리합니다. JPA 대신 JdbcTemplate을 선택해 Gateway critical path의 의존성을 최소화했습니다.",
              "JWT 검증 → Redis 세션 조회 → 자원 권한 검사 → Trie 탐색 → 역할 교집합 확인 순서로 필터 체인을 구성했습니다. 권한 데이터 변경 시 서버 재기동 없이 캐시를 즉시 리로드하는 API를 별도로 제공합니다.",
            ],
          },
          {
            title: "Redis 클러스터 장애 시 자동 복구",
            bullets: [
              "Redis 클러스터 재기동 후 RBAC 캐시 불일치로 모든 요청에서 인가 오류가 발생하는 문제를 분석했습니다.",
              "cluster DNS resolver, topology refresh, watchdog health-check 설정을 추가해 클러스터 재연결을 자동으로 감지하도록 했습니다.",
              "복구 감지 즉시 DB 데이터를 메모리와 Redis에 자동 동기화합니다. (변경 파일 6개, +276 / -121 LOC)",
            ],
          },
          {
            title: "감사 로그 필터 안정화",
            bullets: [
              "응답 rewrite 시점에 request 헤더 누락, JWT 만료 시 NPE, 빈 문자열 JSON 파싱 오류 등 3가지 장애 케이스를 순서대로 분석하고 수정했습니다.",
              "요청 진입 시점에 헤더를 미리 저장하고, null 안전 처리와 파싱 예외 처리를 추가해 안정화했습니다. (변경 파일 8개, +60 / -15 LOC)",
            ],
          },
        ],
      },
      {
        title: "Monitoring & Alert System",
        summary:
          "Kubernetes 파드 상태와 OpenStack 서비스 변화를 감지해 운영자에게 실시간 이메일 알림을 보내는 모니터링 시스템을 구현했습니다.",
        tags: ["Kubernetes Java Client", "Prometheus", "Spring Scheduler", "JavaMailSender"],
        subItems: [
          {
            title: "Kubernetes 파드 상태 모니터링",
            bullets: [
              "Kubernetes Java Client(in-cluster)로 3개 네임스페이스의 파드 상태를 주기적으로 감지합니다. Running, Pending, CrashLoopBackOff, OOMKilled 등 7개 상태를 기준으로 정의했습니다.",
              "랜덤 suffix가 붙는 파드 이름을 설정 기반 패턴 매칭으로 식별합니다. 13개 파드 × 7개 상태 = 91개 metricType을 표준화해 알림 체계의 기반을 마련했습니다.",
              "PodStatus enum으로 severity 등급을 관리하고 HTML 이메일 템플릿을 적용했습니다. (커밋 7건, +1,245 / -349 LOC)",
            ],
          },
          {
            title: "OpenStack 서비스 상태 변화 동적 감지",
            bullets: [
              "하드코딩된 Prometheus URL 대신 Redis에서 공급자별 URL을 동적으로 조회합니다. 공급자가 추가되더라도 코드 변경 없이 모니터링 대상이 자동으로 확장됩니다.",
              "서비스 상태값을 enum으로 정의하고 알림 메시지에 공급자 이름을 포함했습니다. (커밋 4건, 변경 파일 12개)",
            ],
          },
        ],
      },
      {
        title: "공통 RBAC 권한 모델 설계",
        summary:
          "5개 테이블 구조로 역할 → 메뉴 → API 경로를 연결하는 공통 권한 모델을 설계하고, 관련 API 7개를 구현했습니다.",
        tags: ["PostgreSQL", "JdbcTemplate", "Spring Boot", "REST API"],
        subItems: [
          {
            title: "권한 모델 설계 및 API 구현",
            bullets: [
              "cb_role, cb_rmenu, cb_role_rmenu, cb_api, cb_rmenu_api 5개 테이블로 역할-메뉴-API 권한 구조를 설계했습니다. Provider / Project 자원 범위에 따른 권한 분기 로직도 포함합니다.",
              "역할별 메뉴 조회, API 경로별 접근 가능 역할 목록 조회 등 RBAC 관련 API 7개를 구현했습니다. (변경 파일 89개, +5,173 LOC)",
              "권한 데이터 변경 시 서버 재기동 없이 실시간 반영되는 캐시 리로드 컨트롤러를 별도로 구성했습니다.",
            ],
          },
        ],
      },
      {
        title: "로드밸런서 오토스케일링 자동화",
        summary:
          "운영자가 평균 10–15분씩 수동으로 Scale-Out하던 작업을 자동화 스케줄러로 대체했습니다.",
        tags: ["OpenStack API", "Spring Scheduler", "State Machine", "PostgreSQL"],
        subItems: [
          {
            title: "상태 머신 기반 비동기 스케일링",
            bullets: [
              "DecisionJob(30초)과 StatusHandlerJob(15초)을 분리해 판단과 실행이 서로를 블로킹하지 않는 구조로 설계했습니다.",
              "READY → OUT_CREATING_VOLUME → OUT_CREATING_INSTANCE → OUT_COMPLETED 흐름의 상태 머신으로 Scale-Out/In 전 과정을 DB 상태값으로 추적합니다.",
              "OpenStack Nova API 400 오류(imageRef와 block_device_mapping_v2 동시 포함 불가)를 분석하고, 인스턴스 ACTIVE 확인 후 볼륨을 별도 부착하는 방식으로 구조적 실패를 제거했습니다. (커밋 12건+, +1,600 LOC+)",
            ],
          },
        ],
      },
    ],
  },
  {
    company: "이안에스아이티",
    role: "시스템 개발",
    start: "2022.01",
    end: "2024.08",
    description:
      "Java / Python 기반 백엔드 개발, DB 설계, CI/CD 구축. 국토교통부 과제를 포함해 공공·통신 분야 프로젝트를 다수 수행했습니다.",
    items: [
      {
        title: "건축자재 내화구조 통합관리 시스템",
        summary:
          "국토교통부 · 건설기술연구원 국가 과제. 건축자재 내화 성능 데이터를 관리하는 웹 / 앱 서비스를 개발했습니다.",
        tags: ["Spring Boot 3", "MyBatis", "PostgreSQL", "Docker", "Jenkins", "SSE"],
        subItems: [
          {
            title: "성능 개선",
            bullets: [
              "VIEW 기반 권한 설계로 불필요한 조인을 줄여 쿼리 처리 속도를 30% 향상시켰습니다.",
              "서브쿼리를 JOIN으로 전환해 검색 속도를 50% 이상 개선했습니다.",
              "Polling 기반 알림을 SSE로 전환해 불필요한 서버 요청을 줄이고 사용자 경험을 개선했습니다.",
            ],
          },
          {
            title: "CI/CD 구축",
            bullets: [
              "Jenkins 파이프라인을 구축해 배포 시간을 20% 단축했습니다.",
            ],
          },
        ],
      },
      {
        title: "KT Genieverse@Home 무선 품질 측정",
        summary:
          "KT 발주. 무선 품질 측정 JOB을 관리하는 시스템과 관리자 페이지를 개발했습니다.",
        tags: ["Django", "Docker", "Nginx", "Python"],
        subItems: [
          {
            title: "컨테이너 기반 폐쇄망 배포",
            bullets: [
              "Docker / Nginx 기반 폐쇄망 환경에 배포해 컨테이너 배포 시간을 30% 단축하고 작업 오류를 25% 줄였습니다.",
            ],
          },
        ],
      },
      {
        title: "AI 테스트베드 디지털트윈 · 차세대 디지털 국토정보",
        summary:
          "한국국토정보공사 발주. 3차원 도시공간 데이터를 실시간으로 시각화하는 통합 뷰어를 개발했습니다.",
        tags: ["Spring", "PostGIS", "GeoServer", "Cesium.js", "SSE", "WebSocket"],
        subItems: [
          {
            title: "공간정보 시각화 및 통신 최적화",
            bullets: [
              "Polling · SSE · WebSocket 세 가지 방식을 비교 분석해 서비스 특성에 맞는 통신 방식을 적용했습니다. 서버 자원을 30% 개선했습니다.",
              "PostGIS 공간 쿼리와 GeoServer WMS 레이어를 연동해 3D 공간정보를 실시간으로 렌더링합니다.",
            ],
          },
        ],
      },
    ],
  },
];

export const skills: SkillGroup[] = [
  {
    category: "Language",
    items: ["Java", "Python", "SQL"],
  },
  {
    category: "Framework",
    items: [
      "Spring Boot",
      "Spring Cloud Gateway",
      "JPA",
      "JdbcTemplate",
      "MyBatis",
      "Django",
    ],
  },
  {
    category: "Database",
    items: ["PostgreSQL", "MySQL", "Redis Cluster"],
  },
  {
    category: "Infra",
    items: ["Kubernetes", "Docker", "OpenStack", "Jenkins", "Nginx"],
  },
  {
    category: "Monitoring",
    items: ["Prometheus", "Grafana"],
  },
  {
    category: "Etc",
    items: ["Git", "REST API", "SSE", "WebSocket", "JWT", "Linux"],
  },
];
