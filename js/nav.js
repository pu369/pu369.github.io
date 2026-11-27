(function nav(){
	var url=window.location.pathname;
	var i1=url.lastIndexOf('g');
	var i2=url.lastIndexOf('.');
	var n=url.slice(i1,i2).replace('g','');
	var pre=null;
	var next=null;
	var cur=parseInt(n);
   if(cur>1){
	pre=cur-1;
	pre = 'g'+pre + '.html';
	next=cur+1;	
	next ='g'+ next +'.html';
	}
	else if(cur==1){
	pre='/';
	next=cur+1;	
	next ='g' +next +'.html';
	}	
	else
	{
	pre='#';
	next=1;
	next ='g' + next + '.html';
	}
	var pillCss="<style>.head a.nav-pill{display:inline-flex;align-items:center;gap:0.45rem;height:auto;margin:0 0.25rem;padding:0.5rem 0.6rem;background:none;color:#000;font-size:0.9rem;font-weight:600;text-decoration:none;border-radius:0;box-shadow:none;transition:opacity 0.15s ease;}.head a.nav-pill:hover{background:none;box-shadow:none;text-decoration:underline;}.head a.nav-pill .nav-arrow{transition:transform 0.15s ease;}.head a.nav-pill:hover .nav-arrow{transform:translateX(-3px);}</style>";
	var nav=pillCss+"<div class='head'><div class='head-i'><a class='nav-pill' href='index.html'><span class='nav-arrow'>←</span>Home</a><a class='nav-pill' href='"+ pre +"'>Prev</a><a class='nav-pill' href='"+ next +"'>Next</a></div><div class='pushright'></div><label for='toggle-checkbox'><svg  width='30' height='30' viewBox='0 0 30 30' aria-hidden='true'><path stroke='currentColor' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'></path></svg></label></div><div class='head-placeholder'></div><input type='checkbox' id='toggle-checkbox'><div id='head-c-p' class='head-c-p'><label for='toggle-checkbox' class='head-l'>❎︎</label><a href=search.html><svg  width='20' height='20' viewBox='0 0 20 20'><path d='M14.386 14.386l4.0877 4.0877-4.0877-4.0877c-2.9418 2.9419-7.7115 2.9419-10.6533 0-2.9419-2.9418-2.9419-7.7115 0-10.6533 2.9418-2.9419 7.7115-2.9419 10.6533 0 2.9419 2.9418 2.9419 7.7115 0 10.6533z' stroke='currentColor' fill='none' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round'></path></svg></a><a href='/AboutUs.html'>About US</a><a href='/JoinUs.html'>Join Us</a><a href='https://c261018.gt.tc'>Contact Us</a></div>";	
	document.write(nav);
	})();
