(function(){
var root=document.documentElement;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}

/* Theme */
try{var s=localStorage.getItem('theme');if(s)root.setAttribute('data-theme',s)}catch(e){}
function dark(){var t=root.getAttribute('data-theme');return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches}
document.getElementById('theme').addEventListener('click',function(){
  var n=dark()?'light':'dark';root.setAttribute('data-theme',n);
  try{localStorage.setItem('theme',n)}catch(e){}
  window.dispatchEvent(new Event('themechange'));
});
document.getElementById('y').textContent=new Date().getFullYear();

/* Timeline data: x = accomplished, y = measured by, z = by doing */
var items=[
{d:"Dec 2026",t:"AI freight quotation assistant",o:"KapoorAI, demo for a freight-forwarding client",c:"client",
 x:"Built a working LLM workflow that drafts freight quotes from emailed requests",
 y:"No quote can be sent without a person's approval",
 z:"n8n, OpenAI API, Gmail and Google Sheets, with mocked carrier replies for the demo"},
{d:"2026",t:"College assessment bridge",o:"KapoorAI, client project in progress",c:"client",
 n:"Applying the school bridge approach to a college and its systems. In development."},
{d:"Mar 2026 to now",t:"Microsoft Exchange Server Administrator",o:"Wipro, global enterprise client",c:"work",
 x:"Support messaging and collaboration requests for an enterprise client",
 y:"3 regions covered in shift rotation (Europe, Americas, Greater China), with Europe as the main region",
 z:"Administering Teams, Outlook and Ribbon through their admin portals, and running PowerShell scripts for create, read, update and delete operations"},
{d:"2026",t:"School email automation",o:"KapoorAI, client project",c:"client",
 x:"Automated a school's email handling",
 y:"Delivered as a paid client project",
 z:"Building an n8n workflow"},
{d:"2025 to 2026",t:"School assessment bridge",o:"KapoorAI, client project",c:"client",
 x:"Joined three systems into one assessment mapping and sync workflow",
 y:"3 systems connected, 8 dependent dropdowns loading live from the ERP, and sync blocked until every mandatory mapping is filled",
 z:"Google Apps Script, JavaScript and REST APIs, with asynchronous calls and error handling"},
{d:"Mar 2026",t:"Baniya.AI money mentor",o:"Personal project, prototype",c:"project",
 x:"Built a tool that explains savings and goal feasibility in plain language",
 y:"A 5-stage pipeline that produces a 0 to 100 money health score",
 z:"Computing the numbers in Python and having Google Gemini explain them, in a Streamlit app",
 l:[["Code","https://github.com/ishan-kapoor/BaniyaAI-AI-Money-Mentor"]]},
{d:"Jun 2025",t:"Spot the Scam",o:"Anveshan Hackathon, team of 2",c:"project",
 x:"Classified fraudulent job postings",
 y:"F1 score of 0.731",
 z:"TF-IDF features and a scikit-learn classifier, with a Streamlit dashboard",
 l:[["Live","https://team-info-inquisitors-spot-the-scam.streamlit.app/"],["Code","https://github.com/ishan-kapoor/Anveshan-Hackathon-2025--Spot_the_Scam-"]]},
{d:"May to Jul 2025",t:"Software Engineer Trainee",o:"Cybey",c:"work",
 n:"Contributed Django backend features to the IPU Guru question-papers platform."},
{d:"2025",t:"AI/ML program and certifications",o:"IIT Guwahati, Oracle, CrewAI",c:"learning",
 n:"Completed the Credit Linked Program in AI/ML. Earned Oracle Cloud Infrastructure 2025 Generative AI Professional and AI Foundations Associate certifications, and a CrewAI multi-agent course badge."},
{d:"2025",t:"Bachelor of Computer Applications",o:"Guru Gobind Singh Indraprastha University",c:"learning",
 n:"CGPA 7.6 out of 10."},
{d:"Dec 2024",t:"Video recommendation system",o:"Personal project",c:"project",
 x:"Built a hybrid video recommender behind a Flask API",
 y:"Evaluated with MAE and RMSE",
 z:"TF-IDF with cosine similarity, plus nearest-neighbour collaborative filtering",
 l:[["Code","https://github.com/ishan-kapoor/video-recommendation-system"]]}
];
var cats=[["all","All"],["client","Client work"],["work","Jobs"],["project","Projects"],["learning","Learning"]];
var tl=document.getElementById('tl'),fl=document.getElementById('filters'),nodes=[];
items.forEach(function(it){
  var li=el('li','item');li.dataset.c=it.c;
  li.appendChild(el('div','when',it.d));
  li.appendChild(el('h3',0,it.t));
  li.appendChild(el('p','org',it.o));
  if(it.n){li.appendChild(el('p','plain',it.n))}
  else{
    var dl=el('dl','xyz');
    [["Accomplished",it.x],["Measured by",it.y],["By",it.z]].forEach(function(r){
      if(r[1]){dl.appendChild(el('dt',0,r[0]));dl.appendChild(el('dd',0,r[1]))}
    });
    li.appendChild(dl);
  }
  if(it.l){var w=el('div','ilinks');it.l.forEach(function(l){var a=el('a',0,l[0]);a.href=l[1];w.appendChild(a)});li.appendChild(w)}
  tl.appendChild(li);nodes.push(li);
});
cats.forEach(function(c,i){
  var b=el('button',0,c[1]);b.type='button';b.setAttribute('aria-pressed',i===0);
  b.addEventListener('click',function(){
    [].forEach.call(fl.children,function(x){x.setAttribute('aria-pressed',x===b)});
    nodes.forEach(function(n){n.hidden=!(c[0]==='all'||n.dataset.c===c[0])});
  });
  fl.appendChild(b);
});
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
  nodes.forEach(function(n){io.observe(n)});
}else{nodes.forEach(function(n){n.classList.add('in')})}

