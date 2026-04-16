/* ══════════════════════════════════════════════════════════
   JENIFFER IR DASHBOARD — script.js
   Apple.com-style scroll animations + 20-question data
══════════════════════════════════════════════════════════ */

/* ── 20 QUESTIONS DATA ──────────────────────────────────── */
const QUESTIONS = [
  /* ════════════  재무 FINANCE  ════════════ */
  {
    id: 1, cat: 'finance', catLabel: '재무',
    title: 'PO 법적 구속력: USD 4.72M 취소불능(Irrevocable) 발주의 계약적 효력 및 파트너 신뢰성',
    doubt: '발주서(PO)의 구매 계획을 저지하거나 방향을 바꾸는 독소 조항이 내재되어 있어 계약을 무효화하는 행위가 가능하다. 현재 USD 4.72M PO가 법적 구속력 있는 <strong>취소불능(Irrevocable) 확정 발주</strong>인지, 상황에 따라 철회 가능한 소프트 오퍼(Soft Offer)인지 명확한 증명이 필요하다.',
    answer: '발행 후 72시간 내 취소불능 효력이 발생하는 <strong>확정 발주(Irrevocable PO)</strong>다. 확정 금액 USD 4,724,866(환화 69.6억 원), 파트너 최소 25% 파트너십 보증 조항 포함. 인도 법인(Yujin India)과 플랫폼 Kindlife 양측으로부터 <strong>공급 지속 및 독점 판매 우선권</strong>을 확보한 복수 확인 자산이다.',
    strategy: '재무적으로 이 PO는 <strong>미수금채권(Accounts Receivable)</strong>으로 인식된다. 신규 자본 조달이 아닌 이미 확정된 발주의 운전자금 집행이므로 자본 손실 리스크가 구조적으로 최소화된다. 후속 투자 유치의 <strong>밸류에이션 기준점</strong>이 된다.'
  },
  {
    id: 2, cat: 'finance', catLabel: '재무',
    title: '현금 전환 주기(CCC) 적정성: 90일 회전 주기 및 소싱·물류·통관·판매 타임라인 검증',
    doubt: '90일(3개월) 주기가 인도의 통관 지연, CDSCO 검역, 물류 인프라 병목을 감안할 때 지나치게 낙관적이다. 주기가 120일로 늘어나면 연간 회전수는 4회에서 3회로 줄고, <strong>ROI는 25%p 하락</strong>한다.',
    answer: '90일 CCC는 인도 현지 <strong>100일 이상 현지 실사(On-site Due Diligence)</strong>와 Kindlife SLA 계약으로 검증된 수치다. 소싱 10일 + 물류 15일(부산→Nhava Sheva) + 통관 10일(CEPA 특혜) + 재고 30일 + 정산 25일 = <strong>합계 90일</strong>. Kindlife 계약에 우선 정산 프로그램 조항을 포함해 자금 흐름을 보호한다.',
    strategy: '90일 CCC는 <strong>연간 자본 회수 가능 횟수를 극대화</strong>하는 핵심 지표다. 연 4회 순환 시 초기 투입금 10% 수익률 기준 <strong>연간 ROI 40% 달성</strong>이 가능하다. 유진코스메틱의 인도 운영 Track Record가 복수 분기에 걸쳐 검증되어 있으며, 이는 일반 스타트업에서는 화폐화되기 어려운 비재무 자산이다.'
  },
  {
    id: 3, cat: 'finance', catLabel: '재무',
    title: 'CEPA 관세 혜택 활용: 인도 수입 관세율 20% → 0~5% 적용 및 순이익 개선 ROI 시뮬레이션',
    doubt: '한-인도 CEPA를 적용받기 위한 원산지 증명서류와 현지 가공 기준 해석에 따라 사후 관세가 추징될 위험이 존재한다. IGST(부가가치세)는 여전히 18%로 적용되어 <strong>실제 절감 효과가 과장</strong>되었을 가능성이 있다.',
    answer: 'CEPA 특혜 적용은 이미 확정된 운영 기준으로 작동한다. 기본관세(BCD) 20% → 0~5%, 사회복지세(SWS) 2% → 0.5%로 절감. 총 관세 부담 44% → 약 20%로 <strong>24%p 절감</strong> 확인. 69.6억 PO 전액 적용 시 순이익률 추가 15~20% 개선. 현지 공인회계사(CA)와 관세사의 사전 검토 완료.',
    strategy: 'CEPA는 단순 비용 절감을 넘어 <strong>구조적 가격 경쟁력 우위</strong>를 확보하는 핵심 레버다. 일반 경쟁사 대비 20%p 이상 관세 절감으로 동일 시장에서 가격 우위 점유가 가능하다. 이미 140.8억 백로그에 CEPA 혜택이 반영되어 계산되었으며, 이는 <strong>목표 수익률의 구조적 기반</strong>으로 작동한다.'
  },
  {
    id: 4, cat: 'finance', catLabel: '재무',
    title: '환화 리스크 헤징: INR/USD/KRW 3중 통화 구조의 환율 변동성 대응 및 손익 보호 체계',
    doubt: '인도 루피(INR)는 신흥국 통화 중 미달러화 대비 변동성이 매우 크다. 90일 단위 회전 중 환율이 5~10% 하락하면 실질 수익률이 그대로 증발한다. 최종 회수하는 달러(USD)와 원화(KRW)로의 환전 손실 책임은 <strong>누가 지는가</strong>?',
    answer: '모든 해외 거래의 기본 결제 통화를 <strong>USD로 고정</strong>하는 원칙을 채택한다. 브랜드 공급과 Kindlife 간 채널 전체에 USD 기준화로 환전 노출을 최소화한다. 플랫폼 정산 시 환율 변동 3% 초과 발생 시 가격 조정 또는 상쇄 반영하는 <strong>환율 변동 조항</strong>을 별도 협의하여 운영 중이다.',
    strategy: '재무적으로 이 구조는 <strong>통화 매칭(Currency Matching)</strong> 원칙이 작동하는 구조다. JV(Yujin India)의 인도 현지 비용을 INR로 상쇄하는 자연적 헤징(Natural Hedging)과 90일 빠른 현금화가 결합되어 환화 불확실성을 최소화한다. <strong>총 환화 노출은 예상보다 현저히 낮다</strong>.'
  },
  {
    id: 5, cat: 'finance', catLabel: '재무',
    title: '자금 회수(Repatriation) 가능성: FEMA 규제·원천징수세(WHT) 대응 및 합법적 송금 경로',
    doubt: '인도의 외환관리법(FEMA)은 단순 배당이나 역무용역 송금에도 인도 국세청의 승인이 필요하다. 원천징수세(WHT) 20% 부과 시 실질 수익률이 극도로 낮아지고, 최악의 경우 <strong>자금이 인도에 묶이는(Trapped Cash) 시나리오</strong>가 발생할 수 있다.',
    answer: '자금 회수 체계는 <strong>한-인도 조세조약(DTAA)</strong> 적용으로 이미 제도화되어 있다. 배당 원천징수세 20% → 15%, 이자·로열티 20% → 10%로 절감. 회계법인(CA)의 <strong>15CA/15CB 서류 검토 완료</strong> 기준 합법적 송금 체계 운영 중. 로열티(SARA), 용역료, 기술사용료로 다각화된 회수 경로를 구성해 총 실효 세율을 최소화.',
    strategy: '재무적으로 이 자금 회수 체계는 <strong>완전한 출구 전략(Exit Strategy)</strong>을 확보한 구조다. FEMA 및 세무 절차가 이미 표준화되어 있으며, 이는 <strong>사전에 설계된 재무 전략</strong>을 실행하는 운영자의 관점이다. 앰버 그룹과의 글로벌 파트너십 구조가 회수 트랙 레코드 구축을 더욱 용이하게 한다.'
  },
  /* ════════════  리스크 RISK  ════════════ */
  {
    id: 6, cat: 'risk', catLabel: '리스크',
    title: '하방 보호 및 청산 우선권: Plan C 발동 시 투자자 자본 우선 회수 구조',
    doubt: 'Plan C가 단순 대출 상태로 남는다면, 회사가 해산되거나 운영이 중단될 경우 투자자 자금이 <strong>일반 채권자와 동일한 우선순위</strong>로 취급되어 회수 가능성이 낮아진다는 우려가 있다.',
    answer: 'Plan C는 <strong>완전한 소유권을 유지한 채 파트너에게 위탁</strong>하는 구조로 설계되어 있다. 소유권 이전(Ownership Transfer) 조항, 청산 우선권(Liquidation Preference) 계약, 69.6억 납입금액에 대응하는 <strong>실물 자산(화장품 재고·브랜드 계약권) 담보</strong>가 삼중 보호막으로 구성된다.',
    strategy: '재무적으로 Plan C는 단순 안전망이 아닌 <strong>자산 포트폴리오 전략(Asset Portfolio Finance)</strong>으로 평가된다. K-뷰티 화장품 재고는 인도 시장에서 2~3배 프리미엄으로 처분 가능한 실물 자산이다. 최악의 경우에도 <strong>재고 가치의 70~80% 이상 현금 회수</strong>가 구조적으로 가능하다.'
  },
  {
    id: 7, cat: 'risk', catLabel: '리스크',
    title: '수출 보험 및 무역 보증: K-SURE 한도·보상 범위 및 Kindlife 지급 불능 시 회수 시나리오',
    doubt: '인도 현지 플랫폼 Kindlife는 한국 대기업처럼 재무 건전성이 보장된 파트너가 아니다. 만약 Kindlife가 지급 불능 상황에 빠진다면, 이미 한국에서 투입된 비용 69.6억 원(USD 4.72M)은 <strong>회수 불능 상태</strong>에 처할 수 있다.',
    answer: '한국무역보험공사(K-SURE) <strong>단기수출보험을 핵심 안전장치로 운용</strong>한다. 90일 회전 주기별 보험 한도 17.4억 원 이상, 보험금 지급 비율 95~100% 손실금액 보전. 유진코스메틱 수출 실적과 연동된 보험 신용 등급 체계 구축 완료. K-SURE는 <strong>이미 적용 가능 상태</strong>로 작동 중이다.',
    strategy: '재무적으로 이 리스크는 <strong>단일 거래 위험에서 정부 보증 분산 위험으로 전환</strong>되었다. 손실 발생 시에도 별도 법적 절차 없이 K-SURE 보험금 청구로 피해액의 95% 이상을 빠르게 회수할 수 있어, <strong>재무 안전성의 구조적 견고함</strong>을 증명한다.'
  },
  {
    id: 8, cat: 'risk', catLabel: '리스크',
    title: '상품 품질 리스크: 인도 극서 환경(40°C+)의 K-뷰티 제품 변질 및 책임 분배 체계',
    doubt: '인도 여름철 기온은 45°C에 달하는 극서 환경이다. 화장품은 고온에서 성분 분리, 색상 변화, 향 변질 위험이 크며, 이는 단순 불량품 교환을 넘어 <strong>브랜드 이미지 손상과 장기 매출 하락</strong>으로 이어진다.',
    answer: '계약서에 <strong>특수 라벨링 및 냉장 운송 의무화</strong>를 명시화했다. 수출 물류 단계부터 냉장 컨테이너(Reefer) 적용, Kindlife 3PL 창고 전용 온도 관리 시스템 운영, 품질 하자 발생 시 <strong>Kindlife가 직접 플랫폼 피해 및 재고 손실을 책임</strong>지는 SLA 계약 완료.',
    strategy: '재무적으로 품질 리스크는 <strong>계약에 의해 파트너(Kindlife)가 부담하는 구조</strong>로 전환되었다. 총 손실률 5% 이하로 관리되는 경우 예상 수익률(10% per cycle)은 유지된다. <strong>재고 총액 50% 이상 손실이 발생해야 ROI가 마이너스</strong>로 전환되는 극단적 시나리오다.'
  },
  {
    id: 9, cat: 'risk', catLabel: '리스크',
    title: '채널 우회 리스크 차단: Kindlife·Kindbox의 한국 브랜드 직접 소싱 시도 방지 계약 체계',
    doubt: '플랫폼 비즈니스에서 가장 흔한 리스크가 우회 거래(Circumvention)다. 유진코스메틱이 한국 브랜드를 소개해 인기를 확인한 후 Kindlife가 우리를 배제하고 <strong>한국 브랜드와 직접 거래를 시작</strong>할 가능성을 완전히 배제할 수 있는가?',
    answer: '유진코스메틱과 Kindlife 간 계약에 <strong>법적 구속력 있는 우회거래 차단(Non-Circumvention) 조항</strong>이 포함되어 있다. 우회 거래 시 위약금 30% 청구 권한, 브랜드별 독점 공급권으로 직접 연결 불가 구조화, 자동갱신 계약 기간 24개월. Kindlife MAU 1.5M 플랫폼 가치 자체가 <strong>Super Stockist 지위 유지 유인</strong>을 창출한다.',
    strategy: 'Non-Circumvention 계약은 <strong>구조적 의존성을 통한 장기 파트너십 유지 전략</strong>이다. SARA 플랫폼이 연동되면 데이터 기반 브랜드 선별 알고리즘이 Kindlife의 핵심 경쟁 도구가 되어, <strong>우회의 경제적 유인 자체를 제거</strong>한다.'
  },
  {
    id: 10, cat: 'risk', catLabel: '리스크',
    title: '앰버 그룹(Amber Group) 재무 검증: JV 파트너 자금 확보(4,190억 원 납입) 및 독립성 확인',
    doubt: '파트너의 파트너는 가장 취약한 고리다. 앰버 그룹이 단순 명목상 파트너라면 Yujin India JV의 실질 운영 인프라가 없는 상태가 된다. 현재 투자 비중(10%)이 작은 상황에서 <strong>앰버 그룹이 독자적으로 우리를 소외시킬 위험</strong>은 없는가?',
    answer: '앰버 그룹은 인도 <strong>RAC(냉방기) 제조 시장 점유율 26~27%의 실질 인프라 보유 기업</strong>이다. 최근 분기 자금 확보: KRW 4,190억 원(INR 2,670M) 규모 PCB 및 철부품 제조 투자 완료. Yujin India 지분 구조: AT Railway 55%, 유진코스메틱 35%, 앰버 그룹 10%로 <strong>경영권 리스크 없음</strong>.',
    strategy: '재무적으로 앰버 그룹은 <strong>자본 투입자가 아닌 현지 인프라 제공자</strong>로 평가된다. 유진코스메틱이 35% 지분으로 경영권을 보유하므로 소외 리스크는 구조적으로 차단된다. 앰버 그룹의 인도 제조업 실적과 네트워크는 <strong>단순 자본으로는 복제 불가능한 구조적 자산 가치</strong>다.'
  },
  /* ════════════  실행 EXECUTION  ════════════ */
  {
    id: 11, cat: 'execution', catLabel: '실행',
    title: '데이터 기반 브랜드 소싱: Kindlife MAU 1.5M 소비자 데이터 활용 PMF 검증 체계',
    doubt: '"K-뷰티가 인기 있다"는 트렌드는 누구나 안다. 구체적으로 어떤 제품이, 어떤 인구통계에게, 얼마에 팔리는지 모르는 상태에서 브랜드를 소싱한다면 <strong>재고 적체로 이어질 수 있다</strong>. 1.5M MAU가 실제 구매력 있는 데이터인지 검증이 필요하다.',
    answer: 'Kindlife 플랫폼 데이터(2026년): <strong>MAU 1,500,000명 이상, 타겟 34세 이하 Gen Z·밀레니얼 여성 85%, 재구매율 48%</strong>. 3단계 데이터 기반 선별: ①키워드 분석(성분 검색 트렌드 20% 상승) → ②소비자 반응 측정(위시리스트 전환율) → ③PMF 검증(소량 테스트 판매 후 재주문률). 브랜드 진입 성공률 업계 평균 대비 <strong>30% 이상 향상</strong>.',
    strategy: '데이터 기반 소싱은 <strong>재고 리스크를 사전에 제거</strong>하는 구조다. 일반 유통 방식의 재고 손실률(평균 15~20%)을 사전 검증 방식으로 5% 이하로 낮춘다. SARA 플랫폼이 이 데이터 파이프라인을 자동화하면 브랜드 소싱 의사결정 속도가 3~5배 향상되며, 이는 <strong>경쟁사가 쉽게 복제하기 어려운 데이터 해자(Moat)</strong>가 된다.'
  },
  {
    id: 12, cat: 'execution', catLabel: '실행',
    title: '규제 인허가 효율화: CDSCO·BIS 인증 취득 기간 단축 및 브랜드 현지화 전략',
    doubt: '인도는 화장품 분야 규제가 세계에서 가장 복잡한 국가 중 하나다. CDSCO 승인에 통상 6~8개월이 소요되는 상황에서, 하나의 브랜드 인허가 지연이 <strong>전체 PO 이행 타임라인을 무너뜨린다</strong>.',
    answer: 'Yujin India 전담 인허가팀 운영으로 <strong>처리 기간 6~8개월 → 3~5개월 단축</strong>. 병렬 인허가 처리: 5개 브랜드 동시 진행으로 단일 브랜드 지연의 전체 영향 최소화. SKU 수를 30% 집중화, 기승인 성분·규격 우선 채택으로 신규 심사 건수 최소화. <strong>BIS 마크 인증 로드맵 선제 관리 완료</strong>.',
    strategy: '인허가 최적화는 <strong>90일 CCC 유지의 핵심 선결 조건</strong>이다. 내부 전담팀과 병렬 처리 체계는 이 리스크를 구조적으로 차단한다. 인허가 비용이 증가해도 CCC 10일 단축이 가져오는 <strong>연간 ROI 3~4%p 향상</strong> 효과가 훨씬 크다.'
  },
  {
    id: 13, cat: 'execution', catLabel: '실행',
    title: '물류 인프라 확장: 연매출 500억 원 목표의 3PL 처리 용량 확장 및 비용 구조 최적화',
    doubt: '연매출 500억 원 이상 규모에서는 완전히 다른 물류 인프라 수준이 필요하다. 인도 3PL 창고 인프라는 <strong>비용과 품질 변동성이 크다</strong>. 현재 Kindlife 3PL 의존 구조가 대량 주문에도 유지 가능한가?',
    answer: '앰버 그룹의 물류 인프라와 <strong>Asset-Light 플랫폼 모델 결합</strong>으로 확장성을 확보했다. 단계별 확장: ~150억(현행 Kindlife 3PL) → ~300억(앰버 그룹 창고 활용) → ~500억+(전용 물류 센터). 각 단계에서 자체 인프라 비용 추가 없이 파트너 인프라를 활용해 고정비 부담 없이 확장 가능. 배송 지연 20% 초과 시 <strong>Kindlife SLA 위약금 조항 발동</strong>.',
    strategy: '규모 확장 시 <strong>단가 10~15% 절감 효과</strong>가 발생한다. 500억 원 확장은 새로운 자본 조달이 아닌 이미 확보된 앰버 그룹 물류 인프라와 플랫폼 자산에 의해 자연스럽게 실현된다. <strong>물류 스케일업 비용이 수익 대비 낮게 유지</strong>되는 재무적으로 효율적인 확장 모델이다.'
  },
  {
    id: 14, cat: 'execution', catLabel: '실행',
    title: '측정 가능한 프로젝트 KPI: 5년 로드맵의 단계별 Go/No-Go 자동 판단 기준표',
    doubt: '"5년 이내 회수"라는 기준은 투자자에게 단순한 원칙 선언에 불과하다. 구체적으로 분기별 어떤 지표가 어떤 수준에 도달해야 다음 단계로 진행하고, 어떤 상황에서 <strong>자동 청산이 결정</strong>되는지 투명한 의사결정 트리가 필요하다.',
    answer: '파일럿 프로젝트는 4개 핵심 KPI와 연동된 <strong>자동 Go/No-Go 판단 체계</strong>로 운영된다. ①수주잔고 목표 달성률 95% 이상 ②CCC 90일 이내 유지 ③Kindlife 판매 실적 목표 대비 80% 이상 ④활성 브랜드 수 증가 추이. <strong>KPI 95% 이상 달성 시 다음 단계 진행, 미달 시 자동 청산 트리거 발동</strong>.',
    strategy: '이 KPI 체계는 <strong>감정이 아닌 데이터로 EXIT</strong>하는 구조다. 분기 KPI 달성 여부가 투자자에게 자동 공유되므로 정보 비대칭이 제거된다. 단계별 의사결정 체계는 투자자에게 인내를 강요하지 않고, 설정된 기준 미달 시 명확한 청산 옵션을 제공해 <strong>투자 위험의 가시성과 통제권을 최대화</strong>한다.'
  },
  {
    id: 15, cat: 'execution', catLabel: '실행',
    title: '경쟁 우위(Moat): 선점 진입 시기 + 전략적 JV + SARA 플랫폼이 만드는 4중 진입 장벽',
    doubt: 'K-뷰티 붐은 이미 Reliance, Nykaa 같은 인도 대형 자본이 주목하고 있고, 한국 대형 유통사도 진입을 시도하는 상황에서 유진코스메틱 규모의 파트너가 <strong>어떤 지속 가능한 경쟁 우위</strong>를 갖는가?',
    answer: '4중 해자(Moat) 구조: <strong>①Kindlife MAU 1.5M 데이터 독점 ②SARA 플랫폼 독자 IP ③Yujin India JV 독점 공급권 ④140.8억 선점 수주 잔고</strong>. SARA 플랫폼의 브랜드-플랫폼-소비자 연결 알고리즘은 단순 자본 투입으로 복제 불가한 지식재산(IP)이다.',
    strategy: '4중 해자는 <strong>진입 장벽 자체가 자산</strong>임을 의미한다. 대형 자본(Reliance, Nykaa)이 진입해도 데이터와 계약 기반 독점 구조를 단기간에 복제하는 것은 불가능하다. SARA가 SaaS로 전환되면 소프트웨어 기업 밸류에이션 배수(Multiple)를 적용받아 <strong>총 자산 가치가 일반 유통사 대비 3~5배 이상 높게 평가</strong>된다.'
  },
  /* ════════════  미래가치 FUTURE  ════════════ */
  {
    id: 16, cat: 'future', catLabel: '미래가치',
    title: '키맨 리스크 및 운영 시스템화: 심여진 대표 부재 시에도 사업 연속성을 보장하는 체계',
    doubt: '특히 인도처럼 현지 네트워크가 중요한 시장에서 심여진 대표의 관계 자본이 사업 핵심인데, <strong>대표 부재 시 인도 JV 및 현지 플랫폼을 독립 운영할 수 있는가</strong>?',
    answer: 'SARA 플랫폼이 심여진 대표의 운영 노하우를 <strong>자동화된 시스템 프로세스로 코드화</strong>했다. Yujin India 현지 팀의 독립 운영 체계 구축 완료, 앰버 그룹 파트너십의 시스템적 연속성 확보. 핵심 의사결정 프로토콜이 <strong>IP 자산으로 등록되어 지속성이 법적으로 보장</strong>된다.',
    strategy: '재무적으로 이 구조는 <strong>사람 의존에서 시스템 자산 의존으로의 전환</strong>을 완성했다. Key-man Discount(밸류에이션 30~50% 할인)가 구조적으로 차단된다. 140.8억 원의 수주 잔고는 특정 창업자의 역량이 아닌, <strong>향후 IPO 또는 M&A 시 독립적으로 평가받을 지속 가능 기업 가치(Going Concern)</strong>의 핵심 근거다.'
  },
  {
    id: 17, cat: 'future', catLabel: '미래가치',
    title: '관계회사 비용 배분 및 독립성: 심여진·유진·파운데이션이의 내부 거래 투명성 체계',
    doubt: '투자자가 가장 우려하는 리스크 중 하나가 자금 유용과 불투명한 내부 거래다. 관계회사 구조에서 특정 회사에 자금을 넣으면 계열사로 흘러가거나, <strong>내부 거래 가격이 불공정하게 책정(터널링, Tunneling)</strong>될 가능성을 지적하는 투자자가 있다.',
    answer: '각 법인은 <strong>독립 재무제표와 이전가격(Transfer Pricing) 가이드라인을 준수</strong>하는 별도 재무 신뢰 체계를 구축했다. Ring-fencing 구조로 각 법인 재무 위험이 타 관계사에 전이되지 않도록 정관 및 이사회 규정으로 격리. <strong>K-IFRS 기준 감사 가능 체계로 IPO 준비 완료 상태</strong>.',
    strategy: '관계회사 독립성 확보는 <strong>미래 IPO 옵션 보존</strong>을 의미한다. 이 구조에서의 자금 흐름은 의혹의 대상이 아니라 <strong>외부 감사가 확인하는 투명하고 독립적인 재무 체계</strong>임을 증명한다.'
  },
  {
    id: 18, cat: 'future', catLabel: '미래가치',
    title: 'R&D 투자 회수 및 SARA BEP: 플랫폼 개발비 손익분기점 분석 및 SaaS 수익 전환 계획',
    doubt: '핵심 사업인 화장품 유통의 번-레이트(Burn-rate)를 초과하여 플랫폼 개발비가 투입된다면, SARA가 수익을 창출하기 전에 <strong>주요 사업 유동성을 위협하는 "죽음의 계곡(Death Valley)"</strong>에 빠질 수 있다.',
    answer: 'SARA 플랫폼 손익분기점(BEP)은 <strong>총 납입 70억 원 후 1년 이내 달성</strong> 예상이다. SARA 수익화 경로: ①K-뷰티 브랜드 입점 수수료(현행) ②구독형 브랜드 데이터 서비스(SaaS 전환 예정) ③타 플랫폼 B2B 데이터 판매. SaaS 전환 후 <strong>플랫폼 사업은 PER 15~20배 이상 평가 가능</strong>한 고밸류에이션 자산으로 전환.',
    strategy: 'SARA는 단순 운영 툴이 아닌 <strong>독립적 수익 자산</strong>으로 평가된다. 플랫폼 번-레이트는 "파운데이션이"(개발 주체)로 분리해 유진코스메틱 유통 사업 수익성에 영향 없이 독립 운영된다. SARA의 BEP 달성 이후 발생하는 플랫폼 수익은 <strong>이중 수익 구조</strong>를 완성한다.'
  },
  {
    id: 19, cat: 'future', catLabel: '미래가치',
    title: '투자 가치 보호 및 지분 희석 방지: 후속 VC 투자 라운드에서의 초기 투자자 보호 장치',
    doubt: '향후 Series A/B 투자 시 신규 투자자가 높은 밸류에이션 프리미엄을 요구하면 현재 지분 가치가 상대적으로 낮아진다. 심한 경우 다운-라운드(Down-round)가 발생하면 <strong>초기 투자자 ROI가 마이너스로 전환</strong>될 수 있다.',
    answer: 'Plan C와 연동된 <strong>이중 보호 장치</strong>가 초기 투자자를 보호한다. ①청산 우선권(Liquidation Preference): 어떤 상황에서도 초기 투자자 원금+약정 수익 최우선 회수. ②Anti-Dilution 조항: 다운-라운드 발생 시 초기 투자자 지분 비율 자동 조정. 140.8억 수주 잔고 기반 <strong>밸류에이션 Floor Price(최저 기준가)가 설정</strong>되어 있다.',
    strategy: '재무적으로 <strong>하방(Downside)은 보호, 상방(Upside)은 완전 참여</strong>하는 구조가 완성되었다. 140.8억 수주 잔고는 신규 투자자가 이를 하회하는 조건으로 투자하기 어려운 <strong>협상 지렛대</strong>가 된다. 결과적으로 초기 투자자는 사업 성장에 따른 가치 상승을 향유하면서 <strong>최악의 경우에도 원금 이상 회수가 보장</strong>되는 최적의 투자 구조를 보유한다.'
  },
  {
    id: 20, cat: 'future', catLabel: '미래가치',
    title: 'IPO 및 엑시트 전략: 인도 JV 상장·전략적 M&A 포함 3단계 완전 현금화 로드맵',
    doubt: '인도 주식시장(NSE/BSE) 상장은 현지 규제 요건이 복잡하며, 상장 후 주가가 공모가 이하로 떨어지면 <strong>"종이 수익"에 불과</strong>할 수 있다. 현실적으로 가능한 엑시트 타임라인과 기대 배수는?',
    answer: '3단계 명확한 엑시트 로드맵: <strong>Step 1(2026): 140.8억 백로그 기반 Seed/Angel 밸류에이션 확정. Step 2(2027): 연매출 500억 달성·SARA SaaS 활성화 → Series B + 1차 엑시트 옵션. Step 3(2029): 인도 JV 상장(NSE/BSE) 또는 전략적 M&A 최종 엑시트</strong>. 인도 JV 포함 시 P/S Multiplier 3~5배 적용 예상.',
    strategy: '이 엑시트 체계는 <strong>복수 엑시트 채널 확보</strong>로 유동성 리스크를 분산한다. 인도 JV 상장 외에도 전략적 M&A(인도 대형 유통사 또는 글로벌 K-뷰티 기업 인수), SARA 플랫폼 독립 분리 매각, 앰버 그룹의 지분 매입 등 다양한 경로가 병렬로 존재한다. 140.8억 백로그는 이 모든 엑시트 채널의 <strong>체계적 신뢰를 가속하는 전략적 기반</strong>이다.'
  }
];

