const toggle=document.querySelector(".menu-toggle");const nav=document.querySelector(".nav");if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");}));}
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
const poemText="क्या खूब होगी वो स्त्री,\nजिसने अपना सब कुछ छोड़ तुझे चुना होगा।\n\nअपने ख़्वाब छोड़,\nतेरे संग नया ख़्वाब बुना होगा।\n\nउसने तेरे घर को सुंदरता से सँवारा होगा,\nऔर तेरे हर कठिन समय में साथ निभाया होगा।\n\nत्याग की पराकाष्ठा है वो,\nउस पर ये सवाल करने का तुझे अधिकार नहीं।\n\nईश्वर भी जिसके समक्ष नतमस्तक हो,\nवो देवी है—वो केवल नारी नहीं, सच कहें तो जीवन है।";
const share=document.getElementById("share-poem");if(share)share.addEventListener("click",async()=>{if(navigator.share){try{await navigator.share({title:"क्या खूब होगी वो स्त्री — Rohan Pratihast",text:poemText,url:location.href});}catch(e){}}else{await navigator.clipboard.writeText(poemText+"\\n\\n"+location.href);share.textContent="Copied to clipboard";}});
const copy=document.getElementById("copy-poem");if(copy)copy.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(poemText);copy.textContent="Copied!";}catch(e){copy.textContent="Select and copy the poem";}});


// Poems page: robust Hindi + English live search and category filters
const searchInput = document.getElementById("poem-search");
const clearSearch = document.getElementById("clear-search");
const filterButtons = [...document.querySelectorAll(".filter-btn")];
const poemSections = [...document.querySelectorAll(".poem-list-section")];
const resultMessage = document.getElementById("search-results");
const noPoems = document.getElementById("no-poems");

if (searchInput && poemSections.length) {
  let activeFilter = "all";

  // Normalize case, punctuation and spacing while preserving Devanagari characters.
  const normalize = value => String(value || "")
    .toLocaleLowerCase()
    .normalize("NFKC")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

  const updatePoems = () => {
    const query = normalize(searchInput.value);
    const terms = query ? query.split(/\s+/u).filter(Boolean) : [];
    let visibleCount = 0;

    poemSections.forEach(section => {
      const cards = [...section.querySelectorAll(".poem-list-card")];
      let sectionHasVisibleCard = false;

      cards.forEach(card => {
        const categories = (card.dataset.category || "").split(/\s+/u);
        const searchable = normalize([
          card.dataset.search || "",
          card.textContent || "",
          card.querySelector("a[href]")?.getAttribute("href") || ""
        ].join(" "));

        // All entered words must be present; their order does not matter.
        const matchesSearch = terms.length === 0 || terms.every(term => searchable.includes(term));
        const matchesCategory = activeFilter === "all" || categories.includes(activeFilter);
        const visible = matchesSearch && matchesCategory;

        card.hidden = !visible;
        if (visible) {
          sectionHasVisibleCard = true;
          visibleCount++;
        }
      });

      section.hidden = !sectionHasVisibleCard;
    });

    if (noPoems) noPoems.hidden = visibleCount !== 0;
    if (resultMessage) {
      resultMessage.textContent = query || activeFilter !== "all"
        ? visibleCount + " कविता मिलीं"
        : "";
    }
    if (clearSearch) clearSearch.hidden = !searchInput.value;
  };

  searchInput.addEventListener("input", updatePoems);
  if (clearSearch) {
    clearSearch.addEventListener("click", () => {
      searchInput.value = "";
      searchInput.focus();
      updatePoems();
    });
  }

  filterButtons.forEach(button => button.addEventListener("click", () => {
    activeFilter = button.dataset.filter || "all";
    filterButtons.forEach(item => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    updatePoems();
  }));

  filterButtons.forEach(button => {
    button.setAttribute("aria-pressed", String(button.classList.contains("active")));
  });
  updatePoems();
}
