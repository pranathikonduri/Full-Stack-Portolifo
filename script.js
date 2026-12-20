var RESUME="assets/Konduri_Pranathi_Resume.pdf";
function setLinks(sel,url){document.querySelectorAll(sel).forEach(function(a){a.href=url;if(url==="#"){a.removeAttribute("target")}})}
setLinks("[data-resume]",RESUME);
var m=document.getElementById("menu"),l=document.getElementById("links");
m.onclick=function(){var o=l.classList.toggle("open");m.setAttribute("aria-expanded",o)};
l.onclick=function(e){if(e.target.tagName==="A"){l.classList.remove("open");m.setAttribute("aria-expanded","false")}};
document.getElementById("cf").onsubmit=function(e){e.preventDefault();var f=e.target;
var body="Name: "+f.n.value+"\nEmail: "+f.e.value+"\n\n"+f.m.value;
location.href="mailto:pranathikonduri99@gmail.com?subject="+encodeURIComponent("Portfolio message from "+f.n.value)+"&body="+encodeURIComponent(body);
document.getElementById("note").textContent="Your email app should open with the message ready to send."};
