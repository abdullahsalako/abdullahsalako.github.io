/* Shared Google Analytics bootstrap for every public page. */
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
var analyticsScript = document.createElement('script');
analyticsScript.async = true;
analyticsScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-TH2S1CQT9B';
document.head.appendChild(analyticsScript);
gtag('js', new Date());
/* Normalize .html and /index.html paths so GA4 never splits /contact vs /contact.html. */
var cleanPath = location.pathname
  .replace(/\/index\.html$/, '/')
  .replace(/\.html$/, '') || '/';
gtag('config', 'G-TH2S1CQT9B', {
  page_path: cleanPath + location.search,
  page_location: location.origin + cleanPath + location.search
});
