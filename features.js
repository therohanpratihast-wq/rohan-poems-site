/* Reader features: local-only favourites, safe text rendering, and downloadable poem cards. */
(() => {
  "use strict";
  const poems = [
    {id:"woman",title:"क्या खूब होगी वो स्त्री",category:"नारी · जीवन",excerpt:"जिसने अपना सब कुछ छोड़ तुझे चुना होगा...",href:"poem-woman.html",text:"क्या खूब होगी वो स्त्री,\nजिसने अपना सब कुछ छोड़ तुझे चुना होगा।\n\nअपने ख़्वाब छोड़,\nतेरे संग नया ख़्वाब बुना होगा।\n\nउसने तेरे घर को सुंदरता से सँवारा होगा,\nऔर तेरे हर कठिन समय में साथ निभाया होगा।\n\nत्याग की पराकाष्ठा है वो,\nउस पर ये सवाल करने का तुझे अधिकार नहीं।\n\nईश्वर भी जिसके समक्ष नतमस्तक हो,\nवो देवी है—वो केवल नारी नहीं, सच कहें तो जीवन है।"},
    {id:"nastik",title:"नास्तिक मैं",category:"विचार · जीवन",excerpt:"नास्तिक मैं, खुदा की बातें करता हूं...",href:"poem-nastik.html",text:"नास्तिक मैं, खुदा की बातें करता हूं,\nतितलियाँ जीतने को, फूलों की बातें करता हूं,\n\nजब अपनी मनवानी हो, आँखों में पानी रखता हूं,\nजब तक ध्येय पूरा न हो, वफ़ा की बातें करता हूं,\n\nमतलबी दुनिया है, मैं भी मतलब से चलता हूं,\nयारों की महफ़िल में भी खंजर रखता हूं,\n\nनास्तिक मैं, खुदा की बातें करता हूं।।"}
  ];
  const storageKey="rohan-poetry-favourites-v1";
  const getSaved=()=>{try{const value=JSON.parse(localStorage.getItem(storageKey)||"[]");return Array.isArray(value)?value.filter(id=>poems.some(p=>p.id===id)):[];}catch(_){return[];}};
  const setSaved=value=>{try{localStorage.setItem(storageKey,JSON.stringify(value));}catch(_){}};
  const saved=getSaved();
  const getPoem=id=>poems.find(p=>p.id===id);
  const canvasCard=(poem)=>{
    const canvas=document.createElement("canvas");canvas.width=1080;canvas.height=1350;
    const ctx=canvas.getContext("2d");if(!ctx)return;
    ctx.fillStyle="#f7f0e6";ctx.fillRect(0,0,1080,1350);
    ctx.strokeStyle="#a48755";ctx.lineWidth=3;ctx.strokeRect(55,55,970,1240);
    ctx.fillStyle="#8a744b";ctx.font="28px sans-serif";ctx.fillText("ROHAN PRATIHAST  ·  POETRY",100,145);
    ctx.fillStyle="#343632";ctx.font="bold 54px serif";wrapText(ctx,poem.title,100,270,880,76);
    ctx.fillStyle="#64585a";ctx.font="36px serif";
    const lines=poem.text.split("\n").slice(0,8);let y=480;
    lines.forEach(line=>{if(line){wrapText(ctx,line,100,y,880,52);y+=64;}else{y+=26;}});
    ctx.fillStyle="#8a744b";ctx.font="26px sans-serif";ctx.fillText("Read · Feel · Reflect",100,1210);
    canvas.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=poem.id+"-poetry-card.png";document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);},"image/png");
  };
  function wrapText(ctx,text,x,y,maxWidth,lineHeight){const words=String(text).split(/\s+/);let line="";for(const word of words){const test=line?line+" "+word:word;if(ctx.measureText(test).width>maxWidth&&line){ctx.fillText(line,x,y);line=word;y+=lineHeight;}else line=test;}if(line)ctx.fillText(line,x,y);}
  const renderSaved=()=>{
    const list=document.getElementById("saved-poems-list"),count=document.getElementById("saved-count");if(!list)return;
    const current=getSaved();if(count)count.textContent=current.length+" saved";list.replaceChildren();
    if(!current.length){const p=document.createElement("p");p.className="muted";p.textContent="किसी कविता पर ♥ दबाएँ, वह यहाँ दिखेगी।";list.append(p);return;}
    current.map(getPoem).filter(Boolean).forEach(poem=>{const a=document.createElement("a");a.href=poem.href;a.textContent=poem.title+" ↗";list.append(a);});
  };
  document.querySelectorAll(".poem-list-card").forEach(card=>{
    const href=card.querySelector('a[href^="poem-"]')?.getAttribute("href");
    const poem=poems.find(p=>p.href===href);if(!poem)return;
    const actions=document.createElement("div");actions.className="poem-card-actions";
    const fav=document.createElement("button");fav.type="button";fav.className="mini-action favourite-toggle";fav.dataset.poem=poem.id;fav.setAttribute("aria-label","Save "+poem.title);fav.textContent=getSaved().includes(poem.id)?"♥ Saved":"♡ Save";
    fav.addEventListener("click",()=>{const current=getSaved();const next=current.includes(poem.id)?current.filter(id=>id!==poem.id):[...current,poem.id];setSaved(next);fav.textContent=next.includes(poem.id)?"♥ Saved":"♡ Save";renderSaved();});
    const share=document.createElement("button");share.type="button";share.className="mini-action";share.textContent="Share card";share.addEventListener("click",()=>canvasCard(poem));
    actions.append(fav,share);card.append(actions);
  });
  document.querySelectorAll(".poem-reading").forEach(article=>{
    const title=article.querySelector("h1")?.textContent?.trim();const poem=poems.find(p=>p.title===title);if(!poem)return;
    const row=article.querySelector(".share-row");if(!row)return;
    const fav=document.createElement("button");fav.type="button";fav.className="button button-outline";fav.textContent=getSaved().includes(poem.id)?"♥ Saved":"♡ Save poem";
    fav.addEventListener("click",()=>{const current=getSaved();const next=current.includes(poem.id)?current.filter(id=>id!==poem.id):[...current,poem.id];setSaved(next);fav.textContent=next.includes(poem.id)?"♥ Saved":"♡ Save poem";});
    const card=document.createElement("button");card.type="button";card.className="button button-outline";card.textContent="Download poetry card";card.addEventListener("click",()=>canvasCard(poem));row.append(fav,card);
  });
  document.querySelectorAll(".mood-btn").forEach(button=>button.addEventListener("click",()=>{
    const filter=button.dataset.mood||"all";const target=document.querySelector('.filter-btn[data-filter="'+filter+'"]');if(target)target.click();
    document.querySelectorAll(".mood-btn").forEach(item=>item.classList.toggle("active",item===button));
  }));
  const dailyTitle=document.getElementById("daily-title");
  if(dailyTitle){
    const day=Math.floor(Date.now()/86400000);const poem=poems[day%poems.length];
    dailyTitle.textContent=poem.title;
    document.getElementById("daily-category").textContent=poem.category;
    document.getElementById("daily-excerpt").textContent=poem.excerpt;
    document.getElementById("daily-link").href=poem.href;
    const date=document.getElementById("daily-date");if(date)date.textContent=new Intl.DateTimeFormat("hi-IN",{day:"numeric",month:"long"}).format(new Date());
    const share=document.getElementById("daily-share");if(share)share.addEventListener("click",()=>canvasCard(poem));
  }
  renderSaved();
})();
