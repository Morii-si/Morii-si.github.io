import type { WorkLogItem } from '../types';
import { CONTENT_VERSION } from '../data/initialData';

const escapeInlineScript = (value: string) => value.replace(/<\/script/gi, '<\\/script');

export function exportPortableHtml(items: WorkLogItem[], futureImageUrl: string) {
  const snapshot = {
    ai_native_journey_logs: JSON.stringify(items),
    ai_native_journey_future_image: futureImageUrl,
    ai_native_journey_content_version: CONTENT_VERSION,
  };
  const bootstrap = `<script data-portable-media>try{const d=${escapeInlineScript(JSON.stringify(snapshot))};Object.entries(d).forEach(([k,v])=>localStorage.setItem(k,v));}catch(e){console.warn('Portable media restore failed',e)}<\/script>`;
  const source = `<!doctype html>\n${document.documentElement.outerHTML}`
    .replace(/<script data-portable-media>[\s\S]*?<\/script>/gi, '')
    .replace('</body>', `${bootstrap}\n</body>`);
  const blob = new Blob([source], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'ai-native-journey-portable.html';
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
