const main=document.querySelector("main");
function t(c){
	const n=(main.dataset.f??location.hash.slice(1))===c?"":c;
	main.dataset.f=n;
	if(location.hash)location.replace("#_");
	history.replaceState(null,"",n?"#"+n:location.pathname+location.search);}