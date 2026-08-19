
document.addEventListener("DOMContentLoaded",()=>{
  const menu=document.querySelector(".menu-btn");
  const links=document.querySelector(".nav-links");
  if(menu) menu.addEventListener("click",()=>links.classList.toggle("open"));

  document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",()=>links?.classList.remove("open")));

  const observer=new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("show")});
  },{threshold:.12});
  document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

  document.querySelectorAll("[data-count]").forEach(el=>{
    const target=+el.dataset.count; let start=0;
    const step=Math.max(1,Math.ceil(target/55));
    const run=()=>{start+=step;if(start>=target){el.textContent=target+"+";return}el.textContent=start+"+";requestAnimationFrame(run)};
    run();
  });

  const top=document.querySelector(".back-top");
  window.addEventListener("scroll",()=>top?.classList.toggle("show",scrollY>500));
  top?.addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));

  const form=document.querySelector("#orderForm");
  const notice=document.querySelector(".notice");
  form?.addEventListener("submit",e=>{
    e.preventDefault();
    if(!form.checkValidity()){form.reportValidity();return}
    notice.style.display="block";
    notice.textContent="Thank you! Your request has been received. We will contact you shortly.";
    form.reset();
  });

  document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
});
