(() => {
  'use strict';

  const html = document.documentElement;
  const wantsEnglish = () => new URLSearchParams(location.search).get('lang') === 'en';

  // Set the language before the first paint. A plain URL always opens in Chinese.
  function setLanguage(english) {
    html.lang = english ? 'en' : 'zh-CN';
    html.dataset.lang = english ? 'en' : 'zh';
  }
  setLanguage(wantsEnglish());

  document.addEventListener('DOMContentLoaded', () => {
    const titleZh = document.title;
    const titleEn = 'Xuetong Li · ' + document.body.dataset.titleEn + ' | Xi’an Jiaotong University';
    const language = document.querySelector('.language');
    const nav = document.querySelector('.mast nav');
    const tabs = document.querySelector('.paper-tabs');

    function localize(url, english) {
      if (english) url.searchParams.set('lang', 'en');
      else url.searchParams.delete('lang');
      return url;
    }

    function updateLanguage() {
      const english = wantsEnglish();
      setLanguage(english);
      document.title = english ? titleEn : titleZh;
      nav.setAttribute('aria-label', english ? 'Main navigation' : '主页导航');
      for (const link of document.querySelectorAll('a[data-page]')) {
        link.href = localize(new URL(link.href), english).href;
      }
    }

    language.addEventListener('click', () => {
      const url = localize(new URL(location.href), !wantsEnglish());
      history.replaceState(null, '', url);
      updateLanguage();
    });
    language.hidden = false;
    updateLanguage();

    // Both lists remain available when scripting is disabled.
    function updatePapers() {
      const group = location.hash === '#working' ? 'working' : 'published';
      for (const panel of document.querySelectorAll('[data-collection]')) {
        panel.hidden = panel.dataset.collection !== group;
      }
      for (const button of tabs.querySelectorAll('[data-set]')) {
        button.setAttribute('aria-pressed', String(button.dataset.set === group));
      }
    }

    if (tabs) {
      for (const heading of document.querySelectorAll('.collection-title')) heading.hidden = true;
      tabs.hidden = false;
      tabs.addEventListener('click', (event) => {
        const button = event.target.closest('[data-set]');
        if (!button) return;
        const url = new URL(location.href);
        url.hash = button.dataset.set === 'working' ? 'working' : '';
        history.replaceState(null, '', url);
        updatePapers();
      });
      updatePapers();
      window.addEventListener('hashchange', updatePapers);
    }

    window.addEventListener('pageshow', () => {
      updateLanguage();
      if (tabs) updatePapers();
    });
  });
})();
