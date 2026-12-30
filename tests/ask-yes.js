/* The app asks its yes/no questions in the page (askYes in js/core.js), not with confirm().
   answerAsks(page, yes, seen) answers every such question by itself, like page.on('dialog') did, and passes
   each question's text to seen(text). Not a test of its own: npm test names the test files one by one, and not this one. */
module.exports = async function answerAsks(page, yes, seen) {
  if (seen) page.on('console', m => { const t = m.text(); if (t.startsWith('ASKYES:')) seen(t.slice(7)); });
  await page.addInitScript(a => {
    new MutationObserver(() => {
      const box = document.getElementById('askYes');
      if (!box || box.dataset.seen) return;
      box.dataset.seen = 1;
      console.log('ASKYES:' + box.querySelector('p').textContent);
      box.querySelector(a ? '[data-a="1"]' : '[data-a="0"]').click();
    }).observe(document, { childList: true, subtree: true });
  }, yes);
};
