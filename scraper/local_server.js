const http = require('http');

const html = `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><title>테스트 뉴스 사이트</title></head>
<body>
  <h1>오늘의 기술 뉴스</h1>
  <div id="news-list">
    <article class="news-item" data-category="AI">
      <h2 class="title">Claude 4 모델 성능 대폭 향상, 코딩 능력 최고치 기록</h2>
      <span class="author">홍길동 기자</span>
      <span class="date">2026-06-12</span>
      <p class="summary">Anthropic이 발표한 최신 Claude 4 모델이 코딩 벤치마크에서 역대 최고 점수를 기록했다. GPT-5와의 성능 비교에서도 우위를 점하며...</p>
      <span class="views">조회수: 15,234</span>
    </article>
    <article class="news-item" data-category="OS">
      <h2 class="title">리눅스 커널 7.0 릴리스, 새로운 메모리 관리 시스템 도입</h2>
      <span class="author">김철수 기자</span>
      <span class="date">2026-06-11</span>
      <p class="summary">리눅스 재단은 커널 7.0을 공식 릴리스하며 완전히 새로 설계된 메모리 관리 서브시스템을 선보였다. 이번 업데이트로...</p>
      <span class="views">조회수: 8,901</span>
    </article>
    <article class="news-item" data-category="Web">
      <h2 class="title">Node.js 24 정식 출시, V8 엔진 업그레이드 및 성능 30% 개선</h2>
      <span class="author">이영희 기자</span>
      <span class="date">2026-06-10</span>
      <p class="summary">OpenJS 재단이 Node.js 24를 발표했다. 최신 V8 엔진 탑재로 JavaScript 실행 속도가 이전 버전 대비 30% 빨라졌으며...</p>
      <span class="views">조회수: 12,450</span>
    </article>
    <article class="news-item" data-category="Security">
      <h2 class="title">전 세계 200만 웹사이트에 영향 미치는 제로데이 취약점 발견</h2>
      <span class="author">박보안 기자</span>
      <span class="date">2026-06-09</span>
      <p class="summary">보안 연구팀이 널리 사용되는 웹 프레임워크에서 치명적인 제로데이 취약점을 발견했다. 공격자는 이를 악용해 서버를 완전히...</p>
      <span class="views">조회수: 45,678</span>
    </article>
    <article class="news-item" data-category="AI">
      <h2 class="title">삼성, 온디바이스 AI 칩 '갤럭시 뉴럴 3' 공개 - 스마트폰 AI 혁명</h2>
      <span class="author">최모바일 기자</span>
      <span class="date">2026-06-08</span>
      <p class="summary">삼성전자가 차세대 온디바이스 AI 칩을 공개했다. 이 칩은 클라우드 연결 없이도 대형 언어 모델을 실행할 수 있어...</p>
      <span class="views">조회수: 22,100</span>
    </article>
    <article class="news-item" data-category="Cloud">
      <h2 class="title">AWS re:Invent 2026, 양자 컴퓨팅 클라우드 서비스 정식 상용화 발표</h2>
      <span class="author">정클라우드 기자</span>
      <span class="date">2026-06-07</span>
      <p class="summary">아마존 웹 서비스(AWS)가 양자 컴퓨팅을 클라우드 서비스로 정식 상용화한다고 발표했다. 월 $999부터 시작하는 요금제로...</p>
      <span class="views">조회수: 9,800</span>
    </article>
  </div>
  <footer>
    <span id="total-articles">전체 기사: 6건</span>
  </footer>
</body>
</html>`;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
});

server.listen(3333, '127.0.0.1', () => {
  console.log('로컬 테스트 서버 실행 중: http://127.0.0.1:3333');
});

module.exports = server;
