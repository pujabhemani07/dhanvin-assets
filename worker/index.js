const PREMIUM_V='2026-12-21h';
const GLOBAL_CONTACT_FIX_JS = `
document.querySelectorAll('a[href^="mailto:"],a[href*="wa.me"],a[href^="tel:"]').forEach(a=>{
  const h=(a.getAttribute('href')||'').toLowerCase();
  if(h.startsWith('mailto:')) a.setAttribute('href','mailto:info@dhanvinassets.com');
  if(h.includes('wa.me')) a.setAttribute('href','https://wa.me/919920082826');
  if(h.startsWith('tel:') && h.includes('9999999999')) a.setAttribute('href','tel:+919920082826');
});
document.querySelectorAll('body *').forEach(el=>{
  if(el.children.length===0 && el.textContent){
    el.textContent=el.textContent.replaceAll('hello@dhanvinassets.com','info@dhanvinassets.com').replaceAll('dhanvinassetspvtltd@gmail.com','info@dhanvinassets.com');
  }
});
`;

const BRAND_CSS = `
:root{--da-purple:#4b2e83;--da-blue:#2448d8;--da-gold:#d4af37;--da-ink:#201735}
body{background:#f8f7fc!important;color:var(--da-ink);overflow-x:hidden}
body>div.fixed.top-0.w-full.z-40{z-index:1001!important;background:#17102c!important;padding:7px 0!important;min-height:32px!important}
header.fixed.top-8{z-index:1000!important;top:42px!important;width:min(1400px,calc(100% - 44px))!important;border-radius:28px!important;background:rgba(255,255,255,.98)!important;border:1px solid rgba(75,46,131,.10)!important;box-shadow:0 12px 38px rgba(32,20,67,.12)!important;padding:7px 24px!important}
header.fixed.top-8>div{min-height:68px!important}
header.fixed.top-8 nav{gap:24px!important}
header.fixed.top-8 nav a{font-size:13px!important;color:#55515f!important}
header.fixed.top-8 nav a:first-child{color:#4b2e83!important;font-weight:700!important}
.nav-inner{display:flex!important;align-items:center!important;gap:22px!important}
.nav-inner>.links{flex:1 1 auto!important;min-width:0!important}
.nav-inner>.actions{flex:0 0 auto!important}
.hero,body>section:first-of-type{background:linear-gradient(135deg,#f0e8ff 0%,#eeeaff 36%,#e8efff 72%,#fff 100%)!important}
.hero{min-height:760px!important;padding-top:145px!important;padding-bottom:80px!important}
.hero-container{max-width:1240px!important;gap:54px!important}
.hero-badge{background:rgba(255,255,255,.65)!important;border-color:rgba(75,46,131,.16)!important;color:#4b2e83!important;box-shadow:0 6px 18px rgba(75,46,131,.06)!important}
.hero-title{font-size:clamp(3rem,5.2vw,5.25rem)!important;line-height:1.02!important;letter-spacing:-.055em!important;color:#4b2e83!important}
.hero-title .gradient-text{background:linear-gradient(90deg,#4b2e83,#2448d8)!important;-webkit-background-clip:text!important;background-clip:text!important}
.hero-desc{font-size:1.08rem!important;max-width:650px!important;color:#4e5567!important;line-height:1.7!important}
.hero-illustration{min-height:470px!important}.hero-svg{max-width:560px!important;filter:drop-shadow(0 22px 44px rgba(75,46,131,.16))!important}
.float-card{border-radius:18px!important;box-shadow:0 16px 38px rgba(50,35,80,.14)!important}.hero-stats{background:rgba(255,255,255,.72)!important;border-color:rgba(255,255,255,.9)!important;backdrop-filter:blur(12px)!important}
.trusted-by{background:#fff!important;padding:28px 0!important}.trusted-label{letter-spacing:2.2px!important}
.partner-chip{background:#fff!important;border-color:#e8e4ef!important;box-shadow:0 3px 12px rgba(50,35,80,.04)!important}
.section-padding{padding:92px 0!important}.section-header{margin-bottom:46px!important}.section-title{font-size:clamp(2rem,3.3vw,3rem)!important;letter-spacing:-.035em!important}.section-subtitle{max-width:680px!important}
.premium-card,.service-card,.testimonial-card,.blog-card,.calculator-card,.contact-card,.insight-card{border-radius:22px!important;box-shadow:0 12px 38px rgba(58,38,93,.08)!important;border:1px solid rgba(75,46,131,.08)!important;background:#fff!important}
.premium-card:hover,.service-card:hover,.testimonial-card:hover,.blog-card:hover,.calculator-card:hover,.contact-card:hover,.insight-card:hover{transform:translateY(-5px)!important;box-shadow:0 20px 48px rgba(58,38,93,.13)!important}
.cta-section,.newsletter-box{background:linear-gradient(135deg,#4b2e83,#2448d8)!important}
.page-hero{background:linear-gradient(135deg,#4b2e83,#2448d8)!important}
.whatsapp-float{z-index:1200!important}
footer{background:linear-gradient(135deg,#160d2d,#26134b)!important}

/* ===== ABSOLUTE FINAL FOOTER RESET ===== */
footer.footer{display:block!important;width:100%!important;box-sizing:border-box!important;}
footer.footer *{box-sizing:border-box!important;}
footer.footer .container{width:min(1200px,calc(100% - 48px))!important;margin:0 auto!important;}
footer.footer .footer-grid{display:grid!important;grid-template-columns:1.15fr 1fr 1.35fr 1.55fr!important;column-gap:56px!important;row-gap:36px!important;align-items:start!important;}
footer.footer .footer-grid>div{display:block!important;min-width:0!important;width:auto!important;float:none!important;}
footer.footer .footer-col h4{display:block!important;margin:0 0 18px!important;font-size:16px!important;line-height:1.25!important;}
footer.footer .footer-grid ul,
footer.footer ul.footer-contact{display:block!important;list-style:none!important;margin:0!important;padding:0!important;width:100%!important;float:none!important;}
footer.footer .footer-grid ul li,
footer.footer ul.footer-contact li{display:block!important;position:static!important;float:none!important;clear:both!important;width:100%!important;height:auto!important;margin:0 0 10px!important;padding:0!important;line-height:1.55!important;white-space:normal!important;}
footer.footer .footer-grid ul li::before{display:none!important;}
footer.footer .footer-grid ul li a{display:block!important;width:100%!important;margin:0!important;padding:0!important;line-height:1.55!important;white-space:normal!important;word-break:normal!important;overflow-wrap:anywhere!important;}
footer.footer .footer-contact-col{padding-left:28px!important;border-left:1px solid rgba(255,255,255,.16)!important;}
footer.footer ul.footer-contact li{display:flex!important;align-items:flex-start!important;gap:10px!important;}
footer.footer ul.footer-contact li i{display:block!important;flex:0 0 18px!important;width:18px!important;margin-top:4px!important;}
footer.footer ul.footer-contact li a{flex:1 1 auto!important;width:auto!important;}
footer.footer .footer-brand-name{display:inline-block!important;font-size:20px!important;font-weight:800!important;margin-bottom:14px!important;color:#fff!important;text-decoration:none!important;}
footer.footer .footer-brand-name span{color:#d4af37!important;}
footer.footer .footer-tagline{display:block!important;max-width:270px!important;margin:0 0 22px!important;line-height:1.65!important;}
footer.footer .social-links{display:flex!important;flex-direction:row!important;align-items:center!important;gap:12px!important;width:auto!important;}
footer.footer .social-link{display:flex!important;align-items:center!important;justify-content:center!important;width:36px!important;height:36px!important;}
footer.footer .footer-bottom{display:block!important;width:100%!important;margin-top:44px!important;}
footer.footer .footer-disclaimer{display:block!important;width:100%!important;max-width:none!important;margin:0 0 10px!important;line-height:1.65!important;}
footer.footer .footer-legal{display:flex!important;align-items:center!important;gap:16px!important;flex-wrap:wrap!important;}
@media(max-width:900px){
 footer.footer .footer-grid{grid-template-columns:1fr 1fr!important;column-gap:36px!important;}
 footer.footer .footer-contact-col{padding-left:0!important;border-left:0!important;}
}
@media(max-width:600px){
 footer.footer .container{width:calc(100% - 32px)!important;}
 footer.footer .footer-grid{grid-template-columns:1fr!important;}
 footer.footer .footer-contact-col{padding-left:0!important;border-left:0!important;}
}
/* FINAL FOOTER LAYOUT FIX */
/* FINAL FOOTER TYPOGRAPHY + REGISTRATION FIX */
footer .footer-grid{grid-template-columns:minmax(250px,1.2fr) minmax(180px,.85fr) minmax(220px,1.05fr) minmax(270px,1.25fr)!important;column-gap:48px!important;row-gap:36px!important;align-items:start!important}
footer .footer-grid>div{min-width:0!important}
footer .footer-grid ul{display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:0!important;list-style:none!important;margin:0!important;padding:0!important}
footer .footer-grid ul li{display:block!important;width:100%!important;height:auto!important;margin:0 0 12px!important;padding:0!important;line-height:1.45!important;white-space:normal!important;float:none!important;clear:both!important}
footer.footer .footer-col ul:not(.footer-contact),footer.footer .footer-grid .footer-col ul:not(.footer-contact){display:flex!important;flex-direction:column!important;align-items:flex-start!important;justify-content:flex-start!important;gap:0!important;width:100%!important}
footer.footer .footer-col ul:not(.footer-contact)>li,footer.footer .footer-grid .footer-col ul:not(.footer-contact)>li{display:block!important;flex:0 0 auto!important;width:100%!important;margin:0 0 10px!important;padding:0!important;line-height:1.55!important;white-space:normal!important}
footer.footer .footer-col ul:not(.footer-contact)>li>a{display:block!important;width:100%!important}
footer.footer .footer-contact-col ul.footer-contact{display:flex!important;flex-direction:column!important;gap:0!important}
footer.footer .footer-contact-col ul.footer-contact>li{display:flex!important;flex:0 0 auto!important;width:100%!important;margin:0 0 10px!important;padding:0!important}

footer .footer-grid ul li a{display:inline-block!important;width:auto!important;max-width:100%!important;line-height:1.45!important;white-space:normal!important;word-break:normal!important;overflow-wrap:anywhere!important;margin:0!important;padding:0!important}
footer .footer-col h4{display:block!important;margin:0 0 20px!important;line-height:1.25!important}
footer .footer-brand-name{display:inline-block!important;line-height:1.25!important;margin:0 0 16px!important}
footer .footer-tagline{display:block!important;max-width:300px!important;margin:0 0 14px!important;line-height:1.65!important}
footer .footer-registration{display:block!important;max-width:300px!important;margin:0 0 20px!important;color:rgba(255,255,255,.68)!important;font-size:.78rem!important;line-height:1.7!important;white-space:normal!important}
footer .footer-contact-col{padding-left:0!important;border-left:0!important}
footer ul.footer-contact li{display:flex!important;align-items:flex-start!important;width:100%!important;gap:10px!important;margin:0 0 14px!important}
footer ul.footer-contact li a{display:inline-block!important;flex:1 1 auto!important;width:auto!important;max-width:100%!important;line-height:1.5!important;overflow-wrap:anywhere!important}
footer .social-links{display:flex!important;flex-direction:row!important;gap:12px!important}
@media(max-width:900px){footer .footer-grid{grid-template-columns:1fr 1fr!important;column-gap:36px!important}}
@media(max-width:600px){footer .footer-grid{grid-template-columns:1fr!important;row-gap:28px!important}.footer-registration{max-width:100%!important}}

footer .footer-grid{display:grid!important;grid-template-columns:minmax(220px,1.25fr) minmax(160px,.9fr) minmax(190px,1.15fr) minmax(300px,1.5fr)!important;gap:3.5rem!important;align-items:start!important;width:100%!important}
footer .footer-grid>div{min-width:0!important}
footer .footer-logo{display:inline-flex!important;align-items:center!important;margin-bottom:1rem!important}
footer .footer-tagline{display:block!important;max-width:260px!important;line-height:1.65!important;margin:0 0 1.5rem!important}
footer .footer-grid ul{display:flex!important;flex-direction:column!important;gap:.65rem!important;list-style:none!important;margin:0!important;padding:0!important}
footer .footer-grid ul li{display:block!important;margin:0!important;padding:0!important;line-height:1.5!important}
footer .footer-grid ul li a{display:block!important;white-space:normal!important;line-height:1.5!important}
footer .footer-col h4{margin:0 0 1rem!important}
footer .footer-contact li{display:flex!important;align-items:flex-start!important;gap:.65rem!important;margin:0 0 .8rem!important}
footer .footer-contact li a{display:inline!important;white-space:normal!important;word-break:break-word!important}
footer .social-links{display:flex!important;flex-direction:row!important;gap:.75rem!important;margin-top:1rem!important}
footer .social-link{display:flex!important;width:36px!important;height:36px!important;align-items:center!important;justify-content:center!important}
footer .footer-bottom{display:block!important;width:100%!important}
footer .footer-disclaimer{display:block!important;max-width:1100px!important;line-height:1.65!important}
footer .footer-legal{display:flex!important;align-items:center!important;gap:1.5rem!important;flex-wrap:wrap!important}
@media(max-width:900px){
 footer .footer-grid{grid-template-columns:1fr 1fr!important;gap:2.5rem!important}
}
@media(max-width:600px){
 footer .footer-grid{grid-template-columns:1fr!important;gap:2rem!important}
 footer .footer-tagline{max-width:320px!important}
}

/* Dark-mode hardening for worker-injected reference styles. */
html[data-theme="dark"] body{background:#0f0a1e!important;color:#f0efff!important}
html[data-theme="dark"] header.fixed.top-8{background:rgba(15,10,30,.96)!important;border-color:#2e2550!important;box-shadow:0 12px 38px rgba(0,0,0,.35)!important}
html[data-theme="dark"] header.fixed.top-8 nav a{color:#b0aac8!important}
html[data-theme="dark"] header.fixed.top-8 nav a:first-child{color:#d8cdf5!important}
html[data-theme="dark"] .hero,html[data-theme="dark"] body>section:first-of-type{background:linear-gradient(135deg,#1a1130 0%,#15132b 42%,#101b36 100%)!important}
html[data-theme="dark"] .hero-badge{background:rgba(75,46,131,.25)!important;border-color:rgba(107,71,184,.4)!important;color:#d8cdf5!important}
html[data-theme="dark"] .hero-title{color:#f0efff!important}
html[data-theme="dark"] .hero-title .gradient-text{background:linear-gradient(90deg,#c9b8ff,#7f9cff)!important;-webkit-background-clip:text!important;background-clip:text!important}
html[data-theme="dark"] .hero-desc{color:#b0aac8!important}
html[data-theme="dark"] .hero-stats{background:#1e1535!important;border-color:#2e2550!important}
html[data-theme="dark"] .float-card{background:#1e1535!important;border-color:#2e2550!important;color:#f0efff!important}
html[data-theme="dark"] .trusted-by{background:#1a1130!important}
html[data-theme="dark"] .partner-chip{background:#1e1535!important;border-color:#2e2550!important;color:#b0aac8!important}
html[data-theme="dark"] .premium-card,html[data-theme="dark"] .service-card,html[data-theme="dark"] .testimonial-card,html[data-theme="dark"] .blog-card,html[data-theme="dark"] .calculator-card,html[data-theme="dark"] .contact-card,html[data-theme="dark"] .insight-card,html[data-theme="dark"] .benefit-card,html[data-theme="dark"] .comparison-card,html[data-theme="dark"] .calc-wrapper{background:#1e1535!important;border-color:#2e2550!important;color:#f0efff!important;box-shadow:0 12px 38px rgba(0,0,0,.28)!important}
html[data-theme="dark"] .premium-card p,html[data-theme="dark"] .service-card p,html[data-theme="dark"] .testimonial-card p,html[data-theme="dark"] .blog-card p,html[data-theme="dark"] .contact-card p,html[data-theme="dark"] .insight-card p,html[data-theme="dark"] .benefit-card p,html[data-theme="dark"] .comparison-card p,html[data-theme="dark"] .section-subtitle,html[data-theme="dark"] .tl-content p{color:#b0aac8!important}
html[data-theme="dark"] .section-title,html[data-theme="dark"] h1,html[data-theme="dark"] h2,html[data-theme="dark"] h3,html[data-theme="dark"] h4,html[data-theme="dark"] h5,html[data-theme="dark"] h6{color:#f0efff}
html[data-theme="dark"] .section-badge{background:rgba(75,46,131,.3)!important;border-color:rgba(107,71,184,.4)!important;color:#d8cdf5!important}
html[data-theme="dark"] .page-hero{background:linear-gradient(135deg,#251442,#1b2450)!important}
html[data-theme="dark"] .service-illustration{background:linear-gradient(135deg,#1a1130,#101b36)!important}
html[data-theme="dark"] .related-chip{background:#1e1535!important;border-color:#2e2550!important;color:#b0aac8!important}
html[data-theme="dark"] .cta-section,html[data-theme="dark"] .newsletter-box{background:linear-gradient(135deg,#321b5d,#1f3eb5)!important}
html[data-theme="dark"] footer{background:linear-gradient(135deg,#0b0715,#17102c)!important}
html[data-theme="dark"] .theme-toggle{background:#1a1130!important;color:#f0efff!important;border-color:#2e2550!important}

/* FINAL SERVICE-PAGE READABILITY OVERRIDE — must come after every injected brand rule. */
.page-hero{background:#24104f!important;color:#fff!important;opacity:1!important;}
.page-hero::before{display:none!important;}
.page-hero .container{position:relative!important;z-index:3!important;}
.page-hero-title{color:#fff!important;font-weight:800!important;text-shadow:none!important;}
.page-hero-title i{color:#f5c842!important;}
.page-hero p{color:#fff!important;font-weight:500!important;text-shadow:none!important;}
.breadcrumb,.breadcrumb a{color:#fff!important;font-weight:600!important;}
.breadcrumb span{color:#f5c842!important;font-weight:700!important;}
.breadcrumb i{color:#d8cfff!important;}
html[data-theme="dark"] .page-hero{background:#120925!important;color:#fff!important;}
html[data-theme="dark"] .page-hero-title,html[data-theme="dark"] .page-hero p,html[data-theme="dark"] .breadcrumb,html[data-theme="dark"] .breadcrumb a{color:#fff!important;}


input,select,textarea{border-radius:12px!important}
@media(max-width:1024px){header.fixed.top-8{width:calc(100% - 24px)!important}.hero{min-height:auto!important;padding-top:135px!important}.hero-container{grid-template-columns:1fr!important;gap:34px!important}.hero-illustration{min-height:390px}.hero-svg{margin:auto}.hero-title{font-size:clamp(2.7rem,8vw,4.4rem)!important}}
@media(max-width:640px){header.fixed.top-8{top:38px!important;width:calc(100% - 14px)!important;border-radius:20px!important;padding:5px 9px!important}header.fixed.top-8>div{min-height:52px!important}.hero{padding-top:118px!important;padding-bottom:55px!important}.hero-title{font-size:clamp(2.35rem,12vw,3.5rem)!important}.hero-desc{font-size:.98rem!important}.hero-btns .btn{width:100%;justify-content:center}.hero-illustration{min-height:300px}.section-padding{padding:64px 0!important}}

/* ===== FINAL FOOTER ROW OVERRIDE ===== */
footer.footer .footer-grid{display:grid!important;grid-template-columns:minmax(240px,1.2fr) minmax(180px,.9fr) minmax(220px,1.05fr) minmax(250px,1.2fr)!important;gap:36px 48px!important;align-items:start!important}
footer.footer .footer-col{display:flex!important;flex-direction:column!important;align-items:flex-start!important;min-width:0!important}
footer.footer .footer-col h4{display:block!important;width:100%!important;margin:0 0 18px!important}
footer.footer .footer-col>ul{display:flex!important;flex-direction:column!important;align-items:flex-start!important;width:100%!important;gap:0!important;margin:0!important;padding:0!important;list-style:none!important}
footer.footer .footer-col>ul>li{display:block!important;flex:0 0 auto!important;width:100%!important;height:auto!important;margin:0 0 10px!important;padding:0!important;line-height:1.55!important;white-space:normal!important;float:none!important;clear:both!important}
footer.footer .footer-col>ul>li>a{display:block!important;width:100%!important;height:auto!important;margin:0!important;padding:0!important;line-height:1.55!important;white-space:normal!important}
footer.footer .footer-contact-col ul.footer-contact{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:0!important;width:100%!important}
footer.footer .footer-contact-col ul.footer-contact>li{display:flex!important;flex:0 0 auto!important;width:100%!important;margin:0 0 10px!important}
@media(max-width:900px){footer.footer .footer-grid{grid-template-columns:1fr 1fr!important}}
@media(max-width:600px){footer.footer .footer-grid{grid-template-columns:1fr!important}}
`;

