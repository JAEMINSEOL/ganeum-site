// 빌드 뒤 검사: 만들어진 HTML의 data-gv-cta 값이 모두 src/lib/ganeum-vitals.js 의 ctaIds 에 있는지 본다.
// 없는 이름은 클릭이 "other"로 합쳐져 버튼별로 나눌 수 없으므로 빌드를 실패시킨다(사이트 분석 피드백 2026-12-01, 2절 1번).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const MODULE = new URL('../src/lib/ganeum-vitals.js', import.meta.url);

function readCtaIds() {
  const src = fs.readFileSync(MODULE, 'utf8');
  const m = src.match(/ctaIds\s*:\s*\[([^\]]*)\]/);
  if (!m) throw new Error('cta-check: ganeum-vitals.js 에서 ctaIds 를 찾지 못했습니다.');
  return new Set([...m[1].matchAll(/['"]([^'"]+)['"]/g)].map((x) => x[1]));
}

function* htmlFiles(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

export default function ctaCheck() {
  return {
    name: 'cta-check',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const known = readCtaIds();
        const root = fileURLToPath(dir);
        const missing = new Map();
        let used = 0;
        for (const f of htmlFiles(root)) {
          const html = fs.readFileSync(f, 'utf8');
          for (const m of html.matchAll(/data-gv-cta\s*=\s*["']([^"']*)["']/g)) {
            used++;
            if (!known.has(m[1])) {
              if (!missing.has(m[1])) missing.set(m[1], new Set());
              missing.get(m[1]).add(path.relative(root, f));
            }
          }
        }
        if (missing.size) {
          const lines = [...missing].map(([id, files]) => `  ${id}: ${[...files].slice(0, 3).join(', ')}`);
          throw new Error(`cta-check: ctaIds 에 없는 data-gv-cta 가 있습니다. src/lib/ganeum-vitals.js 에 추가하세요.\n${lines.join('\n')}`);
        }
        logger.info(`data-gv-cta ${used}곳, 이름 ${known.size}개 확인`);
      },
    },
  };
}
