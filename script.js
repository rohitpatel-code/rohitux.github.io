const root=document.documentElement;
const themeButton=document.querySelector('.theme-toggle');
const savedTheme=localStorage.getItem('rohit-theme');
if(savedTheme) root.dataset.theme=savedTheme;
themeButton.addEventListener('click',()=>{const next=root.dataset.theme==='light'?'dark':'light';root.dataset.theme=next;localStorage.setItem('rohit-theme',next);themeButton.querySelector('.theme-icon').textContent=next==='light'?'☾':'☼';});
if(root.dataset.theme==='light') themeButton.querySelector('.theme-icon').textContent='☾';

const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));

const progress=document.querySelector('.scroll-progress');
window.addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?(window.scrollY/max)*100:0)+'%';},{passive:true});

const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.section-kicker,.section-heading,.about-text,.principles,.service-item,.toolkit,.project-card,.timeline-item,.resume-card,.contact h2,.contact-email').forEach(el=>{el.classList.add('reveal');observer.observe(el);});

const glow=document.querySelector('.cursor-glow');
if(matchMedia('(pointer:fine)').matches){window.addEventListener('mousemove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';},{passive:true});}else{glow.remove();}

const lightbox=document.querySelector('.lightbox');
const lightboxImage=lightbox.querySelector('img');
document.querySelectorAll('.project-card').forEach(card=>card.querySelector('.project-image').addEventListener('click',()=>{lightboxImage.src=card.dataset.image;lightboxImage.alt=card.querySelector('img').alt;lightbox.classList.add('open');document.body.style.overflow='hidden';}));
function closeLightbox(){lightbox.classList.remove('open');document.body.style.overflow='';}
lightbox.querySelector('.lightbox-close').addEventListener('click',closeLightbox);
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox();});
document.getElementById('year').textContent=new Date().getFullYear();
