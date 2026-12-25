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


/* Editorial features: quote, recommendations, timeline hooks, book reader and opt-in ambience. */
(() => {
  "use strict";
  const bookPoems = [
    {title:"क्या खूब होगी वो स्त्री",category:"नारी · जीवन",href:"poem-woman.html",body:["क्या खूब होगी वो स्त्री,\nजिसने अपना सब कुछ छोड़ तुझे चुना होगा।","अपने ख़्वाब छोड़,\nतेरे संग नया ख़्वाब बुना होगा।","उसने तेरे घर को सुंदरता से सँवारा होगा,\nऔर तेरे हर कठिन समय में साथ निभाया होगा।","त्याग की पराकाष्ठा है वो,\nउस पर ये सवाल करने का तुझे अधिकार नहीं।","ईश्वर भी जिसके समक्ष नतमस्तक हो,\nवो देवी है—वो केवल नारी नहीं, सच कहें तो जीवन है।"]},
    {title:"नास्तिक मैं",category:"विचार · जीवन",href:"poem-nastik.html",body:["नास्तिक मैं, खुदा की बातें करता हूं,\nतितलियाँ जीतने को, फूलों की बातें करता हूं,","जब अपनी मनवानी हो, आँखों में पानी रखता हूं,\nजब तक ध्येय पूरा न हो, वफ़ा की बातें करता हूं,","मतलबी दुनिया है, मैं भी मतलब से चलता हूं,\nयारों की महफ़िल में भी खंजर रखता हूं,","नास्तिक मैं, खुदा की बातें करता हूं।।"]}
  ];

  const quotes = [
    {text:"वो देवी है—वो केवल नारी नहीं, सच कहें तो जीवन है।",source:"क्या खूब होगी वो स्त्री",href:"poem-woman.html"},
    {text:"नास्तिक मैं, खुदा की बातें करता हूं।",source:"नास्तिक मैं",href:"poem-nastik.html"},
    {text:"तितलियाँ जीतने को, फूलों की बातें करता हूं।",source:"नास्तिक मैं",href:"poem-nastik.html"},
    {text:"अपने ख़्वाब छोड़, तेरे संग नया ख़्वाब बुना होगा।",source:"क्या खूब होगी वो स्त्री",href:"poem-woman.html"}
  ];
  const quoteText=document.getElementById("quote-of-day-text");
  if(quoteText){
    const now=new Date();
    const start=new Date(now.getFullYear(),0,0);
    const day=Math.floor((now-start)/86400000);
    const quote=quotes[day%quotes.length];
    quoteText.textContent="“"+quote.text+"”";
    const source=document.getElementById("quote-of-day-source");
    if(source)source.textContent="— "+quote.source;
    const link=document.getElementById("quote-of-day-link");
    if(link)link.href=quote.href;
    const date=document.getElementById("quote-of-day-date");
    if(date)date.textContent=new Intl.DateTimeFormat("hi-IN",{day:"numeric",month:"long"}).format(now);
  }

  const bookRoot=document.getElementById("digital-book");
  if(bookRoot){
    let page=0;
    const title=bookRoot.querySelector("[data-book-title]");
    const category=bookRoot.querySelector("[data-book-category]");
    const body=bookRoot.querySelector("[data-book-body]");
    const count=bookRoot.querySelector("[data-book-count]");
    const previous=bookRoot.querySelector("[data-book-prev]");
    const next=bookRoot.querySelector("[data-book-next]");
    const render=()=>{
      const poem=bookPoems[page];
      if(title)title.textContent=poem.title;
      if(category)category.textContent=poem.category;
      if(body){body.replaceChildren();poem.body.forEach(paragraph=>{const p=document.createElement("p");p.className="hindi";p.textContent=paragraph;body.append(p);});}
      if(count)count.textContent=(page+1)+" / "+bookPoems.length;
      if(previous)previous.disabled=page===0;
      if(next)next.disabled=page===bookPoems.length-1;
      const open=bookRoot.querySelector("[data-book-open]");
      if(open)open.href=poem.href;
    };
    if(previous)previous.addEventListener("click",()=>{if(page>0){page--;render();}});
    if(next)next.addEventListener("click",()=>{if(page<bookPoems.length-1){page++;render();}});
    render();
  }

  document.querySelectorAll(".poem-reading").forEach(article=>{
    const current=article.querySelector("h1")?.textContent?.trim();
    const other=bookPoems.find(poem=>poem.title!==current);
    if(!other||article.querySelector(".related-poems"))return;
    const section=document.createElement("section");
    section.className="related-poems";
    const eyebrow=document.createElement("span");eyebrow.className="section-kicker";eyebrow.textContent="Continue reading";
    const heading=document.createElement("h2");heading.textContent="You may also like";
    const link=document.createElement("a");link.className="related-poem-link";link.href=other.href;
    const name=document.createElement("strong");name.textContent=other.title;
    const detail=document.createElement("span");detail.textContent=other.category+" · Read poem ↗";
    link.append(name,detail);section.append(eyebrow,heading,link);
    article.parentElement.append(section);
  });

  /* A small, opt-in synthesized rain-like ambience. No external audio or network request. */
  if(!document.getElementById("ambient-toggle")){
    const control=document.createElement("button");
    control.id="ambient-toggle";control.type="button";control.className="ambient-toggle";
    control.setAttribute("aria-pressed","false");control.textContent="♫ Ambient sound: off";
    control.setAttribute("aria-label","Toggle optional ambient reading sound");
    document.body.append(control);
    let audioContext=null,source=null,gain=null,filter=null;
    const stop=async()=>{
      if(source){try{source.stop();}catch(_){}source.disconnect();source=null;}
      if(audioContext){try{await audioContext.close();}catch(_){}audioContext=null;}
      control.textContent="♫ Ambient sound: off";control.setAttribute("aria-pressed","false");
    };
    control.addEventListener("click",async()=>{
      if(audioContext){await stop();return;}
      const AudioContextClass=window.AudioContext||window.webkitAudioContext;
      if(!AudioContextClass){control.textContent="Audio unavailable";return;}
      try{
        audioContext=new AudioContextClass();
        if(audioContext.state==="suspended")await audioContext.resume();
        const buffer=audioContext.createBuffer(1,audioContext.sampleRate*2,audioContext.sampleRate);
        const data=buffer.getChannelData(0);
        let previous=0;
        for(let i=0;i<data.length;i++){const white=Math.random()*2-1;previous=(previous+0.025*white)/1.025;data[i]=previous*3.5;}
        source=audioContext.createBufferSource();source.buffer=buffer;source.loop=true;
        filter=audioContext.createBiquadFilter();filter.type="lowpass";filter.frequency.value=520;
        gain=audioContext.createGain();gain.gain.value=0.018;
        source.connect(filter);filter.connect(gain);gain.connect(audioContext.destination);source.start();
        control.textContent="♫ Ambient sound: on";control.setAttribute("aria-pressed","true");
      }catch(_){await stop();control.textContent="Audio unavailable";}
    });
    document.addEventListener("visibilitychange",()=>{if(document.hidden&&audioContext)stop();});
    window.addEventListener("pagehide",()=>{if(audioContext)stop();},{once:true});
  }
})();
