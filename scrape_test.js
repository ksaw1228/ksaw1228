const https = require('https');

function fetchPage(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

function parseHN(html) {
  const matches = html.matchAll(/<span class="titleline"><a href="([^"]+)"[^>]*>([^<]+)<\/a>/g);
  const results = [];
  for (const m of matches) {
    results.push({ url: m[1], title: m[2] });
    if (results.length >= 10) break;
  }
  return results;
}

(async () => {
  console.log('헤커뉴스 긁어오는 중...\n');
  const html = await fetchPage('https://news.ycombinator.com');
  const items = parseHN(html);

  console.log('--- 헤커뉴스 상위 10개 글 ---');
  items.forEach((item, i) => {
    console.log(`${i+1}. ${item.title}`);
    console.log(`   ${item.url}`);
  });
})();
