// 제휴사별 점수 및 상태 변수 정의
let scores = {};
let currentQuestionIndex = 0;
const partners = ['젠지', '키움', '삼성스토어', '롯데시네마', '쏘카'];

// 학우들의 관심사를 반영한 최종 질문 목록
const questions = [
    {
        id: 1,
        text: "⚡️ **내일이 시험인데** 당신의 스트레스 해소법은 무엇입니까?",
        options: [
            { text: "A. 밤새워 게임/OTT로 머리를 식힌다.", points: { '젠지': 3, '롯데시네마': 1 } },
            { text: "B. 벼락치기 후, 당장 주말 약속부터 잡는다.", points: { '쏘카': 3, '롯데시네마': 2 } },
            { text: "C. 차트/뉴스/지름 목록을 보며 미래 계획에 몰두한다.", points: { '삼성스토어': 2 } }
        ]
    },
    {
        id: 2,
        text: "💰 **용돈/알바비를 받으면** 가장 먼저 소비하고 싶은 것은?",
        options: [
            { text: "A. 최신 스마트 기기나 나만의 하이엔드 장비.", points: { '삼성스토어': 4, '젠지': 2 } },
            { text: "B. 문화생활! (영화, 콘서트, 스포츠 직관 등).", points: { '롯데시네마': 2, '키움': 3 } },
            { text: "C. 당장 쓸 곳은 없고, 일단 통장에 넣어둔다.", points: { '키움': 1, '삼성스토어': 1 } }
        ]
    },
    {
        id: 3,
        text: "📢 당신은 **'직관'**할 때 가장 열정적인 타입입니까?",
        options: [
            { text: "A. 그럼! e스포츠 경기장 분위기가 최고다.", points: { '젠지': 4 } },
            { text: "B. 그럼! 야구장에서 치킨 먹으며 응원해야 제맛.", points: { '키움': 4 } },
            { text: "C. 아니! 조용히 화면으로 혼자 즐기는 게 좋다.", points: { '롯데시네마': 1, '삼성스토어': 1 } }
        ]
    },
    {
        id: 4,
        text: "🗺️ **'떠돌이 유목민'** 스타일이라면?",
        options: [
            { text: "A. 여행은 자유롭게! 대중교통보다 내 차가 좋다.", points: { '쏘카': 4 } },
            { text: "B. 굳이 멀리 안 가도 돼. 학교 근처 영화관이나 PC방이면 충분.", points: { '롯데시네마': 2, '젠지': 1 } },
            { text: "C. 장소는 중요치 않아. 중요한 건 **함께 할 사람**이다.", points: { '키움': 1 } }
        ]
    },
    {
        id: 5,
        text: "🤝 **팀플이 망했을 때**, 당신의 역할은 무엇입니까?",
        options: [
            { text: "A. 실력으로 하드캐리해서 승리로 이끈다. (게임 스타일)", points: { '젠지': 2, '삼성스토어': 2 } },
            { text: "B. 모두를 다독이며 '다음 기회에!'를 외친다. (응원 스타일)", points: { '키움': 2 } },
            { text: "C. 그냥 팝콘이나 뜯으면서 잊어버린다. (휴식 스타일)", points: { '롯데시네마': 2, '쏘카': 1 } }
        ]
    }
];


// 퀴즈 초기화 및 시작
function startQuiz() {
    scores = {};
    partners.forEach(partner => scores[partner] = 0);
    
    currentQuestionIndex = 0;
    document.getElementById('result-area').classList.add('hidden');
    document.getElementById('question-area').classList.remove('hidden');
    
    // 퀴즈 시작 시 지니 이미지 활성화
    document.getElementById('genie-image').classList.add('genie-active');
    
    displayQuestion();
}

// 질문을 화면에 표시
function displayQuestion() {
    const questionArea = document.getElementById('question-area');
    const q = questions[currentQuestionIndex];
    
    let html = `<p>Q${q.id}. ${q.text}</p><div class="options">`;
    
    q.options.forEach((option, index) => {
        // 답변 선택 시 answerQuestion 함수 호출
        html += `<button onclick="answerQuestion(${currentQuestionIndex}, ${index})">${option.text}</button>`;
    });
    
    html += `</div>`;
    questionArea.innerHTML = html;
}

// 답변 처리 및 다음 질문으로 이동
function answerQuestion(qIndex, oIndex) {
    const selectedOption = questions[qIndex].options[oIndex];
    
    // 점수 누적
    for (const [partner, point] of Object.entries(selectedOption.points)) {
        scores[partner] += point;
    }
    
    currentQuestionIndex++;
    
    // 지니 애니메이션 처리 (답변 시 잠시 멈췄다가 다음 질문에 다시 시작)
    const genieImage = document.getElementById('genie-image');
    genieImage.classList.remove('genie-active'); 
    
    setTimeout(() => { 
        if (currentQuestionIndex < questions.length) {
            displayQuestion();
            genieImage.classList.add('genie-active');
        } else {
            showResult();
            genieImage.classList.remove('genie-active'); // 결과 화면에서는 멈춤
        }
    }, 300); 
}

// 결과 계산 및 표시
function showResult() {
    document.getElementById('question-area').classList.add('hidden');
    document.getElementById('result-area').classList.remove('hidden');
    
    // 가장 높은 점수를 가진 제휴사 찾기
    let topPartner = '';
    let maxScore = -1;
    
    for (const [partner, score] of Object.entries(scores)) {
        if (score > maxScore) {
            maxScore = score;
            topPartner = partner;
        }
    }

    // 제휴사별 간단 설명
    const partnerDescriptions = {
        '젠지': 'e스포츠의 짜릿한 승리와 게이밍 라이프를 즐기는 당신에게!',
        '키움': '야구의 열정과 함께하는 즐거운 응원 문화를 선호하는 당신에게!',
        '삼성스토어': '최신 기술과 프리미엄 제품으로 삶의 질을 높이려는 당신에게!',
        '롯데시네마': '즉각적인 문화생활과 즐거움을 찾는 활동적인 당신에게!',
        '쏘카': '자유로운 이동과 편리한 공유 경제를 선호하는 당신에게!'
    };
    
    document.getElementById('recommendation').innerHTML = `
        <span style="font-size: 2em; display: block;">${topPartner}</span>
        <p style="font-size: 1.1em; margin-top: 15px; color: #008080;">${partnerDescriptions[topPartner]}</p>
        <p style="font-size: 0.9em; margin-top: 5px; color: #777;">(총 점수: ${maxScore}점)</p>
    `;
}

// 페이지 로드 시 퀴즈 자동 시작
window.onload = startQuiz;