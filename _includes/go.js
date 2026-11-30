const o=document.getElementById("o"),other=document.getElementById("other");
const showother=()=>o.disabled=!other.checked;
const f=document.getElementById("f");
const l=document.getElementById("l");
const b =document.getElementById("b");
const e_=document.getElementById("e_");
const e =document.getElementById("e");
const p_=document.getElementById("p_");
const pf=document.getElementById("pf");
const pl=document.getElementById("pl");
const pe=document.getElementById("pe");
const p =document.getElementById("p");
const of=document.getElementById("of");
const ol=document.getElementById("ol");
const oe=document.getElementById("oe");
const h=window.location.hash;
if(h&&h.length>1){
	if(h.startsWith("#?")){
		const successSVG=document.getElementById("success");
		if(successSVG){successSVG.style.display="block";}}
	const hP=new URLSearchParams(h.substring(1));
	const bF=hP.get("customer_first_name")||hP.get("bf");
	const bL=hP.get("customer_last_name")||hP.get("bl");
	const bE=hP.get("customer_email")||hP.get("be");
	const cF=hP.get("Client's_Legal_First_Name_(Child\u00A0or\u00A0Young\u00A0Adult)")||hP.get("cf");
	const cL=hP.get("Client's_Legal_Last_Name_(Child\u00A0or\u00A0Young\u00A0Adult)")||hP.get("cl");
	const norm = s => (s ? s.trim().toLowerCase() : "");
	if(bF!== null||bL!==null||bE!==null){
		if((bF||bL)&&norm(bF)===norm(cF)&&norm(bL)===norm(cL)){
			if(bF&&f){f.value=bF;}
			if(bL&&l){l.value=bL;}
			if(bE&&e){e.value=bE;}}
		else{
			if(cF&&f){f.value=cF;}
			if(cL&&l){l.value=cL;}
			if(bF&&pf){pf.value=bF;}
			if(bL&&pl){pl.value=bL;}
			if(bE&&pe){pe.value = bE;}}}
	const pMap={
		"f":"f",
		"l":"l",
		"n":"n",
		"b":"b",
		"g":"g",
		"e":"e",
		"i":"i",
		"o":"o",
		"a":"a",	
		"pf":"pf",
		"pl":"pl",
		"pn":"pn",
		"pe":"pe",
		"p":"p",
		"of":"of",
		"ol":"ol",
		"on":"on",
		"oe":"oe"};
	Object.keys(pMap).forEach(key=>{
		let value=hP.get(key);
		const elementId = pMap[key];
		if(elementId==="i"){
			if(value==="United"){document.getElementById("United").checked=true;}
			else if(value==="other"){other.checked=true;}
			else if(value==="no"){document.getElementById("no").checked=true;}}
		else if(elementId==="g"&&["D","P","0","1","2","3","4","5","6","7","8","9","10","11","12","C","N"].includes(value)){
			document.getElementById("g" + value).selected = true;}
		else{
			const input=document.getElementById(elementId);
			if(value&&input){
				if(elementId==="b"&&value.includes("-")){
					const parts=value.split("-");
					if(parts.length===3&&parts[0].length<=2){
						const[m,d,y]=parts;
						value=`${y}-${m.padStart(2,"0")}-${d.padStart(2,"0")}`;}}
				input.value=value;}}});}
const today=new Date();
today.setHours(0,0,0,0);
const month=today.getMonth()+1;
const year=today.getFullYear();
b.min=(year-50)+"-01-01";
b.max=(year-2)+"-12-31";
const gy=document.getElementById("gy");
if(month<=6){gy.value=year;
	if(month===5||month===6){
		document.getElementById("summer").textContent="Select the grade in the school year that is ending in May or June.";}}
else{gy.value=year+1;
	if(month===7||month===8){
		document.getElementById("summer").textContent="Select the grade for the upcoming school year.";}}
const parentOptional=document.getElementById("parentOptional");
const pay=document.getElementById("pay");
const anotherOptional=document.getElementById("anotherOptional");
const another=document.getElementById("another");
const ageSpan=document.getElementById("age");
const ageEqual=document.getElementById("ageequal");
function age(){
	let isAdult=false;
	let isChild=false;
	if(b.value&&b.validity.valid){
		const [y,m,d]=b.value.split("-");
		const bDate=new Date(+y,+m-1,+d);
		let ageInYears=today.getFullYear()-bDate.getFullYear();
		const monthDiff=today.getMonth()-bDate.getMonth();
		if (monthDiff<0||(monthDiff===0&&today.getDate()<bDate.getDate())){ageInYears--;}
		ageSpan.textContent = ageInYears;
		ageEqual.style.display = "block";
		isAdult=today>=new Date(bDate.getFullYear()+18,bDate.getMonth(),bDate.getDate());
		isChild=today<new Date(bDate.getFullYear()+14,bDate.getMonth(),bDate.getDate());}
	else{ageEqual.style.display="none";}
	const hasP=Boolean(pf.value.trim()||pl.value.trim());
	const hasO=Boolean(of.value.trim()||ol.value.trim());
	const hideO=!isAdult && ["another parent who is now deceased.","never had another parent."].includes(p.value);
	const needO=!isAdult && p.value === "another parent.";
	e.required=isAdult;
	e.placeholder=isAdult?"email":"email (optional)";
	e_.hidden=e.disabled=isChild;
	pf.required=pl.required=!isAdult||hasP;
	pe.required=!isAdult;
	p_.hidden=p.disabled=isAdult;
	of.required=ol.required=needO||hasO;
	oe.required=needO;
	another.hidden=another.disabled=oe.disabled=hideO;
	parentOptional.textContent=anotherOptional.textContent=isAdult?" (Optional)":"";
	pay.textContent=isAdult?"Required if your parent is\u00A0paying\u00A0for\u00A0services.":"";
	[e,pe,oe].forEach(el => el.setCustomValidity(""));}
const form=document.getElementById("form");
form.addEventListener("change",showother);
b.addEventListener("change",age);
p.addEventListener("change",age);
[pf,pl,of,ol].forEach(el=>el.addEventListener("input",age));
age();
showother();
const date=document.getElementById("date");
form.addEventListener("submit",function(event){
	if(b.value&&date){
		const [bVY,bVM,bVD]=b.value.split("-");
		date.value=`${bVM}-${bVD}-${bVY}`;}
	const emails=[e,pe,oe];
	const values=emails.map(email=>(email&&!email.disabled) ? email.value.trim().toLowerCase() : "");
	let hasDup=false;
	emails.forEach((email,index)=>{
		if(!email||email.disabled){if(email)email.setCustomValidity("");return;}
		const val=values[index];
		const isDup=val&&values.some((otherV,otherI)=>index!==otherI&&val===otherV);
		if(isDup){
			email.setCustomValidity("Portland Psychological Services needs email addresses to be unique for each person.");
			hasDup=true;}
		else{email.setCustomValidity("");}});
	if(hasDup){
		this.reportValidity();
		event.preventDefault();}});
[e,pe,oe].forEach(u=>{
	if(u){
		u.addEventListener("input",()=>{
			[e,pe,oe].forEach(w=>{ 
				if(w)w.setCustomValidity("");});});}});
window.addEventListener("pageshow",()=>{age();showother();});