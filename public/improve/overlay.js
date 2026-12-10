/* Improve mode loader — drop into any app:
 *   <script src="https://www.timetobuild.ai/improve/overlay.js" defer></script>
 * Optional data-app="<id>" names the app; otherwise the poller works it out
 * from the page origin. Ordinary visitors get only this file (under 1 KB).
 * Open the page with #improve and it pulls in the real overlay from the same
 * place, which signs in through a popup on timetobuild.ai.
 */
(function () {
  var s = document.currentScript
  if (!s || window.__improve) return
  var hub = new URL(s.src).origin
  var app = s.getAttribute('data-app') || 'auto'
  var loading = false
  var isOn = function () { return /^#improve$/i.test(location.hash) }

  function load() {
    var g = window.__improve
    if (g && g.start) return g.start()
    if (loading) return
    loading = true
    window.__improve = { hub: hub, app: app }
    var t = document.createElement('script')
    t.src = hub + '/improve/overlay-app.js'
    t.async = true
    document.head.appendChild(t)
  }

  if (isOn()) load()
  window.addEventListener('hashchange', function () { if (isOn()) load() })
})()
