import type { Profile, Experience, SkillGroup } from "@/types";

export const profile: Profile = {
  name: "이현지",
  role: "백엔드 개발자",
  tagline: "Java · Spring · OpenStack · Kubernetes",
  intro: [
    "Java/Spring 기반으로 API Gateway, 모니터링·알림 시스템, 공통 권한 모듈 등 플랫폼 레이어 기능을 설계·구현해왔습니다.",
    "오케스트로에서 Spring Cloud Gateway 기반 API Gateway를 단독으로 설계하고 Trie 기반 RBAC 인가, Redis 클러스터 고가용성 구성, Kubernetes 파드 상태 감지 및 알림 체계를 구현했습니다.",
    "공통 모듈이 전체 서비스에 미치는 영향 범위를 직접 설계하며 경험했고, 장애 감지·빠른 복구 구조 설계를 중심으로 시스템 안정성을 높이는 데 집중해왔습니다.",
  ],
  strengths: [
    "플랫폼 서비스 설계",
    "공통 필터·모듈 구현",
    "장애 감지·자동 복구",
    "상태 기반 비동기 처리",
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
      "OpenStack/Kubernetes 기반 클라우드 인프라 관리 솔루션의 플랫폼 레이어 기능 개발. API Gateway, 모니터링·알림 시스템, 오토스케일링 스케줄러 등 공통 기반 서비스 설계 및 운영 안정화 담당.",
    items: [
      {
        title: "API Gateway 단독 설계·구현 및 운영 안정화",
        summary:
          "Spring Cloud Gateway 기반 API Gateway 전체를 단독으로 설계·구현. 초기 코드 작성부터 운영 안정화까지 모든 커밋의 유일한 작성자.",
        subItems: [
          {
            title: "Trie 기반 RBAC 인가 시스템 구현",
            bullets: [
              "API 경로의 계층적 prefix 구조를 활용해 Trie 자료구조(ApiPermissionTrie)로 경로-역할 매핑 구현. Path Variable 포함 경로도 세그먼트 단위로 안정적 처리.",
              "부팅 시 DB JOIN 결과를 JVM 인메모리에 캐싱(RbacDataLoader)해 약 500–700개 API 경로-역할 매핑을 런타임 DB 재조회 없이 처리. JPA 대신 JdbcTemplate으로 Gateway critical path 의존성 경량화.",
              "JWT 검증 → Redis 조회 → 자원 권한 검사 → Trie 검색 → 역할 교집합 확인 순서로 필터 체계 구성. 권한 변경 시 재기동 없이 캐시 리로드 API 제공.",
            ],
          },
          {
            title: "Redis 클러스터 장애 시 자동 복구 구현",
            bullets: [
              "Redis 클러스터 재기동 후 RBAC 캐시 불일치로 전 요청에서 인가 오류 발생하는 문제 분석. cluster DNS resolver, topology refresh, watchdog health-check·connection reset 설정 추가로 자동 재연결 감지.",
              "복구 감지 즉시 DB 데이터를 메모리·Redis에 자동 동기화. 변경 파일 6개, +276/-121 LOC.",
            ],
          },
          {
            title: "감사 로그(AuditLog) 필터 안정화",
            bullets: [
              "응답 rewrite 시점 request 헤더 누락, JWT 만료·부재 시 NPE, 빈 문자열 JSON 파싱 오류 등 3가지 장애 케이스 분석 및 수정.",
              "요청 진입 시점 사전 헤더 저장 + null 안전 처리 + 파싱 예외 처리로 안정화. 변경 파일 8개, +60/-15 LOC.",
            ],
          },
        ],
      },
      {
        title: "Monitoring & Alert System 구현",
        summary:
          "Kubernetes 파드 상태 및 OpenStack 서비스 변화를 감지해 운영자에게 실시간 알림을 전달하는 모니터링 시스템 구현.",
        subItems: [
          {
            title: "Kubernetes 파드 상태 모니터링 및 이메일 알림",
            bullets: [
              "Kubernetes Java Client(in-cluster)로 3개 네임스페이스 파드 상태 주기적 감지. Running, Pending, CrashLoopBackOff, OOMKilled 등 7개 상태 기준 정의.",
              "랜덤 suffix 파드명을 설정 기반 패턴 매칭으로 식별. 13개 파드 × 7개 상태 = 91개 metricType 표준화. PodStatus enum으로 severity 등급 관리, HTML 메일 템플릿 적용. 커밋 7건, +1,245/-349 LOC.",
            ],
          },
          {
            title: "OpenStack 서비스 상태 변화(SVC-STATUS) 동적 감지",
            bullets: [
              "하드코딩된 Prometheus URL 대신 Redis에서 모든 공급자 URL을 동적 조회해 SVC-STATUS 변화 감지. 공급자 추가 시 코드 변경 없이 모니터링 대상 자동 확장.",
              "서비스 상태값 enum 정의, 알림 메시지에 공급자명 포함. 커밋 4건, 변경 파일 12개.",
            ],
          },
        ],
      },
      {
        title: "공통 RBAC 권한 모델 설계",
        summary:
          "cb_role, cb_rmenu, cb_role_rmenu, cb_api, cb_rmenu_api 5개 테이블 구조로 역할-메뉴-API 권한 모델 설계.",
        subItems: [
          {
            title: "권한 모델 및 API 구현",
            bullets: [
              "Provider/Project 자원 범위 기준 권한 분기 로직 포함. 역할별 메뉴 조회, API 경로별 접근 가능 역할 목록 조회 등 RBAC 관련 API 7개 구현. 변경 파일 89개, +5,173 LOC.",
              "권한 데이터 변경 시 재기동 없이 실시간 반영 가능한 캐시 리로드 컨트롤러 별도 구성.",
            ],
          },
        ],
      },
      {
        title: "OpenStack 기반 로드밸런서 오토스케일링 시스템",
        summary:
          "OpenStack Heat 비활성화로 수동 Scale-Out(평균 10–15분)을 수행하던 문제를 자동화 스케줄러로 해결.",
        subItems: [
          {
            title: "상태 머신 기반 비동기 스케일링 설계",
            bullets: [
              "DecisionJob(30초)과 StatusHandlerJob(15초) 분리로 판단과 실행이 서로를 블로킹하지 않는 구조 설계.",
              "ScalingStatus enum 기반 상태 머신(READY → OUT_CREATING_VOLUME → OUT_CREATING_INSTANCE → OUT_COMPLETED)으로 Scale-Out/In 전 과정 DB 상태값으로 추적.",
              "OpenStack Nova API 400 오류(imageRef·block_device_mapping_v2 중복) → 인스턴스 ACTIVE 확인 후 볼륨 별도 부착으로 구조적 실패 원인 제거. 커밋 12건+, +1,600 LOC+.",
            ],
          },
        ],
      },
    ],
  },
  {
    company: "이안에스아이티",
    role: "시스템개발",
    start: "2022.01",
    end: "2024.08",
    description:
      "Java/Python 기반 웹 풀스택·백엔드 개발, DB 설계, CI/CD 구축, 국토교통부 과제 연구개발 수행.",
    items: [
      {
        title: "건축자재 내화구조 통합관리 시스템",
        summary:
          "국토교통부·건설기술연구원 과제. Spring Boot 3, MyBatis, PostgreSQL, Docker, Jenkins 기반 통합관리 웹/앱 서비스 개발. (2023.05–2024.07)",
        subItems: [
          {
            title: "성능 개선 및 CI/CD 구축",
            bullets: [
              "VIEW 기반 권한 설계로 쿼리 처리 속도 30% 향상, 검색 쿼리 최적화(서브쿼리 JOIN 전환)로 검색 속도 50%+ 향상.",
              "Polling 기반 알림을 SSE로 전환해 서버 통신 감소 및 사용자 경험 개선.",
              "Jenkins CI/CD 구축으로 배포 시간 20% 단축.",
            ],
          },
        ],
      },
      {
        title: "KT Genieverse@Home 무선 품질 측정",
        summary:
          "KT. Django 기반 JOB 관리 시스템 및 관리자 페이지 개발. (2022.01–2022.06)",
        subItems: [
          {
            title: "컨테이너 기반 폐쇄망 배포",
            bullets: [
              "Docker/Nginx 기반 폐쇄망 배포로 컨테이너 배포 시간 30% 단축, 작업 오류 25% 감소.",
            ],
          },
        ],
      },
      {
        title: "AI 테스트베드 디지털트윈 · 차세대 디지털 국토정보",
        summary:
          "한국국토정보공사. Spring, PostgreSQL/PostGIS, GeoServer, Cesium.js 기반 3차원 도시공간 통합 뷰어 개발. (2023.06–2024.07)",
        subItems: [
          {
            title: "공간정보 시각화 및 통신 방식 최적화",
            bullets: [
              "Polling·SSE·Socket 방식 비교 분석 후 최적 통신 방식 적용으로 서버 자원 30% 개선.",
              "PostGIS 기반 공간 쿼리 및 GeoServer WMS 레이어 연동으로 3D 공간정보 실시간 렌더링 구현.",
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
    category: "Infrastructure",
    items: ["Kubernetes", "Docker", "OpenStack", "Jenkins", "Nginx"],
  },
  {
    category: "Monitoring",
    items: ["Prometheus", "Grafana"],
  },
  {
    category: "ETC",
    items: ["Git", "REST API", "SSE", "JWT", "Linux"],
  },
];
