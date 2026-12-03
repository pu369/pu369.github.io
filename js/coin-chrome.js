(function coinChrome() {
	'use strict';

	// Pages that already render their own bar via nav.js opt out with data-header="off".
	var headerOff = document.currentScript && document.currentScript.dataset.header === 'off';

	var style = document.createElement('style');
	style.textContent = [
		'.coin-header{',
		'  position:sticky;',
		'  top:0.5rem;',
		'  z-index:999;',
		'  width:100%;',
		'  display:flex;',
		'  align-items:center;',
		'  justify-content:space-between;',
		'  gap:1rem;',
		'  padding:0.5rem 1.25rem;',
		'  background:rgba(255,255,255,0.82);',
		'  backdrop-filter:blur(12px) saturate(140%);',
		'  -webkit-backdrop-filter:blur(12px) saturate(140%);',
		'  border:1px solid rgba(226,232,240,0.9);',
		'  border-radius:999px;',
		'  box-shadow:0 2px 8px rgba(0,0,0,0.06),0 8px 24px rgba(15,23,42,0.06);',
		'}',
		'.coin-header a.coin-home{',
		'  display:inline-flex;',
		'  align-items:center;',
		'  gap:0.45rem;',
		'  padding:0.5rem 0;',
		'  background:none;',
		'  color:#000;',
		'  font-size:0.9rem;',
		'  font-weight:600;',
		'  text-decoration:none;',
		'  box-shadow:none;',
		'  transition:opacity 0.15s ease;',
		'}',
		'.coin-header a.coin-home:hover{',
		'  background:none;',
		'  box-shadow:none;',
		'  text-decoration:underline;',
		'}',
		'.coin-header a.coin-home .coin-arrow{',
		'  transition:transform 0.15s ease;',
		'}',
		'.coin-header a.coin-home:hover .coin-arrow{',
		'  transform:translateX(-3px);',
		'}',
		'.coin-head-left{',
		'  display:flex;',
		'  align-items:center;',
		'  gap:1.1rem;',
		'}',
		'.coin-brand{',
		'  display:inline-flex;',
		'  align-items:center;',
		'  gap:0.5rem;',
		'  color:#64748b;',
		'  font-size:0.85rem;',
		'  font-weight:600;',
		'  letter-spacing:0.02em;',
		'  white-space:nowrap;',
		'}',
		'.coin-brand::before{',
		'  content:"";',
		'  width:0.5rem;',
		'  height:0.5rem;',
		'  border-radius:50%;',
		'  background:linear-gradient(135deg,#3b82f6 0%,#8b5cf6 100%);',
		'}',
		'.sponsor-panel{',
		'  width:min(48rem,100%);',
		'  margin:0.25rem auto 1rem;',
		'  padding:0.8rem 1rem;',
		'  border:1px solid #ccc;',
		'  border-radius:6px;',
		'  background:#f8fafc;',
		'  color:#334155;',
		'  font-size:0.9rem;',
		'  line-height:1.5;',
		'  text-align:center;',
		'}',
		'.sponsor-panel[hidden]{',
		'  display:none;',
		'}',
		'.sponsor-panel p{',
		'  margin:0.2rem 0;',
		'}',
		'.sponsor-panel .sponsor-addr{',
		'  display:inline-block;',
		'  margin:0.4rem 0;',
		'  padding:0.45rem 0.6rem;',
		'  border:1px solid #ccc;',
		'  border-radius:4px;',
		'  background:#fff;',
		'  font-family:Consolas,Menlo,monospace;',
		'  font-size:0.85rem;',
		'  word-break:break-all;',
		'  cursor:pointer;',
		'  user-select:all;',
		'}',
		'.sponsor-panel .sponsor-state{',
		'  color:#475569;',
		'  min-height:1.2em;',
		'}',
		'.coin-footer{',
		'  width:100%;',
		'  margin-top:2rem;',
		'  padding:1.25rem 1rem;',
		'  text-align:center;',
		'  font-size:0.875rem;',
		'  color:#666;',
		'  border-top:1px solid #e5e5e5;',
		'}',
		'.coin-footer a{',
		'  color:#333;',
		'  text-decoration:none;',
		'}',
		'.coin-footer a:hover{',
		'  text-decoration:underline;',
		'}',
		'.coin-footer .coin-foot-sep{',
		'  color:#bbb;',
		'}',
		// .cell centres everything on the page, so the prose blocks have to opt back in to
		// a readable left-aligned measure of their own.
		'.coin-info{',
		'  max-width:70ch;',
		'  margin:1.75rem auto 0;',
		'  text-align:left;',
		'  color:#334155;',
		'  font-size:1rem;',
		'  line-height:1.75;',
		'}',
		'.coin-info h3{',
		'  margin:1.75rem 0 0.6rem;',
		'  font-size:1.15rem;',
		'  font-weight:600;',
		'  color:#0f172a;',
		'  text-align:left;',
		'}',
		'.coin-info h3:first-of-type{',
		'  margin-top:0;',
		'}',
		'.coin-info p{',
		'  margin:0 0 0.9rem;',
		'  text-align:left;',
		'}',
		'.coin-info ul.coin-sites{',
		'  margin:0;',
		'  padding-left:1.2rem;',
		'  list-style:disc;',
		'}',
		'.coin-info ul.coin-sites li{',
		'  margin:0.3rem 0;',
		'  overflow-wrap:break-word;',
		'}',
		'.coin-info a{',
		'  color:#2563eb;',
		'  text-decoration:none;',
		'}',
		'.coin-info a:hover{',
		'  text-decoration:underline;',
		'}',
		'.coin-code{',
		'  margin-top:1.5rem;',
		'  padding:1rem;',
		'  background:#0f172a;',
		'  color:#e2e8f0;',
		'  border-radius:0.75rem;',
		'  text-align:left;',
		'  overflow-x:auto;',
		'  white-space:pre;',
		'  font-family:ui-monospace,Consolas,Menlo,monospace;',
		'  font-size:0.85rem;',
		'  line-height:1.5;',
		'}',
		'.coin-code code{',
		'  background:none;',
		'  color:inherit;',
		'  white-space:inherit;',
		'}',
		'.coin-code-wrap{',
		'  position:relative;',
		'}',
		'.coin-copy{',
		'  position:absolute;',
		'  top:0.45rem;',
		'  right:0.45rem;',
		'  padding:0.2rem 0.55rem;',
		'  background:rgba(15,23,42,0.85);',
		'  color:#cbd5e1;',
		'  border:1px solid #334155;',
		'  border-radius:4px;',
		'  font-family:ui-monospace,Consolas,Menlo,monospace;',
		'  font-size:0.72rem;',
		'  font-weight:600;',
		'  line-height:1.4;',
		'  cursor:pointer;',
		'  opacity:0.8;',
		'}',
		'.coin-copy:hover,',
		'.coin-copy:focus-visible{',
		'  opacity:1;',
		'  background:#1e293b;',
		'}',
		'.coin-copy.done{',
		'  color:#86efac;',
		'  border-color:#166534;',
		'  opacity:1;',
		'}',
		'@media (max-width:480px){',
		'  .coin-brand{display:none;}',
		'}'
	].join('\n');
	document.head.appendChild(style);

	function buildSponsor() {
		var panel = document.createElement('div');
		panel.id = 'sponsor-panel';
		panel.className = 'sponsor-panel';
		panel.hidden = true;
		panel.innerHTML = '<p>Sponsorship welcome. This site accepts Bitcoin (BTC).</p>' +
			'<code id="sponsor-addr" class="sponsor-addr" title="Click to select and copy">bc1qlm5e3a0gm9hpul0z38ve07q9f3z477ranvz9vm</code>' +
			'<p id="sponsor-state" class="sponsor-state">Click the address to copy it.</p>';

		var link = document.getElementById('sponsor-link');
		var addr = panel.querySelector('#sponsor-addr');
		var state = panel.querySelector('#sponsor-state');

		link.addEventListener('click', function (e) {
			e.preventDefault();
			panel.hidden = !panel.hidden;
			link.setAttribute('aria-expanded', String(!panel.hidden));
		});

		addr.addEventListener('click', function () {
			var range = document.createRange();
			range.selectNodeContents(addr);
			var sel = window.getSelection();
			sel.removeAllRanges();
			sel.addRange(range);
			function copied() {
				state.textContent = 'Address copied. Thank you.';
			}
			function manual() {
				state.textContent = 'Address selected. Press Ctrl+C to copy.';
			}
			function copyFallback() {
				try {
					document.execCommand('copy') ? copied() : manual();
				} catch (err) {
					manual();
				}
			}
			if (navigator.clipboard && navigator.clipboard.writeText) {
				navigator.clipboard.writeText(addr.textContent).then(copied, copyFallback);
			} else {
				copyFallback();
			}
		});

		return panel;
	}

	function buildHeader() {
		var header = document.createElement('div');
		header.className = 'coin-header';

		var left = document.createElement('div');
		left.className = 'coin-head-left';

		var home = document.createElement('a');
		home.className = 'coin-home';
		home.href = '/';
		var arrow = document.createElement('span');
		arrow.className = 'coin-arrow';
		arrow.textContent = '←';
		home.appendChild(arrow);
		home.appendChild(document.createTextNode('Home'));
		left.appendChild(home);

		var sponsor = document.createElement('a');
		sponsor.className = 'coin-home';
		sponsor.href = '#';
		sponsor.id = 'sponsor-link';
		sponsor.setAttribute('aria-controls', 'sponsor-panel');
		sponsor.setAttribute('aria-expanded', 'false');
		sponsor.textContent = 'Sponsor';
		left.appendChild(sponsor);

		header.appendChild(left);

		var brand = document.createElement('span');
		brand.className = 'coin-brand';
		brand.textContent = 'pu369.com';
		header.appendChild(brand);

		document.body.insertBefore(header, document.body.firstChild);
		document.body.insertBefore(buildSponsor(), header.nextSibling);
	}

	function setupCopyButtons() {
		var blocks = document.querySelectorAll('pre.coin-code');
		Array.prototype.forEach.call(blocks, function (pre) {
			if (pre.parentNode && pre.parentNode.className === 'coin-code-wrap') {
				return;
			}

			var wrap = document.createElement('div');
			wrap.className = 'coin-code-wrap';
			pre.parentNode.insertBefore(wrap, pre);
			wrap.appendChild(pre);

			var btn = document.createElement('button');
			btn.type = 'button';
			btn.className = 'coin-copy';
			btn.textContent = 'Copy';
			btn.title = 'Copy this code block';
			btn.setAttribute('aria-label', 'Copy this code block');

			function reset() {
				setTimeout(function () {
					btn.textContent = 'Copy';
					btn.classList.remove('done');
				}, 1500);
			}
			function done() {
				btn.textContent = 'Copied';
				btn.classList.add('done');
				reset();
			}
			function fallback() {
				var range = document.createRange();
				range.selectNodeContents(pre);
				var sel = window.getSelection();
				sel.removeAllRanges();
				sel.addRange(range);
				var ok = false;
				try {
					ok = document.execCommand('copy');
				} catch (err) {
					ok = false;
				}
				if (ok) {
					done();
				} else {
					btn.textContent = 'Press Ctrl+C';
					reset();
				}
			}

			btn.addEventListener('click', function () {
				if (navigator.clipboard && navigator.clipboard.writeText) {
					navigator.clipboard.writeText(pre.textContent).then(done, fallback);
				} else {
					fallback();
				}
			});

			wrap.appendChild(btn);
		});
	}

	function build() {
		if (!headerOff) {
			buildHeader();
		}

		setupCopyButtons();

		var footer = document.createElement('div');
		footer.className = 'coin-footer';

		[['About Us', '/AboutUs.html'], ['Join Us', '/JoinUs.html']].forEach(function (item, i) {
			if (i > 0) {
				var sep = document.createElement('span');
				sep.className = 'coin-foot-sep';
				sep.textContent = ' | ';
				footer.appendChild(sep);
			}
			var a = document.createElement('a');
			a.href = item[1];
			a.textContent = item[0];
			footer.appendChild(a);
		});

		document.body.appendChild(footer);
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', build);
	} else {
		build();
	}
})();
