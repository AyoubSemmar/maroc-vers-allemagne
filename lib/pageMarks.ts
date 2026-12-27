/**
 * Marks on <html> that are set before the first paint, so that parts which
 * depend on this browser (a closed banner, a signed-in student, daily words)
 * have their place from the start and nothing jumps when they load.
 *   data-nobanner  the visitor closed the top bar
 *   data-member    there is a sign-in cookie
 *   data-learner   a lesson was done here, so the daily words will come
 */
export const BANNER_KEY = 'rihla_banner_dismissed_v1'
export const WORDS_KEY = 'gg-words'

export const pageMarksScript = `
(function(){var d=document.documentElement.dataset;
try{if(localStorage.getItem('${BANNER_KEY}')==='1')d.nobanner='1'}catch(e){}
try{if(/(^|; )sb-[^=]+-auth-token/.test(document.cookie))d.member='1'}catch(e){}
try{if((JSON.parse(localStorage.getItem('${WORDS_KEY}')||'{}').lessons||[]).length)d.learner='1'}catch(e){}
})();
`

export function setMark(name: 'nobanner' | 'member' | 'learner', on: boolean) {
  if (on) document.documentElement.dataset[name] = '1'
  else delete document.documentElement.dataset[name]
}
