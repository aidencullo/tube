const BUCKET = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/";
const thumb = (seed) => `https://picsum.photos/seed/${seed}/640/360`;

let videos = [
  {id:"bbb", title:"Big Buck Bunny — 4K Open Movie", channel:"Blender Foundation", subs:"2.1M subscribers", views:"18M views", age:"3 years ago", dur:"9:56", cat:"Film & Animation", src:BUCKET+"BigBuckBunny.mp4", thumb:thumb("bbb"), likes:182400, desc:"Big Buck Bunny is a short open movie from the Blender Institute.\n\nIn this one, a giant rabbit gets revenge on three bullying rodents in the forest. A classic test video — and the first video on Tube."},
  {id:"sintel", title:"Sintel — A Girl Searching for Her Dragon", channel:"Blender Foundation", subs:"2.1M subscribers", views:"9.4M views", age:"2 years ago", dur:"14:48", cat:"Film & Animation", src:BUCKET+"Sintel.mp4", thumb:thumb("sintel"), likes:96400, desc:"Sintel is a lonely young woman searching for the baby dragon she once befriended. A Blender open movie about loss, and not letting go."},
  {id:"tos", title:"Tears of Steel — Sci-Fi Short Film", channel:"Blender Foundation", subs:"2.1M subscribers", views:"6.2M views", age:"1 year ago", dur:"12:14", cat:"Film & Animation", src:BUCKET+"TearsOfSteel.mp4", thumb:thumb("tos"), likes:72100, desc:"Forty years in the future, a group of scientists in Amsterdam try to save the world by resurrecting a robot army."},
  {id:"ed", title:"Elephants Dream — The First Open Movie Ever", channel:"Blender Foundation", subs:"2.1M subscribers", views:"4.1M views", age:"4 years ago", dur:"10:53", cat:"Film & Animation", src:BUCKET+"ElephantsDream.mp4", thumb:thumb("ed"), likes:41200, desc:"Proog and Emo travel through a strange, infinite machine. The first film ever made entirely with open-source tools."},
  {id:"blaze", title:"For Bigger Blazes — The Ad That Started It All", channel:"Google", subs:"12M subscribers", views:"22M views", age:"5 years ago", dur:"0:15", cat:"Music", src:BUCKET+"ForBiggerBlazes.mp4", thumb:thumb("blaze"), likes:301000, desc:"Short, punchy, and weirdly catchy. The classic Chromecast test clip."},
  {id:"escapes", title:"For Bigger Escapes — Get Out There", channel:"Google", subs:"12M subscribers", views:"11M views", age:"5 years ago", dur:"0:15", cat:"Travel", src:BUCKET+"ForBiggerEscapes.mp4", thumb:thumb("escapes"), likes:188000, desc:"A 15-second escape. Mountains, lakes, and the urge to leave your desk."},
  {id:"fun", title:"For Bigger Fun — Just Press Play", channel:"Google", subs:"12M subscribers", views:"8.7M views", age:"5 years ago", dur:"1:00", cat:"Gaming", src:BUCKET+"ForBiggerFun.mp4", thumb:thumb("fun"), likes:124000, desc:"Fun, in 60 seconds. A demo clip that somehow still gets watched."},
  {id:"joy", title:"For Bigger Joyrides — Drive Something Fun", channel:"Google", subs:"12M subscribers", views:"7.3M views", age:"5 years ago", dur:"0:15", cat:"Gaming", src:BUCKET+"ForBiggerJoyrides.mp4", thumb:thumb("joy"), likes:98000, desc:"A joyride in 15 seconds. No destination, just the drive."},
  {id:"melt", title:"For Bigger Meltdowns — When It All Goes Wrong", channel:"Google", subs:"12M subscribers", views:"5.9M views", age:"5 years ago", dur:"0:15", cat:"Comedy", src:BUCKET+"ForBiggerMeltdowns.mp4", thumb:thumb("melt"), likes:87000, desc:"Everyone has a meltdown day. This is the soundtrack."},
  {id:"subaru", title:"Subaru Outback — Street and Dirt Test Drive", channel:"Subaru", subs:"890K subscribers", views:"3.2M views", age:"2 years ago", dur:"9:54", cat:"Travel", src:BUCKET+"SubaruOutbackOnStreetAndDirt.mp4", thumb:thumb("subaru"), likes:45000, desc:"The Outback, on pavement and off it. A real-world drive, no studio tricks."},
  {id:"bunny2", title:"Big Buck Bunny — Behind the Scenes", channel:"Blender Foundation", subs:"2.1M subscribers", views:"1.8M views", age:"6 months ago", dur:"9:56", cat:"Education", src:BUCKET+"BigBuckBunny.mp4", thumb:thumb("bbb-bts"), likes:21000, desc:"How do you make a 10-minute open movie with a tiny team? This is the story behind Big Buck Bunny."},
  {id:"sintel2", title:"Why Sintel Still Hits Different", channel:"Film School", subs:"540K subscribers", views:"980K views", age:"3 weeks ago", dur:"14:48", cat:"Education", src:BUCKET+"Sintel.mp4", thumb:thumb("sintel-essay"), likes:33000, desc:"A video essay on why a 15-year-old Blender short still makes people cry."},
];

