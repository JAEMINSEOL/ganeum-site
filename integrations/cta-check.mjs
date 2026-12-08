// cta_id 검사 두 겹. 없는 이름은 클릭이 "other"로 합쳐져 버튼별로 나눌 수 없으므로 빌드를 실패시킨다
// (사이트 분석 피드백 2026-12-01, 2절 1번 / 시각화 A안 버튼 이름 확정 목록).
// 1) 빌드 시작 전: src 의 data-gv-cta="..." 와 ctaClick('...') 글자 그대로의 값이 모두 GV_CONFIG.ctaIds 에 있는지.
//    이름 꼴(^[a-z][a-z0-9_]{0,39}$)이 아니면 그것도 실패. 개발 서버(astro dev)에서는 경고만 한다.
// 2) 빌드 뒤: 만들어진 HTML 의 data-gv-cta 값을 같은 목록과 다시 맞춘다(동적으로 만든 값까지).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const MODULE = new URL('../src/lib/ganeum-vitals.js', import.meta.url);
const SRC = new URL('../src/', import.meta.url);
const CTA_RE = /^[a-z][a-z0-9_]{0,39}$/;
const SRC_EXT = /\.(astro|m?js|ts|tsx|jsx|md|mdx|html)$/;
// 글자 그대로의 값만 본다. {변수} 나 ctaClick(id) 처럼 동적인 값은 빌드 뒤 HTML 검사가 맡는다.
const SRC_PATTERNS = [/data-gv-cta\s*=\s*["']([^"'<>{}]*)["']/g, /ctaClick\(\s*["']([^"']*)["']/g];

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

function* srcFiles(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* srcFiles(p);
    else if (SRC_EXT.test(e.name)) yield p;
  }
}

/** src 를 훑어 목록에 없거나 꼴이 틀린 이름을 {id: [파일...]} 로 돌려준다. 검사 정본 모듈(ganeum-vitals.js) 자신은 설명 주석이 있어 뺀다 */
export function scanSource(srcDir = fileURLToPath(SRC), known = readCtaIds()) {
  const bad = new Map();
  let used = 0;
  const modulePath = path.resolve(fileURLToPath(MODULE));
  for (const f of srcFiles(srcDir)) {
    if (path.resolve(f) === modulePath) continue;
    const text = fs.readFileSync(f, 'utf8');
    for (const re of SRC_PATTERNS) {
      for (const m of text.matchAll(re)) {
        used++;
        const id = m[1];
        if (CTA_RE.test(id) && known.has(id)) continue;
        if (!bad.has(id)) bad.set(id, new Set());
        bad.get(id).add(path.relative(srcDir, f));
      }
    }
  }
  return { bad, used, known };
}

function report(bad) {
  return [...bad].map(([id, files]) => `  ${JSON.stringify(id)}: ${[...files].slice(0, 3).join(', ')}`).join('\n');
}

export default function ctaCheck() {
  return {
    name: 'cta-check',
    hooks: {
      'astro:config:setup': ({ command, logger }) => {
        const { bad, used, known } = scanSource();
        if (bad.size) {
          const msg = `cta-check: src 에 ctaIds 에 없거나 이름 꼴(소문자로 시작, 소문자 숫자 밑줄 40자 이내)이 아닌 버튼 이름이 있습니다. src/lib/ganeum-vitals.js 의 ctaIds 에 추가하거나 이름을 고치세요.\n${report(bad)}`;
          if (command === 'build') throw new Error(msg);
          logger.warn(msg);
          return;
        }
        logger.info(`src 의 버튼 이름 ${used}곳, 목록 ${known.size}개 확인`);
      },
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