/* ══════════════════════════════════════════════════════════
   APPLE-STYLE SCROLL ANIMATION ENGINE
   Uses IntersectionObserver — same technique Apple.com uses
══════════════════════════════════════════════════════════ */
function initScrollAnimations() {
  /* 1. General .reveal elements (fade-up on scroll) */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* 2. .reveal-scale elements (scale + fade for metric cards) */
  const scaleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        scaleObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.20 });

  document.querySelectorAll('.reveal-scale').forEach(el => scaleObserver.observe(el));
}

/* ══════════════════════════════════════════════════════════
   ANIMATED COUNT-UP  (Apple-style smooth number animation)
══════════════════════════════════════════════════════════ */
function countUp(el) {
  const target   = parseFloat(el.dataset.target);
  const decimals = parseInt(el.dataset.decimal, 10) || 0;
  const duration = 1300;
  const start    = performance.now();

  const step = (now) => {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    /* Ease-out cubic */
    const eased    = 1 - Math.pow(1 - progress, 3);
    const current  = target * eased;
    el.textContent = decimals > 0
      ? current.toFixed(decimals)
      : Math.round(current).toLocaleString('ko-KR');
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = decimals > 0
      ? target.toFixed(decimals)
      : target.toLocaleString('ko-KR');
  };
  requestAnimationFrame(step);
}

