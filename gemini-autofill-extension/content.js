(function () {
  const initialHash = window.location.hash || '';
  const initialHref = window.location.href || '';

  if (initialHash.indexOf('bf_fullscreen=1') !== -1) {
    try {
      sessionStorage.setItem('bf_fullscreen_active', '1');
    } catch (_) {}
  }

  // Capture optional return URL before Gemini router clears hash
  const retMatch = initialHash.match(/[#&]bf_return=([^&]+)/);
  if (retMatch) {
    try {
      sessionStorage.setItem('bf_return_url', decodeURIComponent(retMatch[1]));
    } catch (_) {}
  }

  function isInggriskuTarget() {
    const p = window.location.pathname || '';
    const h = window.location.hash || '';
    let ss = '';
    try {
      ss = sessionStorage.getItem('bf_fullscreen_active') || '';
    } catch (_) {}
    return (
      p.indexOf('/share/ac8c037c304e') !== -1 ||
      initialHref.indexOf('ac8c037c304e') !== -1 ||
      h.indexOf('bf_fullscreen=1') !== -1 ||
      ss === '1'
    );
  }

  if (isInggriskuTarget() && !window.__bfCanvasHooked) {
    window.__bfCanvasHooked = true;
    let hideWrapperEnabled = true;

    function findCanvasIframe() {
      const iframes = document.querySelectorAll('iframe');
      let best = null;
      let bestArea = 0;
      for (let i = 0; i < iframes.length; i++) {
        const fr = iframes[i];
        const src = fr.getAttribute('src') || '';
        const rect = fr.getBoundingClientRect();
        const area = Math.max(0, rect.width) * Math.max(0, rect.height);
        const looksLikeCanvas =
          src.indexOf('scf.usercontent') !== -1 ||
          src.indexOf('usercontent.goog') !== -1;
        if (looksLikeCanvas && (area > 10000 || !best)) {
          return fr;
        }
        if (rect.height > 180 && rect.width > 200 && area > bestArea) {
          best = fr;
          bestArea = area;
        }
      }
      return best;
    }

    function applyFullscreen() {
      try {
        if (!isInggriskuTarget()) return;

        const styleId = 'bf-fullscreen-canvas-style';
        let st = document.getElementById(styleId);
        if (!hideWrapperEnabled) {
          if (st) st.remove();
          return;
        }
        if (!st) {
          st = document.createElement('style');
          st.id = styleId;
          st.textContent =
            'html, body {' +
            '  background: #ffffff !important;' +
            '  margin: 0 !important;' +
            '  padding: 0 !important;' +
            '  width: 100vw !important;' +
            '  height: 100vh !important;' +
            '  overflow: hidden !important;' +
            '}' +
            'iframe[src*="scf.usercontent"],' +
            'iframe[src*="usercontent.goog"],' +
            'share-viewer iframe,' +
            'immersive-panel iframe,' +
            'main iframe {' +
            '  position: fixed !important;' +
            '  top: 0 !important;' +
            '  left: 0 !important;' +
            '  right: 0 !important;' +
            '  bottom: 0 !important;' +
            '  width: 100vw !important;' +
            '  height: 100vh !important;' +
            '  max-width: 100vw !important;' +
            '  max-height: 100vh !important;' +
            '  min-width: 100vw !important;' +
            '  min-height: 100vh !important;' +
            '  margin: 0 !important;' +
            '  padding: 0 !important;' +
            '  border: 0 !important;' +
            '  border-radius: 0 !important;' +
            '  box-shadow: none !important;' +
            '  z-index: 2147483640 !important;' +
            '  background: #ffffff !important;' +
            '}';
          (document.head || document.documentElement).appendChild(st);
        }

        const targetIframe = findCanvasIframe();

        if (targetIframe) {
          const allowAttr = targetIframe.getAttribute('allow') || '';
          if (allowAttr.indexOf('microphone') === -1) {
            targetIframe.setAttribute(
              'allow',
              (allowAttr ? allowAttr + '; ' : '') + 'microphone *; autoplay *'
            );
          }
          const props = {
            position: 'fixed',
            top: '0',
            left: '0',
            right: '0',
            bottom: '0',
            width: '100vw',
            height: '100vh',
            'max-width': '100vw',
            'max-height': '100vh',
            'min-width': '100vw',
            'min-height': '100vh',
            margin: '0',
            padding: '0',
            border: '0',
            'border-radius': '0',
            'box-shadow': 'none',
            'z-index': '2147483640',
            background: '#ffffff',
          };
          for (const k in props) {
            targetIframe.style.setProperty(k, props[k], 'important');
          }

          let p = targetIframe.parentElement;
          while (p && p !== document.documentElement) {
            p.style.setProperty('transform', 'none', 'important');
            p.style.setProperty('filter', 'none', 'important');
            p.style.setProperty('contain', 'none', 'important');
            p.style.setProperty('clip-path', 'none', 'important');
            p.style.setProperty('isolation', 'auto', 'important');
            p.style.setProperty('will-change', 'auto', 'important');
            p.style.setProperty('perspective', 'none', 'important');
            p.style.setProperty('backdrop-filter', 'none', 'important');
            p.style.setProperty('border-radius', '0', 'important');
            p.style.setProperty('overflow', 'visible', 'important');
            p.style.setProperty('background', '#ffffff', 'important');
            p.style.setProperty('margin', '0', 'important');
            p.style.setProperty('padding', '0', 'important');
            p.style.setProperty('max-width', '100vw', 'important');
            p.style.setProperty('max-height', '100vh', 'important');
            p = p.parentElement;
          }
        }

        const nodes = document.querySelectorAll('header, footer, nav, bard-sidenav, a, button, div, span');
        for (let j = 0; j < nodes.length; j++) {
          const el = nodes[j];
          if (el.id === 'bf-inggrisku-bar' || el.closest('#bf-inggrisku-bar')) continue;
          if (targetIframe && (el.contains(targetIframe) || el === targetIframe)) continue;
          const txt = (el.innerText || '').trim();
          if (
            txt === 'Report unsafe content' ||
            txt === 'Try Gemini Canvas' ||
            txt === 'Gemini' ||
            txt === 'Created with Gemini'
          ) {
            const box =
              el.closest('header, footer, nav, [role="banner"], [role="contentinfo"]') || el;
            if (!targetIframe || !box.contains(targetIframe)) {
              box.style.setProperty('display', 'none', 'important');
            }
          }
        }

        if (!document.getElementById('bf-inggrisku-bar') && document.body) {
          const bar = document.createElement('div');
          bar.id = 'bf-inggrisku-bar';
          bar.style.cssText =
            'position:fixed;top:8px;left:8px;z-index:2147483647;display:flex;gap:6px;align-items:center;opacity:0.88;transition:opacity 0.15s;';
          bar.onmouseenter = () => (bar.style.opacity = '1');
          bar.onmouseleave = () => (bar.style.opacity = '0.88');

          const homeBtn = document.createElement('button');
          homeBtn.type = 'button';
          homeBtn.textContent = '🏠 Home';
          homeBtn.title = 'Kembali ke BrainForge Dashboard';
          homeBtn.style.cssText =
            'padding:5px 10px;border-radius:999px;border:1px solid #cbd5e1;background:#ffffff;color:#1565c0;font:700 12px/1 sans-serif;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,0.14);';
          homeBtn.onclick = () => {
            try {
              sessionStorage.removeItem('bf_fullscreen_active');
            } catch (_) {}
            let retUrl = '';
            try {
              retUrl = sessionStorage.getItem('bf_return_url') || '';
            } catch (_) {}
            if (retUrl && retUrl.indexOf('http') === 0) {
              window.location.href = retUrl;
              return;
            }
            if (window.history.length > 1) {
              window.history.back();
              return;
            }
            window.location.href = 'http://localhost:8765/index.html';
          };

          const toggleBtn = document.createElement('button');
          toggleBtn.type = 'button';
          toggleBtn.textContent = '⛶';
          toggleBtn.title = 'Toggle Hide Banner Gemini';
          toggleBtn.style.cssText =
            'padding:5px 8px;border-radius:999px;border:1px solid #cbd5e1;background:#ffffff;color:#334155;font:700 12px/1 sans-serif;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,0.14);';
          toggleBtn.onclick = () => {
            hideWrapperEnabled = !hideWrapperEnabled;
            if (!hideWrapperEnabled) {
              window.location.reload();
            } else {
              applyFullscreen();
            }
          };

          bar.append(homeBtn, toggleBtn);
          document.body.appendChild(bar);
        }
      } catch (_) {}
    }

    window.__bfApplyFullscreen = applyFullscreen;
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', applyFullscreen);
    } else {
      applyFullscreen();
    }
    setInterval(applyFullscreen, 350);
    if (window.MutationObserver) {
      new MutationObserver(applyFullscreen).observe(document.documentElement, {
        childList: true,
        subtree: true,
      });
    }
  }

  // 2. Capture #bf_prompt immediately at document_start before Gemini router clears hash
  const match = initialHash.match(/[#&]bf_prompt=([^&]+)/);
  if (!match) return;

  let promptText = null;
  try {
    promptText = decodeURIComponent(match[1]);
  } catch {
    return;
  }
  if (!promptText) return;

  function fillGeminiBox() {
    const selectors = [
      'rich-textarea div.ql-editor[contenteditable="true"]',
      'div.ql-editor[contenteditable="true"]',
      'div[contenteditable="true"][role="textbox"]',
      'textarea',
    ];

    let editor = null;
    for (const sel of selectors) {
      const el = document.querySelector(sel);
      if (el) {
        editor = el;
        break;
      }
    }

    if (!editor) return false;

    editor.focus();

    if (editor.tagName === 'TEXTAREA') {
      editor.value = promptText;
      editor.dispatchEvent(new Event('input', { bubbles: true }));
    } else {
      editor.innerHTML = '';
      const lines = promptText.split('\n');
      lines.forEach((line) => {
        const p = document.createElement('p');
        p.textContent = line || '\u200B';
        editor.appendChild(p);
      });
      editor.classList.remove('ql-blank');
      editor.dispatchEvent(new InputEvent('input', { bubbles: true, data: promptText }));
    }

    return true;
  }

  let attempts = 0;
  const timer = setInterval(() => {
    attempts++;
    if (fillGeminiBox() || attempts > 60) {
      clearInterval(timer);
    }
  }, 250);
})();