const SERVICE_MATCH_CSS = `
/* Match the approved Mutual Funds visual system on every OTHER service page.
   Mutual Funds is intentionally excluded by the Worker path check. */
body{background:#f8f8fd!important;color:#181522!important}
.page-hero{background:#1b1238!important;color:#fff!important;min-height:320px!important;padding:145px 0 80px!important;position:relative!important;overflow:hidden!important}
.page-hero::before{content:""!important;display:block!important;position:absolute!important;width:520px!important;height:520px!important;right:-180px!important;top:-250px!important;border-radius:50%!important;background:radial-gradient(circle,rgba(255,255,255,.14),transparent 68%)!important;pointer-events:none!important}
.page-hero .container{position:relative!important;z-index:2!important}
.page-hero .breadcrumb,.page-hero .breadcrumb a{color:#fff!important;font-weight:600!important}
.page-hero .breadcrumb span:last-child{color:#f5c842!important;font-weight:700!important}
.page-hero .breadcrumb i{color:#d8cfff!important}
.page-hero-title{color:#fff!important;font-weight:800!important;text-shadow:0 2px 10px rgba(0,0,0,.25)!important}
.page-hero-title i{color:#f5c842!important}
.page-hero p{color:#fff!important;font-weight:600!important;opacity:1!important;text-shadow:0 1px 6px rgba(0,0,0,.2)!important}
.service-detail-intro{padding-top:76px!important;padding-bottom:76px!important}
.section-padding{padding-top:84px!important;padding-bottom:84px!important}
.section-padding[style*="var(--bg-light)"]{background:#faf9fd!important}
.section-badge{background:#f0ecff!important;border:1px solid #ddd4f1!important;color:#4b2e83!important}
.gradient-text{background:linear-gradient(100deg,#4b2e83,#2448d8)!important;-webkit-background-clip:text!important;background-clip:text!important;-webkit-text-fill-color:transparent!important}
.service-illustration{background:linear-gradient(135deg,#f0eaff,#e9edff)!important;border:1px solid #e1daf0!important;box-shadow:0 18px 45px rgba(50,35,95,.09)!important;border-radius:24px!important}
.service-illustration i{color:#4b2e83!important;filter:drop-shadow(0 8px 18px rgba(75,46,131,.2))!important}
.benefit-card,.step-card,.related-chip{transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease!important}
.benefit-card,.step-card{background:#fff!important;border:1px solid #e7e3ef!important;border-radius:17px!important;box-shadow:0 12px 32px rgba(49,35,91,.06)!important}
.benefit-card:hover,.step-card:hover{transform:translateY(-5px)!important;box-shadow:0 20px 45px rgba(49,35,91,.12)!important;border-color:#d9d0ec!important}
.benefit-icon{color:#4b2e83!important;background:#f0ecff!important}
.step-num{background:#fff!important;border:1px solid #ddd6e8!important;color:#4b2e83!important;box-shadow:0 8px 20px rgba(51,34,91,.08)!important}
.step-card:hover .step-num{background:#4b2e83!important;color:#fff!important;border-color:#4b2e83!important}
.related-chip{background:#f0ecff!important;border:1px solid #ddd4f1!important;color:#4b2e83!important}
.related-chip:hover{background:#4b2e83!important;color:#fff!important;transform:translateY(-3px)!important}
.cta-section{background:linear-gradient(135deg,#4b2e83,#2448d8)!important}
.cta-box{background:transparent!important}
.btn-gold{background:#d4af37!important;color:#24104f!important;box-shadow:0 10px 24px rgba(212,175,55,.25)!important}
.btn-whatsapp{background:#20d76b!important;color:#fff!important}
html[data-theme="dark"] body{background:#110b25!important;color:#f8f6ff!important}
html[data-theme="dark"] .page-hero{background:#120925!important}
html[data-theme="dark"] .section-padding[style*="var(--bg-light)"]{background:#15102a!important}
html[data-theme="dark"] .service-detail-intro{background:#110b25!important}
html[data-theme="dark"] .service-illustration{background:linear-gradient(135deg,#201638,#17203f)!important;border-color:#3b2d55!important;box-shadow:0 18px 45px rgba(0,0,0,.28)!important}
html[data-theme="dark"] .section-badge{background:rgba(75,46,131,.3)!important;border-color:rgba(107,71,184,.4)!important;color:#d8cdf5!important}
html[data-theme="dark"] .benefit-card,html[data-theme="dark"] .step-card{background:#201638!important;border-color:#3b2d55!important;color:#f8f6ff!important;box-shadow:0 12px 38px rgba(0,0,0,.28)!important}
html[data-theme="dark"] .benefit-card p,html[data-theme="dark"] .step-card p{color:#bdb5cc!important}
html[data-theme="dark"] .benefit-icon{background:rgba(75,46,131,.3)!important;color:#d8cdf5!important}
html[data-theme="dark"] .step-num{background:#201638!important;border-color:#3b2d55!important;color:#d8cdf5!important}
html[data-theme="dark"] .related-chip{background:#201638!important;border-color:#3b2d55!important;color:#d8cdf5!important}
html[data-theme="dark"] .section-title,html[data-theme="dark"] h2,html[data-theme="dark"] h3,html[data-theme="dark"] h4{color:#f8f6ff!important}
html[data-theme="dark"] .service-detail-intro p,html[data-theme="dark"] .section-padding p{color:#bdb5cc!important}
html[data-theme="dark"] .cta-section{background:linear-gradient(135deg,#321b5d,#1f3eb5)!important}html[data-theme="dark"] .text-brand{color:#fff!important}html[data-theme="dark"] .text-brand span{color:#b9a6e8!important}html[data-theme="dark"] .referral-wrap{background:linear-gradient(135deg,#17102a,#201638)!important;border-color:#3b2d55!important}.referral-benefit{background:#201638!important;border-color:#3b2d55!important}.referral-copy p,.referral-benefit span{color:#bdb5cc!important}@media(max-width:760px){.referral-wrap{grid-template-columns:1fr!important;padding:24px!important}}
 .text-brand{font-family:Poppins,Inter,sans-serif!important;font-weight:800!important;letter-spacing:.08em!important;font-size:1.2rem!important;color:#1b1238!important;text-decoration:none!important}.text-brand span{color:#4b2e83!important}.referral-wrap{display:grid!important;grid-template-columns:1.2fr .8fr!important;gap:28px!important;padding:38px!important;border:1px solid #e7e3ef!important;border-radius:24px!important;background:linear-gradient(135deg,#fff,#f7f4ff)!important;box-shadow:0 18px 45px rgba(49,35,91,.08)!important}.referral-copy h3{font-size:1.65rem!important;margin:14px 0 10px!important}.referral-copy p{color:#666!important;line-height:1.7!important}.referral-icon{width:58px!important;height:58px!important;display:grid!important;place-items:center!important;border-radius:16px!important;background:#f0ecff!important;color:#4b2e83!important;font-size:1.35rem!important}.referral-benefits{display:flex!important;flex-direction:column!important;gap:14px!important;justify-content:center!important}.referral-benefit{display:flex!important;gap:14px!important;align-items:flex-start!important;padding:16px!important;border-radius:16px!important;background:#fff!important;border:1px solid #eee9f5!important}.referral-benefit>i{color:#4b2e83!important;font-size:1.1rem!important;margin-top:3px!important;width:22px!important}.referral-benefit strong,.referral-benefit span{display:block!important}.referral-benefit span{font-size:.88rem!important;color:#777!important;margin-top:3px!important}.footer-contact{display:flex!important;flex-direction:column!important;gap:12px!important;margin:0!important;padding:0!important;list-style:none!important}.footer-contact li{display:flex!important;align-items:flex-start!important;gap:10px!important;margin:0!important;padding:0!important;white-space:normal!important}.footer-contact li a{display:inline-block!important;line-height:1.5!important;word-break:break-word!important}.footer-contact li i{width:16px!important;flex:0 0 16px!important}.footer-contact-col{min-width:0!important}
`;

