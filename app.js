// Playback sources: free Blender open movies streamed from Internet Archive.
// The old Google sample bucket now returns 403, which left the player black.
const thumb = (seed) => `https://picsum.photos/seed/${seed}/640/360`;

let videos = [
  {id:"bbb", title:"Big Buck Bunny — Open Movie", channel:"Blender Foundation", subs:"2.1M subscribers", views:"18M views", age:"3 years ago", dur:"9:56", cat:"Film & Animation", src:"https://archive.org/download/BigBuckBunny_124/Content/big_buck_bunny_720p_surround.mp4", thumb:thumb("bbb"), likes:182400, desc:"Big Buck Bunny is a short open movie from the Blender Institute.\n\nA giant rabbit gets revenge on three bullying rodents in the forest."},
  {id:"sintel", title:"Sintel — A Girl Searching for Her Dragon", channel:"Blender Foundation", subs:"2.1M subscribers", views:"9.4M views", age:"2 years ago", dur:"14:48", cat:"Film & Animation", src:"https://archive.org/download/Sintel/sintel-2048-stereo_512kb.mp4", thumb:thumb("sintel"), likes:96400, desc:"Sintel is a lonely young woman searching for the baby dragon she once befriended. A Blender open movie about loss, and not letting go."},
  {id:"tos", title:"Tears of Steel — Sci-Fi Short Film", channel:"Blender Foundation", subs:"2.1M subscribers", views:"6.2M views", age:"1 year ago", dur:"12:14", cat:"Film & Animation", src:"https://archive.org/download/Tears-of-Steel/tears_of_steel_720p.mp4", thumb:thumb("tos"), likes:72100, desc:"Forty years in the future, a group of scientists in Amsterdam try to save the world by resurrecting a robot army."},
  {id:"ed", title:"Elephants Dream — The First Open Movie Ever", channel:"Blender Foundation", subs:"2.1M subscribers", views:"4.1M views", age:"4 years ago", dur:"10:53", cat:"Film & Animation", src:"https://archive.org/download/ElephantsDream/ed_1024_512kb.mp4", thumb:thumb("ed"), likes:41200, desc:"Proog and Emo travel through a strange, infinite machine. The first film ever made entirely with open-source tools."},
  {id:"cosmos", title:"Cosmos Laundromat — First Cycle", channel:"Blender Foundation", subs:"2.1M subscribers", views:"3.8M views", age:"2 years ago", dur:"12:10", cat:"Film & Animation", src:"https://archive.org/download/cosmos-laundromat/Cosmos%20Laundromat.mp4", thumb:thumb("cosmos"), likes:54000, desc:"On a desolate island, a suicidal sheep meets a mysterious salesman who offers him the gift of a lifetime."},
  {id:"spring", title:"Spring — Blender Open Movie", channel:"Blender Foundation", subs:"2.1M subscribers", views:"5.1M views", age:"1 year ago", dur:"7:44", cat:"Film & Animation", src:"https://archive.org/download/spring_blenderopenmovie/Spring%20-%20Blender%20Open%20Movie%20-%20YouTube.mp4", thumb:thumb("spring"), likes:68000, desc:"A shepherd girl and her dog face ancient spirits to continue the cycle of life."},
  {id:"agent327", title:"Agent 327 — Operation Barbershop", channel:"Blender Foundation", subs:"2.1M subscribers", views:"4.7M views", age:"3 years ago", dur:"3:51", cat:"Comedy", src:"https://archive.org/download/agent327operationbarbershop/agent327.mp4", thumb:thumb("agent327"), likes:59000, desc:"Agent 327 investigates a barbershop that is not what it seems."},
  {id:"charge", title:"Charge — Blender Open Movie", channel:"Blender Foundation", subs:"2.1M subscribers", views:"1.9M views", age:"8 months ago", dur:"4:22", cat:"Film & Animation", src:"https://archive.org/download/charge_202601/Charge.mp4", thumb:thumb("charge"), likes:31000, desc:"In a dystopian world, an old man struggles to keep his electric vehicle running."},
  {id:"caminandes", title:"Caminandes 2 — Gran Dillama", channel:"Blender Foundation", subs:"2.1M subscribers", views:"2.6M views", age:"4 years ago", dur:"2:26", cat:"Comedy", src:"https://archive.org/download/Caminandes2GranDillama/02_gran_dillama_1080p.mp4", thumb:thumb("caminandes"), likes:42000, desc:"Koro the llama just wants to cross the road. The armadillo has other plans."},
  {id:"flower", title:"Flower — CC0 Clip", channel:"MDN", subs:"120K subscribers", views:"840K views", age:"6 months ago", dur:"—", cat:"Nature", src:"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", thumb:thumb("flower"), likes:12000, desc:"A short CC0 clip of a flower, straight from MDN's media examples."},
];

let commentsByVideo = {
  bbb: [{user:"maya", text:"I can't believe this was made in 2008 and still looks this good."},{user:"leo", text:"The squirrel scene lives in my head rent-free."}],
  sintel: [{user:"ana", text:"That ending still hurts. Every single time."}],
};
let liked = new Set(), subscribed = new Set(), saved = new Set();
let myUploads = [];
let currentVideo = null, currentFilter = "All", currentSearch = "";

const cats = ["All","Film & Animation","Comedy","Nature"];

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
