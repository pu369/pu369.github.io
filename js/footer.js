(function footer() {
	var links = [
		{ href: '/index.html', label: 'Home' },
		{ href: '/AboutUs.html', label: 'About Us' },
		{ href: 'https://c261018.gt.tc', label: 'Contact Us' }
	];

	var footer = document.createElement('footer');
	footer.className = 'site-footer';
	footer.style.cssText = 'margin-top:2rem;padding:1.25rem 1rem;text-align:center;font-size:0.875rem;color:#666;border-top:1px solid #e5e5e5;';

	links.forEach(function (item, i) {
		if (i > 0) {
			var sep = document.createElement('span');
			sep.textContent = ' | ';
			sep.style.cssText = 'color:#bbb;';
			footer.appendChild(sep);
		}
		var a = document.createElement('a');
		a.href = item.href;
		a.textContent = item.label;
		a.style.cssText = 'color:#333;text-decoration:none;';
		footer.appendChild(a);
	});

	footer.setAttribute('lang', 'en-US');
	document.body.appendChild(footer);
})();