const BRAND_JS = `
(function(){
 function init(){
  const drawer=document.getElementById('mobile-menu-drawer');
  const open=document.getElementById('mobile-menu-btn');
  const close=document.getElementById('mobile-menu-close');
  const html=document.documentElement;
  document.querySelectorAll('.theme-toggle').forEach(btn=>{if(btn.dataset.daBound)return;btn.dataset.daBound='1';btn.addEventListener('click',function(){const next=html.getAttribute('data-theme')==='dark'?'light':'dark';html.setAttribute('data-theme',next);try{localStorage.setItem('da-theme',next)}catch(e){}document.querySelectorAll('.sun-icon').forEach(i=>i.classList.toggle('hidden',next!=='dark'));document.querySelectorAll('.moon-icon').forEach(i=>i.classList.toggle('hidden',next==='dark'))})});
  if(open&&drawer&&!open.dataset.daBound){open.dataset.daBound='1';open.addEventListener('click',()=>{drawer.classList.remove('hidden');document.body.classList.add('menu-open')})}
  if(close&&drawer&&!close.dataset.daBound){close.dataset.daBound='1';close.addEventListener('click',()=>{drawer.classList.add('hidden');document.body.classList.remove('menu-open')})}
  const saved=(function(){try{return localStorage.getItem('da-theme')}catch(e){return null}})()||html.getAttribute('data-theme')||'light';html.setAttribute('data-theme',saved);document.querySelectorAll('.sun-icon').forEach(i=>i.classList.toggle('hidden',saved!=='dark'));document.querySelectorAll('.moon-icon').forEach(i=>i.classList.toggle('hidden',saved==='dark'));
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();`;