let commentsByVideo = {
  bbb: [{user:"maya", text:"I can't believe this was made in 2008 and still looks this good."},{user:"leo", text:"The squirrel scene lives in my head rent-free."}],
  sintel: [{user:"ana", text:"That ending still hurts. Every single time."}],
};
let liked = new Set(), subscribed = new Set(), saved = new Set();
let myUploads = [];
let currentVideo = null, currentFilter = "All", currentSearch = "";

const cats = ["All","Film & Animation","Music","Gaming","Travel","Comedy","Education"];

function renderChips(){
  document.getElementById("chips").innerHTML = cats.map(c =>
    `<button class="chip ${c===currentFilter?'active':''}" onclick="filterCategory('${c}', this)">${c}</button>`).join("");
}
function renderSubs(){
  const chans = [...new Set(videos.map(v=>v.channel))];
  document.getElementById("subList").innerHTML = chans.map(c =>
    `<button class="side-item" onclick="filterChannel('${c.replace(/'/g,"")}')">${c}</button>`).join("");
}
function filtered(){
  return videos.filter(v =>
    (currentFilter==="All" || v.cat===currentFilter) &&
    (currentSearch==="" || (v.title+" "+v.channel).toLowerCase().includes(currentSearch.toLowerCase()))
  );
}
function renderGrid(){
  const list = filtered();
  document.getElementById("videoGrid").innerHTML = list.length ? list.map(v=>`
    <div class="card" onclick="watch('${v.id}')">
      <div class="thumb"><img src="${v.thumb}" loading="lazy" alt=""><span class="duration">${v.dur}</span></div>
      <div class="card-info"><span class="avatar">${v.channel[0]}</span>
        <div><h3>${v.title}</h3><p>${v.channel}<br>${v.views} • ${v.age}</p></div>
      </div>
    </div>`).join("") : `<p>No videos match that search yet. Try "Big Buck" or "Sintel".</p>`;
}
function filterCategory(cat, el){
  currentFilter = cat; renderChips(); renderGrid();
  document.querySelectorAll(".side-item").forEach(b=>b.classList.remove("active"));
  if(el) el.classList.add("active");
  goHome(true);
}
function filterChannel(name){ currentSearch=name; document.getElementById("searchInput").value=name; renderGrid(); goHome(true); }
function doSearch(){ currentSearch = document.getElementById("searchInput").value.trim(); renderGrid(); goHome(true); }
document.getElementById("searchInput").addEventListener("input", e=>{ currentSearch=e.target.value.trim(); renderGrid(); });

