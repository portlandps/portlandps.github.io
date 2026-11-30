const menubutton=document.getElementById("menubutton"),menu=document.getElementById("menu");
function m(x,e){
	if(e&&!(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey))e.preventDefault();
	menubutton.setAttribute("aria-expanded",menu.classList.toggle("open",x))}