const FOOTER_HTML = `
<div class="container"><div class="footer-grid">
<div class="footer-brand"><a href="/" class="footer-brand-name">Dhanvin Assets</a><p class="footer-tagline">Your trusted partner in building lasting wealth and securing your family's financial future.</p><div class="social-links"><a href="https://www.instagram.com/dhanvinassets/" class="social-link" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a><a href="https://wa.me/919920082826" class="social-link" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a></div></div>
<div class="footer-col"><h4>Quick Links</h4><ul><li><a href="/">Home</a></li><li><a href="/about.html">About Us</a></li><li><a href="/referral-associate.html">Referral Associate</a></li><li><a href="/calculators.html">Calculators</a></li><li><a href="/market-insights.html">Market Insights</a></li><li><a href="/blog.html">Blog &amp; Resources</a></li><li><a href="/faq.html">FAQs</a></li><li><a href="/contact.html">Contact Us</a></li></ul></div>
<div class="footer-col"><h4>Our Services</h4><ul><li><a href="/services/mutual-funds.html">Mutual Funds</a></li><li><a href="/services/sip-planning.html">SIP Planning</a></li><li><a href="/services/insurance.html">Insurance</a></li><li><a href="/services/retirement-planning.html">Retirement Planning</a></li><li><a href="/services/tax-saving.html">Tax Saving</a></li><li><a href="/services/child-education-planning.html">Child Education</a></li><li><a href="/services/wealth-management.html">Wealth Management</a></li><li><a href="/services/portfolio-review.html">Portfolio Review</a></li></ul></div>
<div class="footer-col footer-contact-col"><h4>Contact Us</h4><ul class="footer-contact"><li><i class="fa-solid fa-envelope"></i><a href="mailto:info@dhanvinassets.com">info@dhanvinassets.com</a></li><li><i class="fa-solid fa-phone"></i><a href="tel:+919920082826">9920082826</a></li><li><i class="fa-solid fa-phone"></i><a href="tel:+919823626992">9823626992</a></li><li><i class="fa-solid fa-phone"></i><a href="tel:+919320114510">9320114510</a></li></ul></div>
</div><div class="footer-bottom"><p class="footer-disclaimer"><strong>Disclaimer:</strong> Mutual Fund investments are subject to market risks. Please read all scheme-related documents carefully before investing. Past performance is not indicative of future returns.</p><div class="footer-regulatory" role="group" aria-label="Regulatory information"><div class="fr-main"><strong class="fr-name">DHANVIN ASSETS PVT LTD</strong><span class="fr-line">AMFI-registered Mutual Fund Distributor</span><span class="fr-arn"><b>ARN-307259</b><i>Validity: 29-AUG-2027</i></span></div><div class="fr-ids"><span><em>NSE Registration No.</em>AP0297597003</span><span><em>BSE Registration No.</em>AP01044601169816</span></div></div><div class="footer-legal"><span>© 2026 Dhanvin Assets. All rights reserved.</span><a href="/privacy.html">Privacy Policy</a><a href="/terms.html">Terms of Use</a></div></div></div>`;
const HOME_UPDATE_JS = `
(function(){
 const phone='919920082826';
 function updateHome(){
  const path=location.pathname.replace(/\\/+$/,'')||'/';
  if(path!=='/'&&path!=='/index.html')return;
  // Hero metrics are intentionally non-numeric until independently verified.
  const heroCta=document.querySelector('.hero-btns .btn-primary');
  if(heroCta)heroCta.innerHTML='<i class="fa-solid fa-calendar-check"></i> Start Planning Today';
  const faqCta=document.querySelector('.faqs .btn-outline');
  if(faqCta)faqCta.innerHTML='Request Your Financial Assessment <i class="fa-solid fa-arrow-right"></i>';
  document.querySelectorAll('footer .social-links a').forEach(a=>{const h=(a.getAttribute('href')||'').toLowerCase();if(h.includes('youtube')||h.includes('linkedin'))a.remove();});
  document.querySelectorAll('a[href*="wa.me"]').forEach(a=>{a.href='https://wa.me/'+phone;});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',updateHome);else updateHome();
})();`;


