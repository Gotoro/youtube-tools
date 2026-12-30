browser.runtime.onMessage.addListener(async () => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  // крутим страницу вниз, пока comentarios не перестанут догружаться
  let last = -1;
  while (document.querySelectorAll('ytd-comment-thread-renderer').length !== last) {
    last = document.querySelectorAll('ytd-comment-thread-renderer').length;
    window.scrollBy(0, 3000);
    await sleep(1200);
  }
  window.scrollTo(0, 0);
  const text = [...document.querySelectorAll('ytd-comment-thread-renderer')]
    .map(c => {
      const a = c.querySelector('#author-text'), t = c.querySelector('#content-text');
      return (a ? a.textContent.trim() : '?') + ': ' + (t ? t.textContent.replace(/\s+/g, ' ').trim() : '');
    }).join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], {type: 'text/plain'}));
  a.download = 'comments.txt';
  a.click();
});