function goHome(keep=false){
  document.getElementById("homeView").style.display="block";
  document.getElementById("watchView").style.display="none";
  const p=document.getElementById("player"); p.pause(); p.removeAttribute("src"); p.load();
  if(!keep) window.scrollTo(0,0);
}
function watch(id){
  const v = videos.find(x=>x.id===id); if(!v) return;
  currentVideo=v;
  document.getElementById("homeView").style.display="none";
  document.getElementById("watchView").style.display="block";
  const p=document.getElementById("player"); p.src=v.src; p.play().catch(()=>{});
  document.getElementById("watchTitle").textContent=v.title;
  document.getElementById("watchChannel").textContent=v.channel;
  document.getElementById("watchSubs").textContent=v.subs;
  document.getElementById("watchAvatar").textContent=v.channel[0];
  document.getElementById("watchDesc").textContent=`${v.views} • ${v.age}\n\n${v.desc}`;
  updateLike(); updateSub();
  renderComments();
  document.getElementById("upNext").innerHTML = videos.filter(x=>x.id!==id).slice(0,8).map(x=>`
    <div class="mini" onclick="watch('${x.id}')">
      <img src="${x.thumb}" loading="lazy"><div><h4>${x.title}</h4><p>${x.channel}<br>${x.views} • ${x.age}</p></div>
    </div>`).join("");
  window.scrollTo(0,0);
}
function updateLike(){
  const v=currentVideo; if(!v) return;
  document.getElementById("likeCount").textContent=(v.likes+(liked.has(v.id)?1:0)).toLocaleString();
  document.getElementById("likeBtn").style.background = liked.has(v.id) ? "#dbeafe" : "#f2f2f2";
}
function toggleLike(){ if(!currentVideo) return; liked.has(currentVideo.id)?liked.delete(currentVideo.id):liked.add(currentVideo.id); updateLike(); }
function updateSub(){
  const btn=document.getElementById("subBtn"); if(!currentVideo) return;
  const on=subscribed.has(currentVideo.channel);
  btn.textContent=on?"Subscribed ✓":"Subscribe"; btn.classList.toggle("subscribed",on);
}
function toggleSub(){ if(!currentVideo) return; subscribed.has(currentVideo.channel)?subscribed.delete(currentVideo.channel):subscribed.add(currentVideo.channel); updateSub(); toast(subscribed.has(currentVideo.channel)?`Subscribed to ${currentVideo.channel}`:`Unsubscribed from ${currentVideo.channel}`); }
function toggleSave(){ toast(saved.has(currentVideo?.id)?"Removed from Watch later":"Saved to Watch later"); if(currentVideo) saved.has(currentVideo.id)?saved.delete(currentVideo.id):saved.add(currentVideo.id); }
function shareVideo(){ const url=location.href.split("#")[0]+"#"+currentVideo.id; navigator.clipboard?.writeText(url); toast("Link copied — "+url); }
function renderComments(){
  const list=commentsByVideo[currentVideo.id]||[];
  document.getElementById("commentCount").textContent=`${list.length} Comments`;
  document.getElementById("comments").innerHTML=list.map(c=>`<div class="comment"><span class="avatar">${c.user[0].toUpperCase()}</span> <b>@${c.user}</b><p>${c.text.replace(/</g,"&lt;")}</p></div>`).join("") || `<p class="muted">No comments yet — be the first.</p>`;
}
function addComment(){
  const inp=document.getElementById("commentInput"); const t=inp.value.trim(); if(!t||!currentVideo) return;
  (commentsByVideo[currentVideo.id]=commentsByVideo[currentVideo.id]||[]).unshift({user:"aiden",text:t});
  inp.value=""; renderComments();
}
function showMyVideos(){
  if(!myUploads.length){ toast("You haven't uploaded anything yet — hit Create"); return; }
  currentFilter="All"; currentSearch=""; renderGrid(); goHome(true);
}
let pendingFile=null, pendingURL=null;
function openUpload(){ document.getElementById("uploadModal").style.display="flex"; }
function closeUpload(){ document.getElementById("uploadModal").style.display="none"; }
function previewFile(input){
  const f=input.files[0]; if(!f) return; pendingFile=f; pendingURL=URL.createObjectURL(f);
  document.getElementById("filePreview").innerHTML=`Selected: <b>${f.name}</b> — ${(f.size/1024/1024).toFixed(1)} MB • plays locally only`;
}
function publishUpload(){
  if(!pendingFile){ toast("Pick a video file first"); return; }
  const title=document.getElementById("uploadTitle").value.trim()||pendingFile.name.replace(/\.[^.]+$/,"");
  const channel=document.getElementById("uploadChannel").value.trim()||"Aiden";
  const v={id:"up"+Date.now(), title, channel, subs:"0 subscribers", views:"0 views", age:"just now", dur:"—", cat:"All", src:pendingURL, thumb:thumb("up"+Date.now()), likes:0, desc:"Uploaded just now in this mockup. This file lives only in your browser — it was not sent to a server."};
  videos.unshift(v); myUploads.unshift(v);
  closeUpload(); currentFilter="All"; currentSearch=""; renderChips(); renderGrid(); renderSubs(); goHome(true);
  toast("Published! Your video is at the top — it plays locally in your browser.");
  setTimeout(()=>watch(v.id), 400);
}
function toast(msg){ const t=document.getElementById("toast"); t.textContent=msg; t.style.display="block"; clearTimeout(t._h); t._h=setTimeout(()=>t.style.display="none",2600); }
document.getElementById("menuBtn").onclick=()=>document.getElementById("sidebar").classList.toggle("collapsed");

// Deep link: #bbb opens that video
if(location.hash.length>1){ const id=location.hash.slice(1); if(videos.find(v=>v.id===id)) setTimeout(()=>watch(id),100); }
renderChips(); renderSubs(); renderGrid();