/* ===== Live market ticker (/api/ticker) =====
   Fetches delayed quotes server-side (no key exposed to the browser) and caches for 60s.
   Provider is isolated in fetchQuote(): to move to a licensed feed, change only that function. */
const TICKER_ITEMS=[
 {k:'nifty50',n:'NIFTY 50',s:'^NSEI'},
 {k:'sensex',n:'SENSEX',s:'^BSESN'},
 {k:'banknifty',n:'BANK NIFTY',s:'^NSEBANK'},
 {k:'niftymid',n:'NIFTY MIDCAP 100',s:'^NSMIDCP'},
 {k:'usdinr',n:'USD/INR',s:'INR=X',dec:2},
 {k:'goldusd',n:'_',s:'GC=F',hidden:true}
];
async function fetchQuote(sym){
 const url='https://query1.finance.yahoo.com/v8/finance/chart/'+encodeURIComponent(sym)+'?interval=1d&range=1d';
 const r=await fetch(url,{headers:{'User-Agent':'Mozilla/5.0 (compatible; DhanvinAssetsTicker/1.0)','Accept':'application/json'},signal:AbortSignal.timeout(7000),cf:{cacheTtl:30,cacheEverything:true}});
 if(!r.ok)throw new Error('Fallback quote HTTP '+r.status);
 const j=await r.json(),m=j&&j.chart&&j.chart.result&&j.chart.result[0]&&j.chart.result[0].meta;
 if(!m||typeof m.regularMarketPrice!=='number')throw new Error('Fallback quote unavailable');
 const prev=typeof m.chartPreviousClose==='number'?m.chartPreviousClose:m.previousClose;
 if(!(prev>0))throw new Error('Previous close unavailable');
 return {price:m.regularMarketPrice,prev,time:m.regularMarketTime||0,source:'Yahoo Finance (unofficial delayed/indicative)'};
}

