const faqs = [
  {
    question: '어떤 영상을 제작하나요?',
    title: '제작 유형',
    answer: '광고, 브랜드필름, 미니 다큐, 뮤직비디오를 소개하고 있습니다. 전하려는 이야기에 맞춰 유형을 선택할 수 있습니다.',
    source: '/#choice',
    patterns: [/어떤.*(영상|제작|작업|분야|형식)/, /무슨.*(영상|제작|작업)/, /제작.*(유형|종류|가능)/, /미니\s*다큐|브랜드\s*필름|뮤직\s*비디오/i]
  },
  {
    question: '광고 영상은 어디에 쓸 수 있나요?',
    title: '광고 영상',
    answer: '사이트의 제작 유형 안내에는 광고 영상의 사용처로 유튜브, 인스타그램, 틱톡, 홈페이지가 적혀 있습니다. 안내된 화면 비율은 16:9와 9:16입니다.',
    source: '/#choice',
    patterns: [/광고.*(채널|어디|비율|플랫폼|쓸|사용|형식|제작|만드|가능)/, /유튜브|인스타그램|틱톡|16:9|9:16/i]
  },
  {
    question: '작품은 어디서 볼 수 있나요?',
    title: '공개 작품',
    answer: '홈페이지의 Our Creative Works에서 광고, 브랜드필름, 미니 다큐, 뮤직비디오 작품을 볼 수 있습니다.',
    source: '/#homeWorks',
    patterns: [/작품|포트폴리오|사례|영상.*(볼|보여)|레퍼런스/i]
  },
  {
    question: '협업 문의는 어떻게 하나요?',
    title: '제작 문의',
    answer: '사이트의 Contact 메뉴에서 브랜드명, 제작 유형, 프로젝트 소개 등을 작성해 문의할 수 있습니다.',
    source: '/#contact',
    patterns: [/문의|협업|연락|제안|의뢰|신청|contact/i]
  }
];

const boundary = /견적|비용|가격|단가|예산|얼마|계약|저작권|사용권|라이선스|납기|일정|마감|언제|수정\s*횟수|기간|지급|결제|보장|독점/i;
const log = document.querySelector('#conversation');
const examples = document.querySelector('#examples');
const input = document.querySelector('#question');

function addMessage(kind, title, message, source) {
  const node = document.createElement('div');
  node.className = kind === 'user' ? 'user-message' : 'reply';
  if (title) {
    const heading = document.createElement('strong');
    heading.textContent = title;
    node.append(heading);
  }
  const content = document.createElement('p');
  content.textContent = message;
  node.append(content);
  if (source) {
    const link = document.createElement('a');
    link.href = source;
    link.textContent = '근거: 바니 스튜디오 웹사이트';
    node.append(link);
  }
  log.append(node);
  log.scrollTop = log.scrollHeight;
}

function answer(question) {
  const text = question.trim().replace(/\s+/g, ' ');
  if (!text) return;
  addMessage('user', '', text);
  if (boundary.test(text)) {
    addMessage('assistant', '개별 확인이 필요합니다.', '제작 범위에 따라 조건이 달라집니다. 사이트에 확정된 가격이나 일정이 없어 임의로 답하지 않습니다. 프로젝트 내용을 Contact 메뉴로 보내 주세요.', '/#contact');
    return;
  }
  const match = faqs.find(item => item.patterns.some(pattern => pattern.test(text)));
  if (match) addMessage('assistant', match.title, match.answer, match.source);
  else addMessage('assistant', '확인된 답변이 없습니다.', '현재 등록된 공개 FAQ에 없는 내용입니다. 구체적인 프로젝트 문의는 Contact 메뉴를 이용해 주세요.', '/#contact');
}

for (const item of faqs) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = item.question;
  button.addEventListener('click', () => answer(item.question));
  examples.append(button);
}

document.querySelector('#askForm').addEventListener('submit', event => {
  event.preventDefault();
  answer(input.value);
  input.value = '';
  input.focus();
});
