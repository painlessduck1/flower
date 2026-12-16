// Picks a quality tier so it runs smoothly out of the box.
// Override any time with ?q=low | medium | high   (e.g. ...?reel&q=high on a strong desktop)
const p = new URLSearchParams(window.location.search)
const ua = navigator.userAgent
export const IS_MOBILE = /Android|iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
const weak = (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4)
const asked = p.get('q')
export const QUALITY_NAME = ['low', 'medium', 'high'].includes(asked) ? asked : (IS_MOBILE || weak ? 'low' : 'medium')
// highest render resolution per tier (it is lowered automatically if the frame rate drops)
export const MAX_DPR = { low: 1, medium: 1.25, high: 1.75 }[QUALITY_NAME]