/* 3D hero: four systems, a bridge in the middle, data packets moving along the links */
function scene(){
  var box=document.getElementById('scene'),T=window.THREE;
  if(!box||!T)return;
  var R;try{R=new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){box.classList.add('nogl');return}
  R.setPixelRatio(Math.min(window.devicePixelRatio||1,2));box.appendChild(R.domElement);
  var S=new T.Scene(),C=new T.PerspectiveCamera(45,1,.1,100);C.position.set(0,.6,10.5);
  S.add(new T.AmbientLight(0xffffff,.75));var L=new T.DirectionalLight(0xffffff,.8);L.position.set(3,5,6);S.add(L);
  var G=new T.Group();S.add(G);
  var P=[[-4,.9,0],[-1.4,-.9,1.2],[1.4,.9,-1.2],[4,-.6,0]];
  var mNode=new T.MeshStandardMaterial({roughness:.45,metalness:.1}),mHub=new T.MeshStandardMaterial({roughness:.3,metalness:.2}),
      mLine=new T.LineBasicMaterial(),mDot=new T.MeshBasicMaterial();
  var solids=P.map(function(p,i){
    var g=i===2?new T.IcosahedronGeometry(.9,0):new T.BoxGeometry(1.1,1.1,1.1);
    var m=new T.Mesh(g,i===2?mHub:mNode);m.position.set(p[0],p[1],p[2]);G.add(m);return m;
  });
  var dots=[];
  for(var i=0;i<3;i++){
    var a=new T.Vector3().fromArray(P[i]),b=new T.Vector3().fromArray(P[i+1]);
    G.add(new T.Line(new T.BufferGeometry().setFromPoints([a,b]),mLine));
    for(var k=0;k<2;k++){var d=new T.Mesh(new T.SphereGeometry(.09,12,12),mDot);d.userData={a:a,b:b,t:k/2};G.add(d);dots.push(d)}
  }
  function colors(){
    var cs=getComputedStyle(root),g=function(n){return new T.Color(cs.getPropertyValue(n).trim())};
    mHub.color.copy(g('--accent'));mNode.color.copy(g('--bg')).lerp(g('--muted'),.35);
    mLine.color.copy(g('--muted'));mDot.color.copy(g('--accent'));
  }
  function size(){var w=box.clientWidth,h=box.clientHeight;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix()}
  var mx=0,my=0,run=true,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
  function frame(t){
    if(!run)return;
    G.rotation.y+=(mx*.9-G.rotation.y)*.05;G.rotation.x+=(my*.45-G.rotation.x)*.05;
    solids.forEach(function(s,i){s.rotation.y=t*.0004*(i+1);s.rotation.x=t*.0002});
    dots.forEach(function(d){var u=d.userData;u.t=(u.t+.004)%1;d.position.lerpVectors(u.a,u.b,u.t)});
    R.render(S,C);requestAnimationFrame(frame);
  }
  colors();size();
  addEventListener('resize',function(){size();if(reduce)R.render(S,C)});
  window.addEventListener('themechange',function(){colors();if(reduce)R.render(S,C)});
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(){colors();if(reduce)R.render(S,C)});
  document.addEventListener('visibilitychange',function(){run=!document.hidden;if(run&&!reduce)requestAnimationFrame(frame)});
  if(reduce){R.render(S,C)}else{requestAnimationFrame(frame)}
}
if(document.readyState==='complete'){scene()}else{addEventListener('load',scene)}
})();