// NSE holidays are maintained per published annual exchange calendar.
// Unknown years are deliberately marked unverified rather than guessed.
const NSE_HOLIDAYS_2026=new Set(['2026-01-15','2026-01-26','2026-03-03','2026-03-26','2026-03-31','2026-04-03','2026-04-14','2026-05-01','2026-05-28','2026-06-26','2026-09-14','2026-10-02','2026-10-20','2026-11-10','2026-11-24','2026-12-25']);
function nseSession(now){
 const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now),v={};
 parts.forEach(p=>v[p.type]=p.value);
 const year=Number(v.year),date=v.year+'-'+v.month+'-'+v.day,minute=Number(v.hour)*60+Number(v.minute),weekday=v.weekday;
 if(weekday==='Sat'||weekday==='Sun')return {open:false,verified:true,label:'WEEKEND'};
 if(year!==2026)return {open:false,verified:false,label:'EXCHANGE CALENDAR CHECK'};
 if(NSE_HOLIDAYS_2026.has(date))return {open:false,verified:true,label:'MARKET HOLIDAY'};
 return {open:minute>=555&&minute<930,verified:true,label:minute<555?'PRE-MARKET':minute<930?'MARKET OPEN':'MARKET CLOSED'};
}
async function handleTicker(request,env,ctx){
 const cache=caches.default,baseUrl=new URL('/api/ticker',request.url);
 const freshKey=new Request(baseUrl.toString()+'?cache=fresh'),lastGoodKey=new Request(baseUrl.toString()+'?cache=last-good');
 const freshHit=await cache.match(freshKey);
 if(freshHit)return freshHit;

 // IndianAPI Free does not include /indices. Do not call a paid-only endpoint
 // with a Free key or burn credits on a request that cannot succeed. Public
 // reference quotes are used here and are always labelled delayed/indicative.
 const quotes=await Promise.allSettled(TICKER_ITEMS.map(item=>fetchQuote(item.s)));
 const q={};
 TICKER_ITEMS.forEach((item,index)=>{if(quotes[index].status==='fulfilled')q[item.k]=quotes[index].value;});
 const items=[];
 TICKER_ITEMS.forEach(item=>{
  const value=q[item.k];
  if(!value||item.hidden||!(value.prev>0))return;
  const pct=value.pct!==undefined?value.pct:(value.price-value.prev)/value.prev*100;
  items.push({k:item.k,n:item.n,price:value.price,chg:value.chg!==undefined?value.chg:value.price-value.prev,pct,dec:item.dec||2,asOf:value.time?new Date(value.time*1000).toISOString():null,source:value.source||'Yahoo Finance (unofficial delayed/indicative)'});
 });
 if(q.goldusd&&q.usdinr&&q.goldusd.prev>0&&q.usdinr.prev>0){
  const ounce=31.1035,now=q.goldusd.price*q.usdinr.price/ounce*10,previous=q.goldusd.prev*q.usdinr.prev/ounce*10;
  items.push({k:'gold',n:'GOLD (INTL)',price:now,chg:now-previous,pct:(now-previous)/previous*100,dec:0,prefix:'\u20B9',suffix:'/10g',asOf:q.goldusd.time?new Date(q.goldusd.time*1000).toISOString():null,source:'Yahoo Finance international proxy; not Indian retail/MCX'});
 }
 const session=nseSession(new Date());
 const indexItems=items.filter(item=>['nifty50','sensex','banknifty','niftymid'].includes(item.k));
 const indexTimes=indexItems.map(item=>item.asOf?Date.parse(item.asOf):0);
 const indicesFresh=indexItems.length===4&&indexTimes.every(ts=>ts>0&&(Date.now()-ts)/60000<=20);
 const newest=indexTimes.filter(Boolean).length?Math.max(...indexTimes.filter(Boolean)):0;
 const body={
  updated:new Date().toISOString(),
  asOf:newest?new Date(newest).toISOString():null,
  marketOpen:session.open,calendarVerified:session.verified,marketLabel:session.label,
  dataFresh:indicesFresh,dataStatus:indicesFresh?'RECENT':'DELAYED',
  source:'Yahoo Finance (unofficial delayed/indicative)',
  providerStatus:'PUBLIC_REFERENCE_FEED_ONLY',
  items
 };
 if(items.length){
  const response=new Response(JSON.stringify(body),{status:200,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'public, max-age=20','X-Robots-Tag':'noindex'}});
  ctx.waitUntil(Promise.all([cache.put(freshKey,response.clone()),cache.put(lastGoodKey,new Response(JSON.stringify(body),{headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'public, max-age=86400'}}))]));
  return response;
 }
 const previous=await cache.match(lastGoodKey);
 if(previous){
  const stale=await previous.json();
  stale.dataFresh=false;stale.dataStatus='STALE';stale.providerStatus='ALL_PROVIDERS_UNAVAILABLE';stale.warning='Showing last successfully received prices; these are not live.';
  return new Response(JSON.stringify(stale),{status:200,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Robots-Tag':'noindex'}});
 }
 return new Response(JSON.stringify({error:'Market data temporarily unavailable',marketOpen:session.open,calendarVerified:session.verified,marketLabel:session.label,dataFresh:false,dataStatus:'UNAVAILABLE',items:[]}),{status:503,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Robots-Tag':'noindex'}});
}


/* ===== Market Insights data (IndianAPI) — /api/market?section=trending|active|highlow|funds =====
   The API key lives ONLY here as a Cloudflare secret (INDIANAPI_KEY); it is never sent to the browser.
   Responses are cached (short during market hours, long otherwise) to protect the plan's credits,
   and the last good copy is served if the provider is down or rate-limited. */
const MI_SECTIONS={
 trending:{path:'/trending',ttl:300},
 active:{path:'/NSE_most_active',ttl:300},
 highlow:{path:'/fetch_52_week_high_low_data',ttl:900},
 funds:{path:'/mutual_funds',ttl:3600}
};
function miJson(obj,status,cc){return new Response(JSON.stringify(obj),{status:status||200,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':cc||'no-store','X-Robots-Tag':'noindex'}});}
function miMarketHours(){const d=new Date(Date.now()+19800000),day=d.getUTCDay(),m=d.getUTCHours()*60+d.getUTCMinutes();return day>=1&&day<=5&&m>=545&&m<=960;}
function miNum(v){const n=typeof v==='number'?v:parseFloat(String(v==null?'':v).replace(/[^0-9.\-]/g,''));return isFinite(n)?n:null;}
function miSym(t){return String(t||'').replace(/\.(NS|BO|BSE|NSE)$/i,'');}
function miList(a){return Array.isArray(a)?a:[];}
const MI_NORM={
 trending(j){const t=(j&&j.trending_stocks)||{};
  const m=a=>miList(a).slice(0,5).map(x=>({symbol:miSym(x.ticker_id),name:x.company_name||'',price:miNum(x.price),pct:miNum(x.percent_change),chg:miNum(x.net_change)})).filter(x=>x.symbol&&x.price!==null);
  return {gainers:m(t.top_gainers),losers:m(t.top_losers)};},
 active(j){const a=Array.isArray(j)?j:miList(j&&(j.data||j.stocks));
  return {stocks:a.slice(0,10).map(x=>({symbol:miSym(x.ticker),name:x.company||'',price:miNum(x.price),pct:miNum(x.percent_change),chg:miNum(x.net_change),vol:miNum(x.volume)})).filter(x=>x.symbol&&x.price!==null)};},
 highlow(j){const n=(j&&j.NSE_52WeekHighLow)||{};
  const m=(a,k)=>miList(a).slice(0,8).map(x=>({symbol:miSym(x.ticker||x.tickerId||x.symbol),name:x.company||x.displayName||x.company_name||'',price:miNum(x.price),level:miNum(x[k]??(k==='52_week_high'?(x['52_week_high']??x.yearHigh):x['52_week_low']??x.yearLow))})).filter(x=>x.symbol&&x.price!==null);
  return {high:m(n.high52Week||j?.high52Week||j?.NSE_52WeekHighLow?.high52Week,'52_week_high'),low:m(n.low52Week||j?.low52Week||j?.NSE_52WeekHighLow?.low52Week,'52_week_low')};},
 funds(j){const cats=[];
  Object.keys(j||{}).forEach(g=>{const v=j[g];
   const add=(name,arr)=>{const funds=miList(arr).map(f=>({name:f.fund_name||'',nav:miNum(f.latest_nav),pct:miNum(f.percentage_change),asset:miNum(f.asset_size),r1y:miNum(f['1_year_return']),r3y:miNum(f['3_year_return']),r5y:miNum(f['5_year_return']),rating:miNum(f.star_rating)})).filter(f=>f.name&&f.nav!==null);
    // neutral ordering: largest schemes by AUM (not by past return)
    funds.sort((a,b)=>(b.asset||0)-(a.asset||0)); if(funds.length) cats.push({group:g,name:name,funds:funds.slice(0,6)});};
   if(Array.isArray(v)) add(g,v); else if(v&&typeof v==='object') Object.keys(v).forEach(c=>add(c,v[c]));});
  return {categories:cats.slice(0,10)};}
};
async function handleMarket(request,env,ctx){
 const sec=new URL(request.url).searchParams.get('section'), def=MI_SECTIONS[sec];
 if(!def) return miJson({error:'bad_section'},400);
 if(!env.INDIANAPI_KEY) return miJson({error:'not_configured'},503);
 const ttl=43200; // Free plan: at most 2 refreshes/day/section per edge cache; reduces monthly credit use.
 const ck=new Request('https://cache.local/market/'+sec), sk=new Request('https://cache.local/market-stale/'+sec);
 const hit=await caches.default.match(ck); if(hit) return hit;
 try{
  const base=String(env.INDIANAPI_BASE||'https://stock.indianapi.in').replace(/\/+$/,'');
  const hdr=env.INDIANAPI_HEADER||'X-Api-Key';
  const r=await fetch(base+def.path,{headers:{[hdr]:env.INDIANAPI_KEY,'Accept':'application/json'}});
  if(r.status===401||r.status===403){const e=new Error('auth');e.code='upstream_auth';throw e;}
  if(r.status===429){const e=new Error('rate');e.code='rate_limited';throw e;}
  if(!r.ok) throw new Error('HTTP '+r.status);
  const body={section:sec,updated:new Date().toISOString(),source:'IndianAPI',data:MI_NORM[sec](await r.json())};
  const fresh=miJson(body,200,'public, max-age='+ttl), stale=miJson(body,200,'public, max-age=86400');
  ctx.waitUntil(Promise.all([caches.default.put(ck,fresh.clone()),caches.default.put(sk,stale)]));
  return fresh;
 }catch(e){
  const st=await caches.default.match(sk);
  if(st){const b=await st.json();b.stale=true;return miJson(b,200,'public, max-age=60');}
  return miJson({error:e.code||'unavailable'},502);
 }
}


/* ===== Careers application intake =====
   Resume files are processed in memory and emailed to the recruitment inbox.
   Configure RESEND_API_KEY and RESEND_FROM as Cloudflare Worker secrets/vars.
   RESEND_FROM must be a sender/domain verified by Resend. */
function careersJson(body,status=200){return new Response(JSON.stringify(body),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Robots-Tag':'noindex'}});}
function safeText(value,max=500){return String(value||'').trim().replace(/[\u0000-\u001f\u007f]/g,' ').slice(0,max);}
function escapeMail(value){return safeText(value,2000).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function bytesToBase64(buffer){const bytes=new Uint8Array(buffer);let binary='';for(let i=0;i<bytes.length;i+=0x8000)binary+=String.fromCharCode(...bytes.subarray(i,Math.min(i+0x8000,bytes.length)));return btoa(binary);}
async function handleCareerApplication(request,env){
 if(request.method==='OPTIONS')return new Response(null,{status:204,headers:{'Allow':'POST, OPTIONS','Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type'}});
 if(request.method==='GET')return careersJson({ok:true,configured:Boolean(env.RESEND_API_KEY&&env.RESEND_FROM),maxFileSizeMB:5,acceptedFiles:['PDF','DOC','DOCX']});
 if(request.method!=='POST')return careersJson({ok:false,error:'method_not_allowed'},405);
 if(!env.RESEND_API_KEY||!env.RESEND_FROM)return careersJson({ok:false,error:'email_not_configured',message:'The application service is not configured yet. Please email your resume to info@dhanvinassets.com.'},503);
 let form;
 try{form=await request.formData()}catch(e){return careersJson({ok:false,error:'invalid_form'},400);}
 // Quiet honeypot for basic bot filtering.
 if(safeText(form.get('website'),200))return careersJson({ok:true,message:'Application received.'});
 const role=safeText(form.get('role'),40);
 const name=safeText(form.get('name'),120),email=safeText(form.get('email'),180),phone=safeText(form.get('phone'),30);
 const city=safeText(form.get('city'),100),education=safeText(form.get('education'),160),experience=safeText(form.get('experience'),80);
 const notice=safeText(form.get('noticePeriod'),100),linkedin=safeText(form.get('linkedin'),300),message=safeText(form.get('message'),2500);
 if(!['Marketing','Sales'].includes(role)||!name||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!/^[+0-9() .-]{7,25}$/.test(phone)||!city||!education||!experience)return careersJson({ok:false,error:'validation_failed',message:'Please complete all required fields with valid details.'},400);
 const file=form.get('resume');
 if(!file||typeof file.arrayBuffer!=='function'||!file.size)return careersJson({ok:false,error:'resume_required',message:'Please attach your resume or CV.'},400);
 if(file.size>5*1024*1024)return careersJson({ok:false,error:'file_too_large',message:'Resume must be 5 MB or smaller.'},413);
 const fileName=safeText(file.name,140),ext=(fileName.split('.').pop()||'').toLowerCase();
 const mimeByExt={pdf:['application/pdf'],doc:['application/msword','application/octet-stream'],docx:['application/vnd.openxmlformats-officedocument.wordprocessingml.document','application/octet-stream']};
 if(!mimeByExt[ext]||!mimeByExt[ext].includes(file.type||'application/octet-stream'))return careersJson({ok:false,error:'file_type_not_allowed',message:'Please upload a PDF, DOC or DOCX file.'},415);
 const content=bytesToBase64(await file.arrayBuffer());
 const rows=[['Role',role],['Applicant',name],['Email',email],['Phone',phone],['City',city],['Education',education],['Experience',experience],['Notice period',notice||'Not provided'],['LinkedIn / Portfolio',linkedin||'Not provided'],['Additional details',message||'Not provided']];
 const html='<h2>New Careers Application — Dhanvin Assets</h2><table cellpadding="8" cellspacing="0" style="border-collapse:collapse;font-family:Arial,sans-serif">'+rows.map(([k,v])=>'<tr><th align="left" style="border:1px solid #ddd;background:#f5f3fa">'+escapeMail(k)+'</th><td style="border:1px solid #ddd">'+escapeMail(v)+'</td></tr>').join('')+'</table><p>Resume attached: '+escapeMail(fileName)+'</p>';
 const payload={from:env.RESEND_FROM,to:['info@dhanvinassets.com'],reply_to:email,subject:'Careers Application — '+role+' — '+name,html,attachments:[{filename:fileName,content}]};
 // Cloudflare dashboard secrets can accidentally contain pasted whitespace/newlines.
 // Normalize the token before constructing the Authorization header; never log it.
 const resendApiKey=String(env.RESEND_API_KEY||'').replace(/\s+/g,'');
 let sent;
 if(!resendApiKey)return careersJson({ok:false,error:'email_configuration_invalid',diagnostic:{stage:'resend_configuration',message:'RESEND_API_KEY is empty after whitespace normalization.'},message:'We could not send your application right now. Please contact info@dhanvinassets.com.'},503);
 try{sent=await fetch('https://api.resend.com/emails',{method:'POST',headers:{'Authorization':'Bearer '+resendApiKey,'Content-Type':'application/json'},body:JSON.stringify(payload)});}
 catch(e){console.error('Careers Resend connection error',String(e).slice(0,300));return careersJson({ok:false,error:'email_provider_unavailable',diagnostic:{stage:'resend_connection',message:String(e).slice(0,240)},message:'We could not send your application right now. Please try again later or email info@dhanvinassets.com.'},502);}
 if(!sent.ok){
  const detail=await sent.text().catch(()=> '');
  let provider={};try{provider=JSON.parse(detail)}catch(e){}
  const providerMessage=safeText(provider.message||provider.error||detail,300);
  console.error('Careers email provider error',JSON.stringify({status:sent.status,code:provider.name||provider.code||null,message:providerMessage}));
  return careersJson({ok:false,error:'email_delivery_failed',diagnostic:{stage:'resend_rejected',providerStatus:sent.status,providerCode:safeText(provider.name||provider.code||'',100),providerMessage},message:'We could not send your application right now. Please try again later or email info@dhanvinassets.com.'},502);
 }
 const result=await sent.json().catch(()=>({}));

 // Send a separate acknowledgement to the applicant. A failure here must not
 // undo a successfully accepted application notification to the recruitment inbox.
 const acknowledgementHtml='<p>Dear '+escapeMail(name)+',</p>'+
  '<p>Thank you for your interest in joining Dhanvin Assets Pvt. Ltd.</p>'+
  '<p>We have successfully received your application and resume. Our recruitment team will review your profile. If your qualifications match our current requirements, we will contact you regarding the next steps.</p>'+
  '<p>We appreciate your time and interest in being a part of our team.</p>'+
  '<p>Warm regards,<br><strong>Recruitment Team</strong><br>Dhanvin Assets Pvt. Ltd.<br>info@dhanvinassets.com<br>www.dhanvinassets.com</p>';
 let acknowledgementSent=false;
 try{
  const acknowledgement=await fetch('https://api.resend.com/emails',{method:'POST',headers:{'Authorization':'Bearer '+resendApiKey,'Content-Type':'application/json'},body:JSON.stringify({
   from:env.RESEND_FROM,
   to:[email],
   reply_to:'info@dhanvinassets.com',
   subject:'Thank You for Applying to Dhanvin Assets',
   html:acknowledgementHtml
  })});
  acknowledgementSent=acknowledgement.ok;
  if(!acknowledgement.ok){const detail=await acknowledgement.text().catch(()=> '');console.error('Careers applicant acknowledgement error',acknowledgement.status,detail.slice(0,500));}
 }catch(e){console.error('Careers applicant acknowledgement unavailable',String(e).slice(0,300));}
 return careersJson({ok:true,message:'Your application has been received successfully.',id:result.id||null,acknowledgementSent,acknowledgementMessage:acknowledgementSent?'A confirmation email has also been sent to your email address.':'Your application reached our recruitment inbox, but the confirmation email could not be sent. Please check your email address or contact info@dhanvinassets.com.'});
}

export default {async fetch(request,env,ctx){
 const url=new URL(request.url);
 if(url.pathname==='/api/careers/apply') return handleCareerApplication(request,env);
 if(url.pathname==='/api/ticker') return handleTicker(request,env,ctx);
 if(url.pathname==='/api/market') return handleMarket(request,env,ctx);
 const response=await env.ASSETS.fetch(request);
 const contentType=response.headers.get('content-type')||'';
 const isHomepage=url.pathname==='/'||url.pathname==='/index.html';
 const isContact=/^\/contact(?:\.html)?\/?$/i.test(url.pathname);
 const isContactStylesheet=url.pathname==='/css/site-pages.css'||url.pathname==='/css/contact-reference.css';
 // Static CSS bypasses HTMLRewriter, so set cache headers before returning it.
 if(!contentType.includes('text/html')){
  // Keep frequently updated site code fresh in browsers and intermediary caches.
  // Images, fonts and other static media retain their normal asset caching.
  if(isContactStylesheet || /\.(?:css|js)$/i.test(url.pathname)){
   const headers=new Headers(response.headers);
   headers.set('Cache-Control','no-store, no-cache, must-revalidate, max-age=0');
   headers.set('Pragma','no-cache');
   headers.set('X-Dhanvin-Build','2026-12-20-site-refresh');
   return new Response(response.body,{status:response.status,statusText:response.statusText,headers});
  }
  return response;
 }
 const transformed=new HTMLRewriter()
  .on('head',{element(element){element.append(`<script id="da-theme-early">(function(){try{if(localStorage.getItem('da-theme')==='dark')document.documentElement.setAttribute('data-theme','dark')}catch(e){}})()</script><style id="dhanvin-reference-video">${BRAND_CSS}</style>`,{html:true});if(url.pathname.startsWith("/services/")&&!url.pathname.endsWith("/mutual-funds.html"))element.append(`<link rel="stylesheet" href="/css/service-theme.css">`,{html:true});element.append(`<link rel="stylesheet" href="/css/video-reference.css">`,{html:true});element.append(`<link rel="stylesheet" href="/css/premium.css?v=${PREMIUM_V}"><link rel="stylesheet" href="/css/dark-mode.css?v=${PREMIUM_V}"><link rel="stylesheet" href="/css/mobile-nav.css?v=${PREMIUM_V}"><link rel="stylesheet" href="/css/mobile-polish.css?v=${PREMIUM_V}">${isContact?'<link rel="stylesheet" href="/css/contact-reference.css?v=20261221-03">':''}<link rel="stylesheet" href="/css/dark-mode-audit.css?v=20261221-02">`,{html:true})}})
  .on('footer.footer',{element(element){element.setInnerContent(FOOTER_HTML,{html:true})}})
  .on('body',{element(element){
   if(url.pathname.startsWith("/services/")&&!url.pathname.endsWith("/mutual-funds.html"))element.setAttribute("class",(element.getAttribute("class")||"")+" service-page-theme");
   const homepageScript=isHomepage?`<script id="dhanvin-home-update-js">${HOME_UPDATE_JS}</script>`:"";
   element.append(homepageScript+`<script id="dhanvin-reference-video-js">${BRAND_JS}</script><script id="dhanvin-global-contact-fix">${GLOBAL_CONTACT_FIX_JS}</script><script src="/js/theme.js?v=${PREMIUM_V}" defer></script><script src="/js/mobile-nav.js?v=${PREMIUM_V}" defer></script><script src="/js/premium.js?v=${PREMIUM_V}" defer></script>`,{html:true});
  }})
  .transform(response);
 const headers=new Headers(transformed.headers);
 // All HTML pages must revalidate: inner pages were otherwise able to keep old
 // calculator counts, navigation links and form copy after a successful deploy.
 headers.set('Cache-Control','no-store, no-cache, must-revalidate, max-age=0');
 headers.set('Pragma','no-cache');
 headers.set('X-Dhanvin-Build','2026-12-20-site-refresh');
 return new Response(transformed.body,{status:transformed.status,statusText:transformed.statusText,headers});
}};