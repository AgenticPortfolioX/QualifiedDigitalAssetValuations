/*
 * QDAV chat assistant — vanilla JS widget for the static pages (homepage,
 * service pages, guides, blog, privacy, terms). Loaded with `defer`; it builds
 * its DOM after the page has rendered, so it never blocks the page.
 * The React app pages (/quote/, /services/, /compliance-hub/, /confirmation/)
 * render the equivalent React component instead.
 */
(function () {
  if (window.__qdavChatLoaded) return;
  window.__qdavChatLoaded = true;
  if (document.getElementById('qdav-chat-root')) return;

  var KB = [
    {
      triggers: ['donate', 'donation', '8283', 'charity', '5000', '5,000', 'nonprofit', 'gifting'],
      answer: 'Under Internal Revenue Code Section 170(f)(11) and Treas. Reg. § 1.170A-17, any noncash digital asset contribution exceeding $5,000 strictly requires a formal Qualified Appraisal prepared and signed by an independent Qualified Appraiser, alongside completed IRS Form 8283 Section B.',
      actionText: 'Start Form 8283 Appraisal Quote',
      actionUrl: '/quote/'
    },
    {
      triggers: ['exchange', 'coinbase', 'koinly', 'cointracker', 'spot price', 'coinmarketcap', 'ticker'],
      answer: 'IRS Chief Counsel Advice (CCA 202302012) specifically established that exchange spot tickers or automated portfolio/tax software reports do NOT satisfy the statutory qualified appraisal requirement for deductions over $5,000. Cryptocurrency is treated as property, not publicly traded securities.',
      actionText: 'Review Compliance Precedents',
      actionUrl: '/compliance-hub/'
    },
    {
      triggers: ['sdira', 'ira', 'retirement', '5498', 'custodian', 'alto', 'choice', 'itrust', 'kingdom'],
      answer: 'SDIRA custodians require an annual independent Fair Market Value (FMV) appraisal to complete IRS Form 5498 reporting and substantiate account valuation without risking IRA disqualification or prohibited transaction scrutiny.',
      actionText: 'Explore SDIRA Services',
      actionUrl: '/services/'
    },
    {
      triggers: ['estate', 'death', 'inheritance', 'inherit', '706', 'step up', 'step-up', 'basis', 'executor'],
      answer: "Under IRC § 1014, inherited digital assets receive a step-up in basis to fair market value on the decedent's date of death. Our appraisals provide forensic blockchain pricing defensible on IRS Form 706 estate tax returns.",
      actionText: 'Start Estate Valuation',
      actionUrl: '/quote/'
    },
    {
      triggers: ['turnaround', 'time', 'speed', 'fast', 'timeline', 'how long', 'deadline'],
      answer: 'Qualified digital asset appraisal reports are typically delivered in 48 to 72 hours after the signed engagement letter and documents are received. Rush turnaround is also available for urgent tax filing deadlines.',
      actionText: 'Request Expedited Quote',
      actionUrl: '/quote/'
    },
    {
      triggers: ['fee', 'cost', 'price', 'pricing', 'rate', 'quote', 'how much'],
      answer: 'Appraisal fees vary based on portfolio complexity (e.g., standard Layer-1 assets like Bitcoin vs. illiquid tokens, DeFi LP positions, or multi-wallet holdings). Contact us directly or submit your scope for a transparent, fixed-fee quote.',
      actionText: 'Get an Instant Quote',
      actionUrl: '/quote/'
    },
    {
      triggers: ['key', 'private key', 'security', 'seed phrase', 'safe'],
      answer: 'QDAV NEVER requests or accepts private keys or seed phrases. Our appraisal analysis is conducted entirely using read-only public blockchain addresses, transaction hashes, and custodian statements.',
      actionText: 'Read Security & Privacy Policy',
      actionUrl: '/privacy/'
    },
    {
      triggers: ['contact', 'phone', 'email', 'call', 'human', 'speak'],
      answer: "You can reach our appraisal team directly by phone at (248) 313-8955 or via email at appraisals@qdav.mba. We're based in the US and respond promptly.",
      actionText: 'Submit Appraisal Scope',
      actionUrl: '/quote/'
    }
  ];

  var QUICK_PROMPTS = [
    'Do I need an appraisal for donating >$5,000 in crypto?',
    'Can I use exchange prices instead of an appraisal?',
    'What is required for SDIRA crypto valuation?',
    'How are estate date-of-death assets valued?'
  ];

  var CSS = ''
    + '#qdav-chat-root{position:fixed;right:20px;bottom:20px;z-index:60;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}'
    + '#qdav-chat-root *{box-sizing:border-box}'
    + '#qdav-chat-launch{display:flex;align-items:center;gap:12px;background:#111827;color:#fff;border:1px solid rgba(255,255,255,.2);border-radius:999px;padding:12px 18px;box-shadow:0 20px 40px rgba(0,0,0,.28);cursor:pointer;font:inherit}'
    + '#qdav-chat-launch:hover{background:#1f2937}'
    + '#qdav-chat-launch .dot{position:relative;display:flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:999px;background:#1a73e8;color:#fff;font-size:15px}'
    + '#qdav-chat-launch .txt{text-align:left;display:none}'
    + '@media(min-width:640px){#qdav-chat-launch .txt{display:block}}'
    + '#qdav-chat-launch .t1{font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#fbbc04}'
    + '#qdav-chat-launch .t2{font-size:11px;color:#d1d5db}'
    + '#qdav-chat-panel{display:none;width:min(92vw,400px);height:min(580px,85vh);background:#fff;border:1px solid #e5e7eb;border-radius:24px;box-shadow:0 25px 60px rgba(0,0,0,.3);overflow:hidden;flex-direction:column}'
    + '#qdav-chat-root.open #qdav-chat-panel{display:flex}'
    + '#qdav-chat-root.open #qdav-chat-launch{display:none}'
    + '#qdav-chat-head{background:#111827;color:#fff;padding:14px 16px;display:flex;align-items:center;justify-content:space-between}'
    + '#qdav-chat-head .h{display:flex;align-items:center;gap:10px}'
    + '#qdav-chat-head .ic{width:36px;height:36px;border-radius:14px;background:#1a73e8;display:flex;align-items:center;justify-content:center;font-size:18px}'
    + '#qdav-chat-head .n{font-weight:700;font-size:14px}'
    + '#qdav-chat-head .s{font-size:10px;color:#9ca3af}'
    + '#qdav-chat-close{background:none;border:0;color:#9ca3af;font-size:22px;line-height:1;cursor:pointer;padding:4px 8px}'
    + '#qdav-chat-close:hover{color:#fff}'
    + '#qdav-chat-bar{background:#f9fafb;border-bottom:1px solid #f3f4f6;padding:7px 14px;display:flex;justify-content:space-between;font-size:11px}'
    + '#qdav-chat-bar a{color:#374151;text-decoration:none;font-weight:600}'
    + '#qdav-chat-bar a:hover{color:#1a73e8}'
    + '#qdav-chat-msgs{flex:1;overflow-y:auto;padding:14px;background:#f9fafb;display:flex;flex-direction:column;gap:12px}'
    + '#qdav-chat-msgs .m{max-width:86%;padding:11px 13px;border-radius:16px;font-size:13px;line-height:1.5;box-shadow:0 1px 2px rgba(0,0,0,.05)}'
    + '#qdav-chat-msgs .bot{background:#fff;color:#1f2937;border:1px solid #f3f4f6;align-self:flex-start}'
    + '#qdav-chat-msgs .user{background:#1a73e8;color:#fff;align-self:flex-end}'
    + '#qdav-chat-msgs .act{display:inline-block;margin-top:8px;font-size:12px;font-weight:700;background:rgba(251,188,4,.2);color:#111827;border:1px solid #fbbc04;border-radius:10px;padding:5px 10px;text-decoration:none}'
    + '#qdav-chat-msgs .act:hover{background:#fbbc04}'
    + '#qdav-chat-quick{display:flex;gap:6px;overflow-x:auto;padding:8px 10px;background:#fff;border-top:1px solid #f3f4f6}'
    + '#qdav-chat-quick button{white-space:nowrap;font-size:11px;background:#f3f4f6;color:#374151;border:0;border-radius:999px;padding:5px 10px;cursor:pointer;font-family:inherit}'
    + '#qdav-chat-quick button:hover{background:#e5e7eb}'
    + '#qdav-chat-form{display:flex;gap:8px;padding:10px;background:#fff;border-top:1px solid #e5e7eb}'
    + '#qdav-chat-form input{flex:1;font-size:13px;background:#f9fafb;border:1px solid #e5e7eb;border-radius:12px;padding:9px 12px;font-family:inherit;outline:none}'
    + '#qdav-chat-form input:focus{border-color:#1a73e8;background:#fff}'
    + '#qdav-chat-form button{background:#1a73e8;color:#fff;border:0;border-radius:12px;padding:0 14px;font-size:14px;cursor:pointer}'
    + '#qdav-chat-form button:disabled{opacity:.4;cursor:default}';

  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (text) n.textContent = text;
    return n;
  }

  var WELCOME = "Welcome to QDAV. I'm your AI Appraisal & Compliance Assistant. Ask me anything about IRS rules (Form 8283, SDIRAs, Estate Valuations, USPAP), or let me guide you to the right appraisal quote.";
  var FALLBACK = 'QDAV delivers USPAP-compliant, IRS-defensible valuations for Bitcoin, digital tokens, DeFi, and NFTs. To get specific guidance for your exact situation, initiate an appraisal scope or speak directly with an appraiser.';

  function init() {
    if (document.getElementById('qdav-chat-root')) return;
    var style = el('style', { id: 'qdav-chat-style' });
    style.textContent = CSS;
    document.head.appendChild(style);

    var root = el('div', { id: 'qdav-chat-root' });
    var panel = el('div', { id: 'qdav-chat-panel', role: 'dialog', 'aria-label': 'QDAV AI Assistant' });
    panel.style.display = 'none';

    var head = el('div', { id: 'qdav-chat-head' });
    var hleft = el('div', { class: 'h' });
    hleft.appendChild(el('div', { class: 'ic' }, '\u2726'));
    var ht = el('div');
    ht.appendChild(el('div', { class: 'n' }, 'QDAV AI Advisor'));
    ht.appendChild(el('div', { class: 's' }, 'USPAP / IRS'));
    hleft.appendChild(ht);
    head.appendChild(hleft);
    var close = el('button', { id: 'qdav-chat-close', type: 'button', 'aria-label': 'Close assistant' }, '\u00d7');
    head.appendChild(close);
    panel.appendChild(head);

    var bar = el('div', { id: 'qdav-chat-bar' });
    bar.appendChild(el('a', { href: 'tel:+12483138955' }, '\u260e (248) 313-8955'));
    bar.appendChild(el('a', { href: 'mailto:appraisals@qdav.mba' }, 'appraisals@qdav.mba'));
    panel.appendChild(bar);

    var msgs = el('div', { id: 'qdav-chat-msgs' });
    panel.appendChild(msgs);

    var quick = el('div', { id: 'qdav-chat-quick' });
    QUICK_PROMPTS.forEach(function (p) {
      var b = el('button', { type: 'button' }, p);
      b.addEventListener('click', function () { send(p); });
      quick.appendChild(b);
    });
    panel.appendChild(quick);

    var form = el('form', { id: 'qdav-chat-form' });
    var input = el('input', { type: 'text', placeholder: 'Ask about IRS Form 8283, SDIRA, fees...', 'aria-label': 'Message' });
    var submit = el('button', { type: 'submit', 'aria-label': 'Send message' }, '\u27a4');
    form.appendChild(input);
    form.appendChild(submit);
    panel.appendChild(form);

    root.appendChild(panel);

    var launch = el('button', { id: 'qdav-chat-launch', type: 'button', 'aria-label': 'Open QDAV AI Assistant' });
    launch.appendChild(el('span', { class: 'dot' }, '\u2726'));
    var txt = el('span', { class: 'txt' });
    txt.appendChild(el('div', { class: 't1' }, 'QDAV AI Assistant'));
    txt.appendChild(el('div', { class: 't2' }, 'IRS Compliance & Valuation'));
    launch.appendChild(txt);
    root.appendChild(launch);
    document.body.appendChild(root);

    function addMsg(sender, text, actionText, actionUrl) {
      var m = el('div', { class: 'm ' + sender });
      m.appendChild(document.createTextNode(text));
      if (actionText && actionUrl) {
        var a = el('a', { class: 'act', href: actionUrl }, actionText + ' \u2192');
        m.appendChild(document.createElement('br'));
        m.appendChild(a);
      }
      msgs.appendChild(m);
      msgs.scrollTop = msgs.scrollHeight;
    }

    function send(text) {
      var q = (text || input.value || '').trim();
      if (!q) return;
      addMsg('user', q);
      if (!text) input.value = '';
      setTimeout(function () {
        var lower = q.toLowerCase();
        var match = null;
        for (var i = 0; i < KB.length; i++) {
          for (var j = 0; j < KB[i].triggers.length; j++) {
            if (lower.indexOf(KB[i].triggers[j]) !== -1) { match = KB[i]; break; }
          }
          if (match) break;
        }
        if (match) addMsg('bot', match.answer, match.actionText, match.actionUrl);
        else addMsg('bot', FALLBACK, 'Start Appraisal Quote', '/quote/');
        submit.disabled = !input.value.trim();
      }, 300);
    }

    function open() {
      root.classList.add('open');
      panel.style.display = 'flex';
      if (!msgs.childNodes.length) addMsg('bot', WELCOME);
      input.focus();
    }
    function closePanel() {
      root.classList.remove('open');
      panel.style.display = 'none';
      launch.focus();
    }

    launch.addEventListener('click', open);
    close.addEventListener('click', closePanel);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('open')) closePanel(); });
    form.addEventListener('submit', function (e) { e.preventDefault(); send(); });
    input.addEventListener('input', function () { submit.disabled = !input.value.trim(); });
    submit.disabled = true;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
