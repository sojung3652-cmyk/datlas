type Copy = { en: string; ko: string }

type Guidance = {
  concept: Copy
  principle: Copy
  webApplication: Copy
  commonMistake: Copy
}

export const interactionGuidance: Partial<Record<string, Guidance>> = {
  'ui-button': {
    concept: { en: 'A button triggers an action in the current interface. Its label sets an expectation, and its states show whether the action is available, in progress, or complete.', ko: '버튼은 현재 화면에서 행동을 실행한다. 라벨은 어떤 일이 일어날지 알려 주고, 상태 표시는 실행 가능 여부와 진행, 완료를 전달한다.' },
    principle: { en: 'Name the outcome so the action is understandable in isolation.', ko: '버튼만 읽어도 실행 결과를 알 수 있게 이름을 붙인다.' },
    webApplication: { en: 'On a checkout review screen, replace “Continue” with “Place order” when the next click actually submits the order. While the request is pending, show “Placing order…” and prevent repeat activation. Try pressing Enter twice and confirm that only one order is created and the confirmation appears.', ko: '결제 확인 화면에서 다음 클릭이 주문을 실제로 접수한다면 “계속”을 “주문하기”로 바꾼다. 처리 중에는 “주문 접수 중…”을 표시하고 반복 실행을 막는다. Enter를 두 번 눌러도 주문이 한 건만 접수되고 완료 화면이 표시되는지 확인한다.' },
    commonMistake: { en: 'Giving the last two checkout steps the same label leaves users guessing which one commits the order.', ko: '결제 마지막 두 단계에 같은 버튼 이름을 쓰면 어느 단계에서 주문이 확정되는지 알기 어렵다.' },
  },
  'ui-input': {
    concept: { en: 'An input captures a single value. A persistent label identifies it while help text and validation explain what a usable value looks like.', ko: '입력 필드는 값 하나를 받는다. 계속 보이는 라벨로 값을 식별하고, 보조 설명과 검증 메시지로 어떤 값을 입력해야 하는지 알린다.' },
    principle: { en: 'Keep the label and any required format visible while people edit.', ko: '입력하는 동안에도 라벨과 필수 형식을 확인할 수 있게 한다.' },
    webApplication: { en: 'In an event signup form, keep “Email address” above the field and put a short example below it. If someone submits a value without a domain, retain their entry and say “Add the part after @, for example example.com.” Test correction on a phone and with a screen reader to check that the error is connected to the field.', ko: '행사 신청 폼에서 입력란 위에 “이메일 주소”를 두고 아래에 짧은 예시를 넣는다. 도메인 없이 제출하면 입력값을 유지하고 “@ 뒤에 도메인을 입력해 주세요. 예: example.com”이라고 안내한다. 휴대폰과 화면 낭독기로 오류를 고쳐 보며 안내가 해당 입력란과 연결됐는지 확인한다.' },
    commonMistake: { en: 'Putting the only label in the placeholder makes it disappear just as the user starts typing.', ko: '플레이스홀더에만 라벨을 넣으면 사용자가 입력을 시작하는 순간 항목명이 사라진다.' },
  },
  'ui-modal': {
    concept: { en: 'A modal temporarily blocks interaction with the page underneath so one decision can be handled in place. Closing it returns the user to the task they were doing.', ko: '모달은 한 가지 결정을 그 자리에서 처리하도록 뒤쪽 페이지의 조작을 잠시 막는다. 닫으면 사용자가 하던 작업으로 돌아간다.' },
    principle: { en: 'Keep the decision short and provide a predictable way back.', ko: '결정에 필요한 정보만 보여 주고 돌아가는 경로를 분명히 둔다.' },
    webApplication: { en: 'When a team member selects “Remove access,” show the person and workspace in the confirmation. Start keyboard focus on Cancel, keep Tab within the modal, and return focus to the opening control on dismissal. If removal deletes that control, move focus to the next member or the list heading.', ko: '“접근 권한 제거”를 누르면 확인창에 대상자와 워크스페이스 이름을 표시한다. 처음에는 취소에 포커스를 두고, Tab 이동을 모달 내부로 제한한다. 닫으면 모달을 연 버튼으로 돌아가고, 제거 후 버튼이 사라지면 다음 구성원이나 목록 제목으로 포커스를 옮긴다.' },
    commonMistake: { en: 'Sending keyboard focus behind the modal allows someone to operate controls they cannot see.', ko: '키보드 포커스가 모달 뒤로 이동하면 보이지 않는 컨트롤이 실행될 수 있다.' },
  },
  'ui-loading': {
    concept: { en: 'A loading state signals that the interface has received a request and is still working. Use measurable progress when available and a clear waiting message otherwise.', ko: '로딩 상태는 요청이 접수돼 처리 중임을 알려 준다. 진행률을 계산할 수 있으면 보여 주고, 그럴 수 없으면 무엇을 기다리는지 설명한다.' },
    principle: { en: 'Acknowledge the request quickly and describe what the user can do while waiting.', ko: '요청 접수를 빠르게 알리고 기다리는 동안 할 수 있는 일을 설명한다.' },
    webApplication: { en: 'In a file importer, show bytes transferred during upload, then change the message to “Checking rows…” while the server validates the data. Keep Cancel available if the operation supports it. Test on a slow connection and simulate a disconnection to see whether the interface offers a usable retry path.', ko: '파일 가져오기에서 전송 중에는 업로드된 용량을 보여 준다. 서버가 데이터를 검증하기 시작하면 “행 확인 중…”으로 바꾼다. 중단할 수 있는 작업이라면 취소를 제공한다. 느린 네트워크와 연결 끊김을 재현해 다시 시도하는 경로가 동작하는지 확인한다.' },
    commonMistake: { en: 'Holding a percentage indicator at 99% during an unmeasured stage creates a false expectation that completion is imminent.', ko: '진행률을 계산할 수 없는 단계에서 99%를 유지하면 곧 끝난다는 잘못된 기대를 준다.' },
  },
  'ui-error-state': {
    concept: { en: 'An error state explains what went wrong, what was preserved, and what the user can do next. It can appear next to a field or at the level of the whole task.', ko: '오류 상태는 무엇이 실패했고 무엇이 보존됐으며 다음에 어떻게 할 수 있는지 설명한다. 입력란 옆이나 작업 화면 전체에 표시할 수 있다.' },
    principle: { en: 'Put the message where recovery begins and describe the next available action.', ko: '오류를 고치기 시작할 위치에 안내를 놓고 다음 행동을 명시한다.' },
    webApplication: { en: 'If saving a profile fails because the connection drops, retain the edits and place “Changes are still on this screen. Try saving again when you’re online.” next to Save. Restore the button after the failure. Disconnect during a save, reconnect, and check that retry submits the same edits.', ko: '연결이 끊겨 프로필 저장에 실패하면 수정 내용은 유지한다. 저장 버튼 옆에 “수정 내용이 이 화면에 남아 있어요. 연결되면 다시 저장해 주세요”라고 표시하고 버튼을 다시 활성화한다. 저장 중 연결을 끊었다가 복구해 같은 수정 내용으로 다시 저장되는지 확인한다.' },
    commonMistake: { en: 'A disappearing “Something went wrong” toast leaves the user without a recovery cue after it vanishes.', ko: '“문제가 발생했습니다”라는 토스트가 잠시 나타났다 사라지면 사용자가 다음 행동을 찾기 어렵다.' },
  },
  'ux-information-architecture': {
    concept: { en: 'Information architecture organizes content into categories, labels, and routes. A useful structure reflects the terms people look for and gives them a way to recover after a wrong choice.', ko: '정보 구조는 콘텐츠를 분류하고 이름을 붙이고 찾는 경로를 설계하는 일이다. 사람들이 찾을 때 쓰는 말과 기준을 반영하고, 잘못 들어갔을 때 돌아갈 길을 제공한다.' },
    principle: { en: 'Validate labels with realistic findability tasks before polishing the navigation layout.', ko: '내비게이션의 시각 스타일을 다듬기 전에 실제 탐색 과제로 분류명과 라벨을 검증한다.' },
    webApplication: { en: 'For a campus website, give students a text-only navigation tree and ask them to find how to request an official transcript. Record first choices and where students backtrack. If many look under “Student records,” test that label and add a cross-link from the services area.', ko: '대학 사이트의 텍스트 메뉴 구조만 보여 주고 학생들에게 공식 성적증명서 신청 경로를 찾아보게 한다. 첫 선택과 되돌아간 위치를 기록한다. 많은 학생이 “학적 기록”에서 찾는다면 그 라벨을 검증하고 학생 서비스 영역에도 연결을 추가한다.' },
    commonMistake: { en: 'Naming sections after internal departments assumes users already know who owns each service.', ko: '내부 부서명으로 메뉴를 구성하면 사용자가 서비스 담당 부서를 이미 안다는 전제가 생긴다.' },
  },
  'ux-user-flow': {
    concept: { en: 'A user flow maps the screens, decisions, and alternate routes between an entry point and a goal. Recovery and return paths show how people proceed when the expected route is interrupted.', ko: '사용자 흐름은 진입점에서 목표까지 거치는 화면, 결정, 대체 경로를 그린다. 예상 경로가 중단됐을 때 어떻게 돌아오거나 계속하는지도 표시한다.' },
    principle: { en: 'Map a successful route and the branches most likely to interrupt it.', ko: '성공 경로와 흐름을 자주 중단시키는 분기를 함께 그린다.' },
    webApplication: { en: 'Map appointment rescheduling from the confirmation email through choosing a slot and receiving the updated confirmation. Add branches for an expired link and a slot that is taken just before saving. In a prototype, give both cases a way back to available times without losing the appointment details.', ko: '예약 확인 이메일에서 시작해 새 시간을 선택하고 변경 확인을 받기까지의 경로를 그린다. 링크가 만료된 경우와 저장 직전에 시간이 마감된 경우를 분기로 추가한다. 프로토타입에서 두 경우 모두 기존 예약 정보를 유지한 채 예약 가능한 시간으로 돌아가게 한다.' },
    commonMistake: { en: 'Drawing only the ideal route hides decisions about what happens when the flow fails halfway through.', ko: '이상적인 경로만 그리면 중간 단계가 실패했을 때 어떻게 처리할지 빠지기 쉽다.' },
  },
  'ux-journey-map': {
    concept: { en: 'A journey map records a person’s goals, actions, and friction across a series of touchpoints. It can reveal gaps between a website, messages, and in-person service.', ko: '여정 지도는 여러 접점에 걸쳐 사용자의 목표, 행동, 불편을 기록한다. 웹사이트, 안내 메시지, 현장 서비스가 이어지는 과정의 빈틈을 발견하는 데 쓸 수 있다.' },
    principle: { en: 'Tie each pain point to an observation and mark assumptions for follow-up.', ko: '각 문제를 관찰 근거와 연결하고 가정은 따로 표시해 확인한다.' },
    webApplication: { en: 'Follow a first-time visitor from reserving a museum ticket to finding the correct entrance. Compare interview notes with the booking page, confirmation email, and on-site signs. If visitors repeatedly queue at the wrong entrance, test whether naming and mapping it in the email reduces that confusion.', ko: '처음 방문하는 사람이 미술관 표를 예약하고 올바른 입구를 찾기까지의 여정을 그린다. 인터뷰 기록을 예약 페이지, 확인 이메일, 현장 안내판과 대조한다. 잘못된 입구에 서는 일이 반복되면 이메일에 입구 이름과 지도를 넣고 혼선이 줄어드는지 확인한다.' },
    commonMistake: { en: 'Filling an emotional timeline from the team’s imagination treats hypotheses as observations.', ko: '팀의 추측으로 감정 곡선을 채우면 가정을 실제 관찰처럼 다루게 된다.' },
  },
  'ux-error-prevention': {
    concept: { en: 'Error prevention makes likely mistakes harder to commit before submission, through constraints, timely guidance, or an opportunity to review consequences.', ko: '오류 예방은 제한 조건, 적절한 시점의 안내, 결과를 검토할 기회를 통해 제출 전에 발생하기 쉬운 실수를 줄인다.' },
    principle: { en: 'Match the safeguard to the likelihood, cost, and reversibility of the mistake.', ko: '실수 가능성, 결과의 비용, 되돌릴 수 있는 정도에 맞춰 예방 장치를 고른다.' },
    webApplication: { en: 'In a file-sharing interface, show the current audience next to Share. When someone changes access from a named team to anyone with the link, explain who will gain access before applying the change. Test whether participants can predict both audiences before confirming.', ko: '파일 공유 화면에서 공유 버튼 옆에 현재 공개 대상을 표시한다. 지정된 팀에서 링크가 있는 모든 사람으로 바꿀 때는 변경을 적용하기 전에 누가 접근할 수 있게 되는지 설명한다. 확인을 누르기 전 참가자가 두 설정의 공개 범위를 정확히 예측하는지 살핀다.' },
    commonMistake: { en: 'An identical “Are you sure?” prompt for every action makes a consequential change look routine.', ko: '모든 행동에 똑같이 “계속하시겠습니까?”를 물으면 중요한 변경도 일상적인 선택처럼 보인다.' },
  },
}
