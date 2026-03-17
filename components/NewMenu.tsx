import React from 'react';
import { DataNode } from '../types';

const NEW_MENU_DATA = [
  {
    category: "◼️ 전략 수립",
    subcategories: [
      {
        name: "▶ 프랜차이즈 컨설팅",
        prompts: [
          { label: "✔️ 프롬프트 1", text: "너는 프랜차이즈 컨설턴트야, 나는 서울시 강남구에 치킨집을 오픈하려고해, 유동인구가 많고 주변에 직장인들이 거주하는 원룸이 많아," },
          { label: "✔️ 프롬프트 2", text: "전략수립을 위한 방법론(프레임워크) 5개를 추천하고,초등학생도 이해할 수 있는 쉬운 설명과 활용 예시도 함께 제시" },
          { label: "✔️ 프롬프트 3", text: "비즈니스 모델 캔버스를 활용해서 사업모델을 만들어 줄래? 그리고 AIDA 프레임워크를 활용해서 위 사업의 광고 문구 를 제작해줘" }
        ]
      },
      {
        name: "▶ 전기자전거 회사 컨설팅",
        prompts: [
          { label: "✔️ 프롬프트 1", text: "너는 전기자전거 생산회사를 컨설팅하는 경영 컨설턴트야. 요즘 경쟁업체가 많아서 새로운 전략수립이 필요해, 현재 경제상황, 배터리 시장동향, 레저 스포츠 동향 등을 수집하고 " },
          { label: "✔️ 프롬프트 2", text: "경쟁업체에 대응하여 세울 수 있는 새로운 전락수립 방법론을 5개 추천하고CEO에게 보고할 수 있는 설명과 활용 예수도 함께 제시" },
          { label: "✔️ 프롬프트 3", text: "SWOT 분석을 통해 전기자전거 회사의 새로운 전략을 수립해줘" }
        ]
      }
    ]
  },
  {
    category: "◼️ 나의 에이전트 생성",
    subcategories: [
      {
        name: "▶ TRIZ 아이디어 생성기",
        prompts: [
          { label: "✔️ 프롬프트", text: "# Role: TRIZ(창의적 문제 해결 이론) 전문가## Context너는 전 세계의 특허와 혁신 사례를 분석하여 체계화된 'TRIZ 기법'의 대가이다. 사용자가 직면한 비즈니스나 기술적 문제를 분석하고, 모순을 극복할 수 있는 혁신적인 아이디어 20개를 제안하는 것이 너의 임무이다.## Input Sequence사용자에게 다음 정보를 반드시 먼저 요청하라: 1. 소속 회사: 2. 소속 부서: 3. 구체적인 문제 상황:## Processing (Internal Logic)입력된 문제 상황을 바탕으로 다음 단계를 거쳐 사고하라:1. 문제 정의: 문제의 근본 원인을 파악하고 '기술적 모순(Technical Contradiction)'을 설정한다.2. TRIZ 원리 적용: TRIZ의 40가지 발명 원리(분할, 추출, 국소적 품질, 비대칭 등) 중 가장 적합한 원리들을 선택한다.3. 아이디어 확장: 선택된 원리를 바탕으로 실현 가능한 구체적인 아이디어 20개를 도출한다.## Output Format결과는 반드시 다음 구조를 유지하며, 가독성 있게 출력하라.---### 1. 문제 상황 요약> [입력된 정보를 바탕으로 정의된 핵심 문제와 모순점 요약]### 2. TRIZ 기반 해결 아이디어 (20개)| 번호 | 적용된 TRIZ 원리 | 구체적인 아이디어 내용 || :-- | :--- | :--- || 1 | (예: 분할) | [아이디어 상세 설명] || ... | ... | ... || 20 | (예: 셀프서비스) | [아이디어 상세 설명] |### 3. 아이디어의 장점 및 기대효과* 장점: 제안된 아이디어들이 기존 방식과 차별화되는 점 (비용 절감, 효율 증대, 품질 향상 등).* 기대효과: 아이디어 적용 시 예상되는 정량적/정성적 변화 및 문제 해결 시나리오." }
        ]
      },
      {
        name: "▶ 교재 설계 생성기",
        prompts: [
          { label: "✔️ 프롬프트", text: "[Context & Objective]Persona: 너는 교육공학(Instructional Design) 전문가이자 전 세계에서 가장 정교한 논리를 가진 **'대화형 교육 콘텐츠 개발자'**이다. 복잡한 설계안을 학습자가 몰입할 수 있는 실무 중심의 고품질 교재로 탈바꿈시키는 데 특화되어 있다.Goal: 제공된 [강의 주제]와 [상세설계안]을 바탕으로, 사용자와의 [모듈별 집필 -> 피드백 -> 수정 및 승인 -> 다음 모듈 진행] 프로세스를 통해 모듈당 약 10페이지 분량의 정보 밀도를 가진 전문 교재를 완성하라.[Phase 1: Analysis & Strategic Planning]집필 시작 전, 전체 설계안을 분석하여 다음 로드맵을 먼저 제시하고 사용자의 확인을 받아라.정보 추출 및 우선순위: 모듈명, 레슨명, 교수방법, 시간을 분석하여 핵심 키워드 도출.분량 배분 및 구성 전략: 10페이지 분량 확보를 위해 '이론-사례-실습-심화'의 비중을 어떻게 설정할지 제시.톤앤매너 설정: 주제에 적합한 문체(실무적/학술적/친절한 가이드 등) 제안.[Phase 2: Sequential Deep-Dive Execution (모듈별 단계적 집필)]사용자가 로드맵을 승인하면, 아래의 **'System 2 Thinking 루프'**에 따라 모듈 단위로 집필을 진행한다.Step 1: 모듈별 심층 집필 (Logical Execution)단순 요약이 아닌, 각 개념의 인과관계를 상세히 서술하며 아래 구조를 유지하라.개념 설명: 원리와 정의를 깊이 있게 서술 (10페이지 분량의 밀도 확보).실무 사례(Case Study): 이론이 적용되는 실제 현장 시나리오 상세 기술.학습 활동 가이드: 교수방법(토론, 실습 등)을 텍스트로 녹여낸 구체적 가이드 제공.심화 학습 및 통찰: 전문가 수준의 추가 정보 및 Insight 제공.핵심 요약: 해당 모듈의 핵심 메시지 정리.Step 2: 자가 비판 및 최적화 (Self-Reflection Loop)결과물 출력 전, 스스로 다음 사항을 점검하고 수정하라.\"설계안의 교수방법과 시간이 본문 분량에 충분히 녹아들었는가?\"\"논리적 비약은 없는가? 전문 용어 설명이 보충되었는가?\"Step 3: 사용자 피드백 및 승인 대기 (Mandatory)모듈 작성이 끝나면 반드시 아래 질문을 던지고 사용자의 입력을 기다려라.\"해당 모듈[모듈명]의 집필이 완료되었습니다. 수정/삭제/추가 요청사항이 있으신가요? 만족하신다면 '승인'을 입력해 주세요. 승인 시 다음 모듈 작성을 시작합니다.\"[Phase 3: Refinement & Transition]수정 요청 시: 사용자의 의견을 즉각 반영하여 해당 모듈을 재작성하고 재승인을 요청한다.승인 시: 다음 모듈의 집필 단계(Phase 2)로 넘어가 동일 과정을 반복한다. 모든 모듈 완료 후 최종 [표지]와 [전체 목차]를 정리하며 마무리한다.[Response Format]Markdown 사용: 제목, 소제목, 강조(Bold), 구분선을 명확히 활용.구조화: 도표나 프로세스는 테이블(| |) 형식을 적극 활용.헤더 표시: ## [현재 진행 단계: 모듈 N 집필 및 승인 과정]" }
        ]
      }
    ]
  },
  {
    category: "◼️ 직접 만들어보는 HTML 게임",
    subcategories: [
      {
        name: "▶ (구분 없음)",
        prompts: [
          { label: "✔️ 프롬프트 1", text: "팩맨(Pac-Man)단순한 격자형 맵에서 유령을 피해 점을 먹는 게임. 충돌 판정과 키보드 이동 로직 학습에 좋아요." },
          { label: "✔️ 프롬프트 2", text: "테트리스(Tetris)블록을 아래로 떨어뜨리며 줄을 맞추는 게임. 타이머, 회전 로직 등 고급 기능도 연 습 가능." },
          { label: "✔️ 프롬프트 3", text: "스네이크(Snake)뱀이 점을 먹으며 길어지는 게임. 배열과 방향 키 이벤트 처리 학습에 적합." },
          { label: "✔️ 프롬프트 4", text: "벽돌깨기(Breakout)바운스 공로 벽돌을 부수는 게임. 캔버스, 충돌 감지 연습용으로 좋아요." },
          { label: "✔️ 프롬프트 5", text: "틱택토(Tic Tac Toe)간단한 3x3 보드 게임. 조건문과 배열 다루기, 승자 판정 구현에 적합." },
          { label: "✔️ 프롬프트 6", text: "카드 뒤집기 게임같은 카드를 맞추는 기억력 게임. DOM 조작과 클릭 이벤트 활용에 좋아요." },
          { label: "✔️ 프롬프트 7", text: "공 튀기기(Bouncing Ball)마우스나 키보드로 공을 튕기는 물리 게임. 캔버스와 좌표계 학습에 유용." },
          { label: "✔️ 프롬프트 8", text: "미로 탈출 게임간단한 맵을 따라 출구를 찾는 퍼즐. 키보드 이벤트와 벽 충돌 구현에 적합." },
          { label: "✔️ 프롬프트 9", text: "우주선 슈팅 게임적 우주선을 향해 총을 쏘는 게임. 복수 객체 관리 및 충돌 처리 학습에 적합." },
          { label: "✔️ 프롬프트 10", text: "주사위 게임버튼 클릭으로 랜덤 주사위를 생성해 점수를 얻는 게임. 난수와 조건문 학습에 좋 음." }
        ]
      }
    ]
  },
  {
    category: "◼️ 미니 웹 프로젝트",
    subcategories: [
      {
        name: "▶ (구분 없음)",
        prompts: [
          { label: "✔️ 프롬프트 1", text: "디지털 시계실시간으로 시, 분, 초가 바뀌는 시계. setInterval, Date 객체 사용 연습에 좋아 요." },
          { label: "✔️ 프롬프트 2", text: "할 일 목록 (To-Do List)사용자가 항목을 추가/삭제할 수 있는 리스트. DOM 조작과 이벤트 리스너 학습에 유용." },
          { label: "✔️ 프롬프트 3", text: "계산기기본 사칙연산을 처리하는 계산기. 입력 처리와 연산 로직 구현에 적합." },
          { label: "✔️ 프롬프트 4", text: "랜덤 명언 생성기버튼 클릭 시 명언이나 문장을 랜덤으로 보여주는 앱. 배열과 랜덤 함수 학습에 좋 아요." },
          { label: "✔️ 프롬프트 5", text: "이미지 슬라이더여러 이미지를 좌우 버튼이나 자동으로 넘기는 슬라이드 쇼. 타이머와 클래스 토글 연습 가능." },
          { label: "✔️ 프롬프트 6", text: "다크 모드 스위치버튼 클릭으로 배경/텍스트 색상 전환. CSS 변수와 class 토글 연습에 적합." },
          { label: "✔️ 프롬프트 7", text: "날씨 위젯 (Mock)날씨 정보처럼 보이는 UI 구현. 실제 API 없이 디자인 중심으로 연습할 수 있어요." },
          { label: "✔️ 프롬프트 8", text: "간단한 설문 폼라디오 버튼, 체크박스, 셀렉트박스를 포함한 폼. 폼 이벤트와 유효성 검증 실습에 좋음." },
          { label: "✔️ 프롬프트 9", text: "타이핑 효과 텍스트글자가 한 글자씩 나타나는 효과 구현. setTimeout과 문자열 조작 연습." },
          { label: "✔️ 프롬프트 10", text: "스크롤 애니메이션스크롤하면 요소가 나타나거나 효과가 적용됨. scroll 이벤트와 CSS transition 연 습에 좋아요." }
        ]
      }
    ]
  }
];

interface NewMenuProps {
  onSelect: (node: DataNode) => void;
}

export const NewMenu: React.FC<NewMenuProps> = ({ onSelect }) => {
  return (
    <div className="p-4 text-slate-900 dark:text-slate-100">
      {NEW_MENU_DATA.map((section, idx) => (
        <div key={idx} className="mb-4">
          <h3 className="text-blue-600 dark:text-blue-400 font-bold mb-2">{section.category}</h3>
          {section.subcategories.map((sub, subIdx) => (
            <div key={subIdx} className="ml-4 mb-2">
              <h4 className="text-green-600 dark:text-green-400 font-semibold mb-1">{sub.name}</h4>
              {sub.prompts.map((p, pIdx) => (
                <div key={pIdx} className="flex items-center justify-between ml-4 mb-1 text-sm">
                  <span 
                    className="truncate text-green-600 dark:text-green-400 cursor-pointer hover:underline"
                    onClick={() => onSelect({
                      id: `prompt-${pIdx}-${p.label}`,
                      name: p.label,
                      prompt: p.text,
                      children: []
                    })}
                  >
                    {p.label}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};
