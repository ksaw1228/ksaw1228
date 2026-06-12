const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const http = require('http');

// 로컬 테스트 HTML 서버 내장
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
      <p class="summary">Anthropic이 발표한 최신 Claude 4 모델이 코딩 벤치마크에서 역대 최고 점수를 기록했다.</p>
      <span class="views">조회수: 15,234</span>
    </article>
    <article class="news-item" data-category="OS">
      <h2 class="title">리눅스 커널 7.0 릴리스, 새로운 메모리 관리 시스템 도입</h2>
      <span class="author">김철수 기자</span>
      <span class="date">2026-06-11</span>
      <p class="summary">리눅스 재단은 커널 7.0을 공식 릴리스하며 완전히 새로 설계된 메모리 관리 서브시스템을 선보였다.</p>
      <span class="views">조회수: 8,901</span>
    </article>
    <article class="news-item" data-category="Web">
      <h2 class="title">Node.js 24 정식 출시, V8 엔진 업그레이드 및 성능 30% 개선</h2>
      <span class="author">이영희 기자</span>
      <span class="date">2026-06-10</span>
      <p class="summary">OpenJS 재단이 Node.js 24를 발표했다. 최신 V8 엔진 탑재로 실행 속도가 이전 버전 대비 30% 빨라졌다.</p>
      <span class="views">조회수: 12,450</span>
    </article>
    <article class="news-item" data-category="Security">
      <h2 class="title">전 세계 200만 웹사이트에 영향 미치는 제로데이 취약점 발견</h2>
      <span class="author">박보안 기자</span>
      <span class="date">2026-06-09</span>
      <p class="summary">보안 연구팀이 널리 사용되는 웹 프레임워크에서 치명적인 제로데이 취약점을 발견했다.</p>
      <span class="views">조회수: 45,678</span>
    </article>
    <article class="news-item" data-category="AI">
      <h2 class="title">삼성, 온디바이스 AI 칩 갤럭시 뉴럴 3 공개 - 스마트폰 AI 혁명</h2>
      <span class="author">최모바일 기자</span>
      <span class="date">2026-06-08</span>
      <p class="summary">삼성전자가 차세대 온디바이스 AI 칩을 공개했다. 클라우드 없이 대형 언어 모델을 실행할 수 있다.</p>
      <span class="views">조회수: 22,100</span>
    </article>
    <article class="news-item" data-category="Cloud">
      <h2 class="title">AWS re:Invent 2026, 양자 컴퓨팅 클라우드 서비스 정식 상용화 발표</h2>
      <span class="author">정클라우드 기자</span>
      <span class="date">2026-06-07</span>
      <p class="summary">아마존 웹 서비스가 양자 컴퓨팅을 클라우드 서비스로 정식 상용화한다고 발표했다.</p>
      <span class="views">조회수: 9,800</span>
    </article>
  </div>
  <footer><span id="total-articles">전체 기사: 6건</span></footer>
</body>
</html>`;

async function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(html);
    });
    server.listen(3333, '127.0.0.1', () => resolve(server));
  });
}

(async () => {
  const server = await startServer();
  console.log('로컬 테스트 서버 시작: http://127.0.0.1:3333\n');

  const browser = await chromium.launch({
    headless: true,
    executablePath: '/opt/pw-browsers/chromium_headless_shell-1194/chrome-linux/headless_shell',
  });
  const page = await browser.newPage();

  console.log('[Playwright] 헤드리스 Chromium 브라우저 시작...');
  await page.goto('http://127.0.0.1:3333', { waitUntil: 'domcontentloaded' });

  const pageTitle = await page.title();
  const h1 = await page.$eval('h1', el => el.textContent);
  console.log(`[스크래핑] 페이지 타이틀: "${pageTitle}"`);
  console.log(`[스크래핑] 메인 헤딩: "${h1}"\n`);

  const articles = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('article.news-item')).map(el => ({
      category: el.dataset.category,
      title: el.querySelector('.title')?.textContent.trim(),
      author: el.querySelector('.author')?.textContent.trim(),
      date: el.querySelector('.date')?.textContent.trim(),
      summary: el.querySelector('.summary')?.textContent.trim(),
      views: el.querySelector('.views')?.textContent.trim(),
    }));
  });

  const totalText = await page.$eval('#total-articles', el => el.textContent);

  console.log('='.repeat(70));
  console.log(`  스크래핑 결과 - ${totalText}`);
  console.log('='.repeat(70));

  articles.forEach((a, i) => {
    console.log(`\n[${i + 1}] [${a.category}] ${a.title}`);
    console.log(`    작성자: ${a.author}  |  날짜: ${a.date}  |  ${a.views}`);
    console.log(`    요약: ${a.summary}`);
  });

  // 카테고리별 집계
  const byCategory = articles.reduce((acc, a) => {
    acc[a.category] = (acc[a.category] || 0) + 1;
    return acc;
  }, {});

  console.log('\n' + '='.repeat(70));
  console.log('  카테고리별 기사 수:');
  Object.entries(byCategory).forEach(([cat, cnt]) => {
    console.log(`    ${cat}: ${cnt}건`);
  });
  console.log('='.repeat(70));

  await browser.close();
  server.close();
  console.log('\n[완료] 브라우저 및 서버 종료.');
})();
