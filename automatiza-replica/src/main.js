const yearEl = document.getElementById("year");
if(yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile toggle
const mobileToggle = document.getElementById("mobileToggle");
const nav = document.querySelector("nav");
mobileToggle && mobileToggle.addEventListener("click", ()=>{
  if(nav.style.display === "block") nav.style.display = "";
  else nav.style.display = "block";
});

// Chat button scroll to contato
const chatBtn = document.getElementById("chatBtn");
chatBtn && chatBtn.addEventListener("click", ()=>{
  const contato = document.getElementById("contato");
  if(contato) window.scrollTo({ top: contato.offsetTop - 80, behavior: "smooth" });
});

// Smooth anchor scroll
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener("click", (e)=>{
    const href = a.getAttribute("href");
    if(href.length > 1){
      e.preventDefault();
      const t = document.querySelector(href);
      if(t) window.scrollTo({ top: t.offsetTop - 80, behavior: "smooth" });
    }
  });
});


