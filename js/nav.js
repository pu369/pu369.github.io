(function nav(){
	var MAX_PAGE=10;	// highest g page in the chain; bump it when a new page is added
	var m=window.location.pathname.match(/g(\d+)\.html$/);
	var cur=m?parseInt(m[1],10):0;
	var pre='#';
	var next='g'+MAX_PAGE+'.html';
	if(cur>0){
		pre=cur<MAX_PAGE?'g'+(cur+1)+'.html':'index.html';
		next=cur>1?'g'+(cur-1)+'.html':'#';
	}
	var navCss="<style>.head a.nav-pill{display:inline-flex;align-items:center;gap:0.45rem;height:auto;margin:0 0.25rem;padding:0.5rem 0.6rem;background:none;color:#000;font-size:0.9rem;font-weight:600;text-decoration:none;border-radius:0;box-shadow:none;transition:opacity 0.15s ease;}.head a.nav-pill:hover{background:none;box-shadow:none;text-decoration:underline;}.head a.nav-pill .nav-arrow{transition:transform 0.15s ease;}.head a.nav-pill:hover .nav-arrow{transform:translateX(-3px);}.sponsor-panel{width:min(48rem,100%);margin:0.25rem 0 1rem;padding:0.8rem 1rem;border:1px solid #ccc;border-radius:6px;background:#f8fafc;color:#334155;font-size:0.9rem;line-height:1.5;text-align:center;}.sponsor-panel[hidden]{display:none;}.sponsor-panel p{margin:0.2rem 0;}.sponsor-panel .sponsor-addr{display:inline-block;margin:0.4rem 0;padding:0.45rem 0.6rem;border:1px solid #ccc;border-radius:4px;background:#fff;font-family:Consolas,Menlo,monospace;font-size:0.85rem;word-break:break-all;cursor:pointer;user-select:all;}.sponsor-panel .sponsor-state{color:#475569;min-height:1.2em;}</style>";
	var nav=navCss+"<div class='head'><div class='head-i'><a class='nav-pill' href='index.html'><span class='nav-arrow'>←</span>Home</a><a class='nav-pill' href='"+ pre +"'>Prev</a><a class='nav-pill' href='"+ next +"'>Next</a><a class='nav-pill' href='#' id='sponsor-link' aria-controls='sponsor-panel' aria-expanded='false'>Sponsor</a></div><div class='pushright'></div><label for='toggle-checkbox'><svg  width='30' height='30' viewBox='0 0 30 30' aria-hidden='true'><path stroke='currentColor' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'></path></svg></label></div><div class='head-placeholder'></div><input type='checkbox' id='toggle-checkbox'><div id='head-c-p' class='head-c-p'><label for='toggle-checkbox' class='head-l'>❎︎ </label><a href=search.html><svg  width='20' height='20' viewBox='0 0 20 20'><path d='M14.386 14.386l4.0877 4.0877-4.0877-4.0877c-2.9418 2.9419-7.7115 2.9419-10.6533 0-2.9419-2.9418-2.9419-7.7115 0-10.6533 2.9418-2.9419 7.7115-2.9419 10.6533 0 2.9419 2.9418 2.9419 7.7115 0 10.6533z' stroke='currentColor' fill='none' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round'></path></svg></a><a href='/AboutUs.html'>About US</a><a href='/JoinUs.html'>Join Us</a><a href='https://c261018.gt.tc'>Contact Us</a></div><div id='sponsor-panel' class='sponsor-panel' hidden><p>Sponsorship welcome. This site accepts Bitcoin (BTC).</p><code id='sponsor-addr' class='sponsor-addr' title='Click to select and copy'>bc1qlm5e3a0gm9hpul0z38ve07q9f3z477ranvz9vm</code><p id='sponsor-state' class='sponsor-state'>Click the address to copy it.</p></div>";
	document.write(nav);
	document.addEventListener('DOMContentLoaded',function(){
		var link=document.getElementById('sponsor-link');
		var panel=document.getElementById('sponsor-panel');
		var addr=document.getElementById('sponsor-addr');
		var state=document.getElementById('sponsor-state');
		if(!link||!panel||!addr||!state){return;}
		link.addEventListener('click',function(e){
			e.preventDefault();
			panel.hidden=!panel.hidden;
			link.setAttribute('aria-expanded',String(!panel.hidden));
		});
		addr.addEventListener('click',function(){
			var range=document.createRange();
			range.selectNodeContents(addr);
			var sel=window.getSelection();
			sel.removeAllRanges();
			sel.addRange(range);
			function copied(){state.textContent='Address copied. Thank you.';}
			function manual(){state.textContent='Address selected. Press Ctrl+C to copy.';}
			function copyFallback(){
				try{document.execCommand('copy')?copied():manual();}catch(err){manual();}
			}
			if(navigator.clipboard&&navigator.clipboard.writeText){
				navigator.clipboard.writeText(addr.textContent).then(copied,copyFallback);
			}else{
				copyFallback();
			}
		});
	});
})();