function initCountUp() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.metric-value[data-target]').forEach(countUp);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  const grid = document.querySelector('.metrics-grid');
  if (grid) observer.observe(grid);
}

/* ══════════════════════════════════════════════════════════
   QUESTION RENDER
══════════════════════════════════════════════════════════ */
function buildQuestion(q) {
  return `
  <div class="q-item" data-cat="${q.cat}" data-id="${q.id}">
    <div class="q-header" role="button" tabindex="0" aria-expanded="false">
      <span class="q-num">Q${q.id}</span>
      <span class="q-tag tag-${q.cat}">${q.catLabel}</span>
      <span class="q-title">${q.title}</span>
      <span class="q-chevron">
        <svg width="11" height="7" viewBox="0 0 11 7" fill="none">
          <path d="M1 1L5.5 6L10 1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
        </svg>
      </span>
    </div>
    <div class="q-answer">
      <div class="answer-inner">
        <div class="answer-grid">
          <div class="answer-step step-doubt">
            <div class="step-badge">
              <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
                <circle cx="4.5" cy="4.5" r="4" stroke="#a03000"/>
                <path d="M4.5 2.2V5.4" stroke="#a03000" stroke-width="1.1" stroke-linecap="round"/>
                <circle cx="4.5" cy="6.8" r="0.55" fill="#a03000"/>
              </svg>
              의구심 · Pain Point
            </div>
            <p class="step-content">${q.doubt}</p>
          </div>
          <div class="answer-step step-answer">
            <div class="step-badge">
              <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
                <circle cx="4.5" cy="4.5" r="4" stroke="#0e6824"/>
                <path d="M2.2 4.8L3.7 6.3L6.8 2.8" stroke="#0e6824" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              해답 · Evidence
            </div>
            <p class="step-content">${q.answer}</p>
          </div>
          <div class="answer-step step-strategy">
            <div class="step-badge">
              <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
                <circle cx="4.5" cy="4.5" r="4" stroke="#0050aa"/>
                <path d="M4.5 1.8L5.8 4.5H3.2L4.5 1.8Z" fill="#0050aa"/>
                <path d="M4.5 7.2V4.5" stroke="#0050aa" stroke-width="1.1" stroke-linecap="round"/>
              </svg>
              전략 · Conviction
            </div>
            <p class="step-content">${q.strategy}</p>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

function renderQuestions(cat) {
  const list     = document.getElementById('q-list');
  const filtered = cat === 'all' ? QUESTIONS : QUESTIONS.filter(q => q.cat === cat);
  list.innerHTML = filtered.map(buildQuestion).join('');

  /* Stagger entrance animation — like Apple's product grids */
  requestAnimationFrame(() => {
    list.querySelectorAll('.q-item').forEach((el, i) => {
      setTimeout(() => el.classList.add('list-visible'), i * 55);
    });
  });

  attachAccordion();
}

/* ══════════════════════════════════════════════════════════
   ACCORDION  (smooth max-height, Apple-style)
══════════════════════════════════════════════════════════ */
function attachAccordion() {
  document.querySelectorAll('.q-header').forEach(header => {
    /* keyboard support */
    header.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); header.click(); }
    });

    header.addEventListener('click', () => {
      const item   = header.closest('.q-item');
      const isOpen = item.classList.contains('open');

      /* Close all open items */
      document.querySelectorAll('.q-item.open').forEach(el => {
        el.classList.remove('open');
        el.querySelector('.q-header').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        header.setAttribute('aria-expanded', 'true');
        /* Smooth scroll into view — Apple does this on accordion open */
        setTimeout(() => {
          const rect = item.getBoundingClientRect();
          if (rect.top < 64) {
            window.scrollBy({ top: rect.top - 72, behavior: 'smooth' });
          }
        }, 200);
      }
    });
  });
}

/* ══════════════════════════════════════════════════════════
   TABS
══════════════════════════════════════════════════════════ */
function initTabs() {
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      /* Subtle page scroll back to list top — Apple navigation feel */
      const dashboard = document.getElementById('dashboard');
      if (dashboard) {
        window.scrollTo({ top: dashboard.offsetTop - 60, behavior: 'smooth' });
      }
      /* Small delay so scroll starts before re-render */
      setTimeout(() => renderQuestions(tab.dataset.cat), 80);
    });
  });
}

/* ══════════════════════════════════════════════════════════
   NAVIGATION — scroll glass effect (Apple.com exact behavior)
══════════════════════════════════════════════════════════ */
function initNav() {
  const nav = document.getElementById('nav');
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        nav.classList.toggle('scrolled', window.scrollY > 12);
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ══════════════════════════════════════════════════════════
   SMOOTH ANCHOR SCROLLING (Apple pill button behavior)
══════════════════════════════════════════════════════════ */
function initSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.offsetTop - 48, behavior: 'smooth' });
      }
    });
  });
}

/* ══════════════════════════════════════════════════════════
   INIT
══════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  renderQuestions('all');
  initTabs();
  initNav();
  initSmoothAnchors();
  initScrollAnimations();
  initCountUp();
});
