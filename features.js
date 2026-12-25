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
    const W=canvas.width,H=canvas.height;
    // Layered illustrated midnight sky: generated locally, no remote images or requests.
    const sky=ctx.createLinearGradient(0,0,W,H);
    sky.addColorStop(0,"#080f20");sky.addColorStop(.52,"#172943");sky.addColorStop(1,"#513d3a");
    ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
    const glow=ctx.createRadialGradient(790,350,20,790,350,620);
    glow.addColorStop(0,"rgba(222,177,111,.32)");glow.addColorStop(1,"rgba(222,177,111,0)");
    ctx.fillStyle=glow;ctx.fillRect(0,0,W,H);
    // Stars
    let seed=poem.id==="woman"?29:73;
    const random=()=>{seed=(seed*9301+49297)%233280;return seed/233280;};
    for(let i=0;i<105;i++){
      const x=65+random()*950,y=65+random()*760,r=1+random()*2.1;
      ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);
      ctx.fillStyle="rgba(255,235,197,"+(.25+random()*.6)+")";ctx.fill();
    }
    // Crescent moon
    ctx.save();ctx.shadowColor="rgba(244,210,157,.55)";ctx.shadowBlur=35;
    ctx.beginPath();ctx.arc(835,270,76,0,Math.PI*2);ctx.fillStyle="#f0d8ad";ctx.fill();
    ctx.globalCompositeOperation="destination-out";
    ctx.beginPath();ctx.arc(870,238,70,0,Math.PI*2);ctx.fill();ctx.restore();
    // Distant layered mountain silhouettes
    const mountain=(y,color,shift)=>{
      ctx.beginPath();ctx.moveTo(0,H);ctx.lineTo(0,y+110);
      for(let x=0;x<=W;x+=90)ctx.lineTo(x,y+Math.sin((x+shift)/115)*46+Math.cos((x+shift)/67)*22);
      ctx.lineTo(W,H);ctx.closePath();ctx.fillStyle=color;ctx.fill();
    };
    mountain(770,"#101c2a",0);mountain(845,"#0b1522",60);
    const fade=ctx.createLinearGradient(0,650,0,1130);
    fade.addColorStop(0,"rgba(7,14,27,0)");fade.addColorStop(.35,"rgba(7,14,27,.72)");fade.addColorStop(1,"rgba(7,14,27,.97)");
    ctx.fillStyle=fade;ctx.fillRect(0,650,W,480);
    // Elegant double frame and corner details
    ctx.strokeStyle="rgba(224,190,137,.85)";ctx.lineWidth=2;ctx.strokeRect(42,42,W-84,H-84);
    ctx.strokeStyle="rgba(224,190,137,.32)";ctx.lineWidth=1;ctx.strokeRect(56,56,W-112,H-112);
    ctx.fillStyle="#e7c99a";ctx.textAlign="center";
    ctx.font="600 22px 'DM Sans',sans-serif";ctx.letterSpacing="5px";
    ctx.fillText("ROHAN PRATIHAST",W/2,130);
    ctx.font="16px 'DM Sans',sans-serif";ctx.letterSpacing="4px";
    ctx.fillStyle="rgba(239,220,188,.75)";ctx.fillText("POETRY  •  READ · FEEL · REFLECT",W/2,168);
    // Title wraps safely into available space.
    ctx.textAlign="center";ctx.fillStyle="#f5e6cc";ctx.letterSpacing="0px";
    let titleSize=58;let titleLines=[];
    const makeLines=(text,font,maxWidth)=>{
      ctx.font=font;const result=[];let line="";
      String(text).split(/\s+/).forEach(word=>{
        const test=line?line+" "+word:word;
        if(line&&ctx.measureText(test).width>maxWidth){result.push(line);line=word;}else line=test;
      });if(line)result.push(line);return result;
    };
    do{titleLines=makeLines(poem.title,"600 "+titleSize+"px 'Noto Serif Devanagari',serif",820);if(titleLines.length>2)titleSize-=3;}while(titleLines.length>2&&titleSize>36);
    ctx.font="600 "+titleSize+"px 'Noto Serif Devanagari',serif";
    let titleY=300;titleLines.forEach(line=>{ctx.fillText(line,W/2,titleY);titleY+=titleSize*1.45;});
    ctx.fillStyle="#dfbd87";ctx.font="18px 'DM Sans',sans-serif";ctx.letterSpacing="3px";
    ctx.fillText(String(poem.category||"HINDI POETRY").toUpperCase(),W/2,titleY+12);
    // Full poem, automatically wrapped and scaled to fit the available composition.
    const raw=String(poem.text||"").split("\n");
    let fontSize=34,blocks=[],lineHeight=48,totalHeight=0;
    const build=()=>{
      ctx.font=fontSize+"px 'Noto Serif Devanagari',serif";
      blocks=[];totalHeight=0;
      raw.forEach(paragraph=>{
        if(!paragraph.trim()){totalHeight+=fontSize*.55;blocks.push({gap:true});return;}
        const lines=makeLines(paragraph,""+fontSize+"px 'Noto Serif Devanagari',serif",850);
        blocks.push({lines});totalHeight+=lines.length*lineHeight+fontSize*.48;
      });
    };
    do{lineHeight=fontSize*1.58;build();if(totalHeight>670)fontSize-=2;}while(totalHeight>670&&fontSize>22);
    let y=Math.max(titleY+100,520)+(Math.max(0,700-totalHeight)/2);
    ctx.fillStyle="#fff8ed";ctx.font=fontSize+"px 'Noto Serif Devanagari',serif";
    ctx.shadowColor="rgba(0,0,0,.35)";ctx.shadowBlur=5;
    blocks.forEach(block=>{
      if(block.gap){y+=fontSize*.55;return;}
      block.lines.forEach(line=>{ctx.fillText(line,W/2,y);y+=lineHeight;});
      y+=fontSize*.48;
    });
    ctx.shadowBlur=0;
    ctx.fillStyle="rgba(231,201,154,.9)";ctx.fillRect(W/2-42,1182,84,2);
    ctx.fillStyle="#e7c99a";ctx.font="19px 'DM Sans',sans-serif";ctx.letterSpacing="3px";
    ctx.fillText("WORDS THAT STAY",W/2,1230);
    ctx.fillStyle="rgba(245,230,204,.65)";ctx.font="15px 'DM Sans',sans-serif";ctx.letterSpacing="1px";
    ctx.fillText("rohanpratihast.github.io/rohan-poems-site",W/2,1265);
    canvas.toBlob(blob=>{
      if(!blob)return;
      const url=URL.createObjectURL(blob);const a=document.createElement("a");
      a.href=url;a.download=poem.id+"-cinematic-poetry-card.png";
      document.body.appendChild(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),1500);
    },"image/png");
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

    // Reader comments live in a GitHub issue thread; no third-party script or user data collection on the site.
    if(!article.parentElement.querySelector(".reader-comments")){
      const comments=document.createElement("section");
      comments.className="reader-comments";
      const label=document.createElement("span");label.className="section-kicker";label.textContent="Readers’ corner";
      const commentTitle=document.createElement("h2");commentTitle.textContent="Share your thoughts";
      const note=document.createElement("p");note.textContent="इस कविता पर अपनी राय, पसंदीदा पंक्ति या सुझाव साझा करें। सम्मानजनक भाषा रखें और निजी जानकारी पोस्ट न करें।";
      const actions=document.createElement("div");actions.className="reader-comment-actions";
      const add=document.createElement("a");add.className="button button-maroon";add.href="https://github.com/therohanpratihast-wq/rohan-poems-site/issues/1";add.target="_blank";add.rel="noopener noreferrer";add.textContent="Write a comment ↗";
      const view=document.createElement("a");view.className="reader-comments-link";view.href="https://github.com/therohanpratihast-wq/rohan-poems-site/issues/1";view.target="_blank";view.rel="noopener noreferrer";view.textContent="Read all reader comments";
      actions.append(add,view);comments.append(label,commentTitle,note,actions);
      article.parentElement.append(comments);
    }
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
