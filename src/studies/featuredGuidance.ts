type Copy = { en: string; ko: string }

export const featuredGuidance: Partial<Record<string, { webApplication: Copy; commonMistake: Copy }>> = {
  'typography-neo-grotesk': {
    webApplication: { en: 'Set a ticket list in a neo-grotesk. Check whether route names and times stay distinguishable at 14 px.', ko: '승차권 목록을 네오 그로테스크로 조판해 보자. 14px에서도 노선명과 시간이 쉽게 구별되는지 확인한다.' },
    commonMistake: { en: 'Choosing the family for its neutral appearance without testing similar characters such as I, l, and 1.', ko: '중립적인 인상만 보고 서체를 고른 뒤 I, l, 1처럼 비슷한 글자가 구별되는지 확인하지 않는 것.' },
  },
  'layout-gutter': {
    webApplication: { en: 'In an article grid, compare a 12 px gap between cards with a 24 px gap. Check which one separates stories while leaving headlines room to wrap.', ko: '기사 카드 사이 간격을 12px과 24px로 각각 설정해 보자. 기사끼리 구분되면서도 제목이 자연스럽게 줄바꿈되는 값을 찾는다.' },
    commonMistake: { en: 'Reusing the gap between cards inside each card can make a title seem as close to the next card as it is to its own image.', ko: '카드 사이 간격을 카드 내부에도 그대로 쓰면 제목과 자기 이미지의 관계가 옆 카드와의 간격만큼 느슨해질 수 있다.' },
  },
  'layout-content-reflow': {
    webApplication: { en: 'At a narrow width, stack product details below the image and let the purchase button follow the price in reading order.', ko: '좁은 화면에서는 상품 정보를 이미지 아래에 배치하고, 읽는 순서에서 가격 바로 뒤에 구매 버튼이 오도록 한다.' },
    commonMistake: { en: 'Visually moving the purchase button while keyboard focus still follows the old desktop order.', ko: '구매 버튼의 화면상 위치만 옮기고 키보드 포커스 순서는 기존 데스크톱 배치에 그대로 두는 것.' },
  },
  'perception-proximity': {
    webApplication: { en: 'On a signup form, put the password hint close to its field and leave a clearly larger gap before the next field.', ko: '가입 폼에서 비밀번호 안내를 입력란 가까이에 붙이고, 다음 입력란 앞에는 확실히 더 큰 간격을 둔다.' },
    commonMistake: { en: 'Giving a label the same distance from two fields makes its association ambiguous.', ko: '라벨을 위아래 입력란과 같은 거리에 두면 어느 입력란의 라벨인지 헷갈린다.' },
  },
  'perception-figure-ground': {
    webApplication: { en: 'Place a dialog on a solid surface and dim the page behind it so the dialog reads as one foreground shape.', ko: '대화상자에 불투명한 면을 쓰고 배경 페이지를 어둡게 처리해 대화상자가 전경의 한 덩어리로 읽히게 한다.' },
    commonMistake: { en: 'A transparent dialog over a busy image lets background edges compete with the dialog controls.', ko: '복잡한 이미지 위에 투명한 대화상자를 놓으면 배경의 경계선과 조작 요소가 시각적으로 뒤섞인다.' },
  },
  'ui-focus': {
    webApplication: { en: 'Start at the first field of a checkout form and complete the task with Tab, Shift+Tab, and Enter. Check whether the outline remains visible inside a dark order summary and whether a sticky footer ever covers the focused control. If it does, adjust the scrolling offset and repeat the task.', ko: '결제 폼의 첫 입력란부터 Tab, Shift+Tab, Enter만으로 작업을 끝내 본다. 어두운 주문 요약 영역에서도 테두리가 보이는지, 화면 아래에 붙은 푸터가 포커스된 버튼을 가리지 않는지 확인한다. 가려지면 스크롤 여유 공간을 조정하고 같은 작업을 다시 해 본다.' },
    commonMistake: { en: 'Removing the browser focus outline and giving only the mouse hover state a replacement.', ko: '브라우저 기본 포커스 테두리를 없앤 뒤 마우스 호버 상태에만 대체 표시를 넣는 것.' },
  },
  'ui-empty-state': {
    webApplication: { en: 'In a saved articles list, a first-time visitor sees “No saved articles yet” and a Browse link. A reader whose filters return zero matches sees “No articles match these filters” and a Clear filters action. Test both states from the same page and check whether each action restores a useful path.', ko: '저장 목록에 처음 온 사람에게는 “아직 저장한 글이 없어요”와 둘러보기 링크를 보여 준다. 필터 때문에 결과가 없는 경우에는 “이 조건에 맞는 글이 없어요”와 필터 지우기 버튼을 보여 준다. 같은 화면에서 두 상황을 각각 재현해 다음 행동으로 이어지는지 확인한다.' },
    commonMistake: { en: 'Using one message for an empty collection, a loading failure, and a search with no matches.', ko: '저장 항목 없음, 로딩 실패, 검색 결과 없음에 모두 같은 메시지를 쓰는 것.' },
  },
  'ux-error-recovery': {
    webApplication: { en: 'In a checkout prototype, simulate a declined payment and a timeout after submission. After a decline, keep cart and shipping details and offer another payment method. After a timeout, check the order status before offering retry. Verify that both paths end with one confirmed order at most.', ko: '결제 프로토타입에서 결제 거절과 제출 후 응답 시간 초과를 각각 재현한다. 거절이면 장바구니와 배송 정보를 유지하고 다른 결제 수단을 제공한다. 응답 시간이 초과되면 재시도를 제안하기 전에 주문 상태를 확인한다. 두 경로 모두 주문이 최대 한 건만 확정되는지 검증한다.' },
    commonMistake: { en: 'Resetting the form on failure and making someone re-enter details they already provided.', ko: '실패 시 폼을 초기화해 이미 제공한 정보를 사용자에게 다시 입력하게 하는 것.' },
  },
  'ux-usability-testing': {
    webApplication: { en: 'Give participants a confirmation email and ask them to move an appointment to Friday afternoon. Record where they first click, whether they complete the change unaided, and whether they can state the new time. If several miss the rescheduling link, revise its label and run the same task with new participants.', ko: '참가자에게 예약 확인 이메일을 보여 주고 예약을 금요일 오후로 바꿔 달라고 한다. 첫 클릭 위치, 도움 없이 변경을 마쳤는지, 새 시간을 정확히 말할 수 있는지 기록한다. 여러 사람이 변경 링크를 놓치면 라벨을 고치고 새로운 참가자에게 같은 과제를 준다.' },
    commonMistake: { en: 'Saying “Tap the calendar icon” in the task prompt gives away the interaction you are trying to test.', ko: '과제 설명에 “달력 아이콘을 누르세요”라고 쓰면 찾을 수 있는지 검증하려던 조작을 미리 알려주게 된다.' },
  },
  'material-glass': {
    webApplication: { en: 'Test a translucent toolbar over both a blank page and a busy image. Add a tint if the title loses contrast over either one.', ko: '반투명 도구 모음을 빈 화면과 복잡한 이미지 위에 각각 놓아 본다. 어느 쪽에서든 제목 대비가 약해지면 반투명 면에 색을 더한다.' },
    commonMistake: { en: 'Checking contrast against a single background even though content scrolls behind the surface.', ko: '표면 뒤로 콘텐츠가 스크롤되는데도 한 가지 배경에서만 대비를 확인하는 것.' },
  },
  'material-contact-shadow': {
    webApplication: { en: 'In a product preview, add a tight, dark shadow underneath the point where a bottle touches the table.', ko: '제품 미리보기에서 병이 탁자에 닿는 지점 바로 밑에 좁고 어두운 그림자를 넣는다.' },
    commonMistake: { en: 'Using only a large, blurred shadow leaves the base without a clear point of contact.', ko: '넓고 흐린 그림자만 쓰면 바닥에 정확히 어디가 닿는지 보이지 않는다.' },
  },
  'motion-duration': {
    webApplication: { en: 'Compare short and long durations for the same side panel. Time how quickly readers can identify the close button and begin using the panel.', ko: '같은 사이드 패널에 짧은 재생 시간과 긴 재생 시간을 각각 적용한다. 닫기 버튼을 알아보고 패널을 쓰기까지 얼마나 걸리는지 비교한다.' },
    commonMistake: { en: 'Using the same duration for a checkbox change and a panel that crosses half the viewport.', ko: '체크박스 상태 변화와 화면 절반을 가로지르는 패널에 똑같은 재생 시간을 쓰는 것.' },
  },
  'motion-reduced-motion': {
    webApplication: { en: 'When reduced motion is on, open a drawer directly at its final position and move focus into it as usual.', ko: '모션 감소 설정이 켜져 있으면 서랍을 최종 위치에 바로 열고, 평소와 같이 포커스를 내부로 이동한다.' },
    commonMistake: { en: 'Turning off the transition and accidentally skipping the focus change because it was tied to an animation-end event.', ko: '전환을 끄면서 애니메이션 종료 이벤트에 의존하던 포커스 이동까지 빠뜨리는 것.' },
  },
  'brand-clear-space': {
    webApplication: { en: 'Use the height of one letter in the wordmark as a spacing unit. Apply it at each edge of a co-branded banner.', ko: '워드마크 글자 하나의 높이를 여백 단위로 삼고, 공동 브랜드 배너에서 로고 주변 각 방향에 적용한다.' },
    commonMistake: { en: 'Setting one fixed pixel value that becomes too tight when the logo is enlarged.', ko: '픽셀 단위 여백을 하나로 고정해 로고를 키웠을 때 주변 여백이 상대적으로 좁아지는 것.' },
  },
  'brand-responsive-logo': {
    webApplication: { en: 'Use the full lockup in a wide site header and an approved symbol for a 16 px favicon. Check both at their actual display size.', ko: '넓은 사이트 헤더에는 전체 조합형 로고를 쓰고, 16px 파비콘에는 승인된 심볼을 쓴다. 둘 다 실제 표시 크기로 확인한다.' },
    commonMistake: { en: 'Shrinking the full lockup to icon size until the wordmark becomes illegible.', ko: '전체 조합형 로고를 아이콘 크기까지 줄여 워드마크를 읽을 수 없게 만드는 것.' },
  },
}
