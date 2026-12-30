const ANSWERS=[
["It is certain.","pos"],["Without a doubt.","pos"],["Yes, definitely.","pos"],["You may rely on it.","pos"],["As I see it, yes.","pos"],["Most likely.","pos"],["Outlook good.","pos"],["Signs point to yes.","pos"],["Yes.","pos"],["Stars are smiling on you.","pos"],
["Reply hazy, try again.","neu"],["Ask again later.","neu"],["Better not tell you now.","neu"],["Cannot predict now.","neu"],["Concentrate and ask again.","neu"],["The fog is too thick.","neu"],
["Do not count on it.","neg"],["My reply is no.","neg"],["Outlook not so good.","neg"],["Very doubtful.","neg"],["No.","neg"],["The stars say wait.","neg"]];
let hist=JSON.parse(localStorage.getItem("oracleHist")||"[]");const $=id=>document.getElementById(id);
function draw(){$("asked").textContent=hist.length;$("pos").textContent=hist.filter(h=>h[2]==="pos").length;$("neg").textContent=hist.filter(h=>h[2]==="neg").length;
$("history").innerHTML=hist.slice(0,8).map(h=>'<div class="item"><b>'+h[0].replace(/</g,"&lt;")+'</b><p class="muted">Oracle: '+h[1]+'</p></div>').join("")}
$("shake").onclick=()=>{const q=$("q").value.trim()||"Will fortune favour me?";const ball=$("ball");ball.classList.remove("shaking");void ball.offsetWidth;ball.classList.add("shaking");
$("window").textContent="...";setTimeout(()=>{const[a,mood]=ANSWERS[Math.floor(Math.random()*ANSWERS.length)];$("window").textContent=a;hist.unshift([q,a,mood]);hist=hist.slice(0,30);localStorage.setItem("oracleHist",JSON.stringify(hist));draw()},750)};
$("q").addEventListener("keydown",e=>{if(e.key==="Enter")$("shake").click()});
$("clearHist").onclick=()=>{hist=[];localStorage.removeItem("oracleHist");draw()};draw();
