import { useState, useEffect, useRef } from "react";
import profilePic from './assets/images/profile.jpeg';

const G = `
  @import url('https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=Rajdhani:wght@300;400;500;600;700&family=Share+Tech+Mono&display=swap');

  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
  :root{
    --black:#080808;
    --black2:#111111;
    --black3:#1a1a1a;
    --red:#D62828;
    --red2:#ff3333;
    --red-dim:#4a0a0a;
    --yellow:#FFD600;
    --yellow2:#ffe033;
    --yellow-dim:#3a2e00;
    --white:#f5f5f5;
    --gray:#888;
    --border-r:rgba(214,40,40,0.25);
    --border-y:rgba(255,214,0,0.25);
  }
  html{scroll-behavior:smooth;}
  body{background:var(--black);color:var(--white);font-family:'Rajdhani',sans-serif;overflow-x:hidden;cursor:none;}

  /* CURSOR */
  .cursor{position:fixed;pointer-events:none;z-index:9999;mix-blend-mode:difference;}
  .cursor-dot{width:8px;height:8px;background:var(--yellow);border-radius:50%;transform:translate(-50%,-50%);}
  .cursor-ring{width:36px;height:36px;border:1.5px solid var(--red);border-radius:50%;transform:translate(-50%,-50%);transition:transform 0.1s ease,width 0.2s,height 0.2s;}

  /* CANVAS */
  #bg-canvas{position:fixed;inset:0;z-index:0;pointer-events:none;}

  /* NAV */
  nav{
    position:fixed;top:0;left:0;right:0;z-index:100;
    display:flex;align-items:center;justify-content:space-between;
    padding:0 3rem;height:70px;
    background:rgba(8,8,8,0.92);backdrop-filter:blur(20px);
    border-bottom:1px solid var(--border-r);
  }
  .nav-logo{
    font-family:'Black Han Sans',sans-serif;
    font-size:1.1rem;letter-spacing:0.1em;
    background:linear-gradient(90deg,var(--red),var(--yellow));
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;
    text-transform:uppercase;
  }
  .nav-links{display:flex;gap:0.5rem;}
  .nav-btn{
    font-family:'Share Tech Mono',monospace;
    font-size:0.62rem;letter-spacing:0.15em;text-transform:uppercase;
    padding:0.45rem 1.1rem;
    border:1px solid transparent;
    background:transparent;color:var(--gray);
    cursor:none;transition:all 0.2s;
  }
  .nav-btn:hover,.nav-btn.active{
    border-color:var(--red);color:var(--yellow);
    background:rgba(214,40,40,0.08);
  }
  .nav-btn.active{border-color:var(--yellow);background:rgba(255,214,0,0.06);}

  /* PAGE WRAPPER */
  .page{position:relative;z-index:1;min-height:100vh;padding-top:70px;}

  /* ══════════════════════════════
     HOME PAGE
  ══════════════════════════════ */
  .home{
    min-height:100vh;display:flex;align-items:center;
    padding:70px 3rem 3rem;position:relative;overflow:hidden;
  }
  .home-inner{max-width:1200px;margin:0 auto;width:100%;display:grid;grid-template-columns:1fr 420px;gap:4rem;align-items:center;}

  /* PROFILE RECT */
  .profile-wrap{position:relative;}
  .profile-rect{
    width:100%;height:520px;
    border:2px solid var(--red-dim);
    overflow:hidden;position:relative;cursor:none;
    transition:border-color 0.4s,box-shadow 0.4s;
    clip-path:polygon(0 0,calc(100% - 20px) 0,100% 20px,100% 100%,20px 100%,0 calc(100% - 20px));
  }
  .profile-rect:hover{
    border-color:var(--yellow);
    box-shadow:0 0 30px rgba(255,214,0,0.3),0 0 80px rgba(255,214,0,0.1);
  }
  .profile-rect:hover .profile-overlay{opacity:1;}
  .profile-img{width:100%;height:100%;object-fit:cover;object-position:top;display:block;filter:contrast(1.05);}
  .profile-overlay{
    position:absolute;inset:0;
    background:linear-gradient(to top,rgba(214,40,40,0.4) 0%,transparent 50%);
    opacity:0;transition:opacity 0.4s;pointer-events:none;
  }
  .profile-empty{
    width:100%;height:100%;
    background:linear-gradient(160deg,var(--red-dim),var(--black));
    display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1rem;
    cursor:pointer;
  }
  .profile-empty span{font-family:'Share Tech Mono',monospace;font-size:0.6rem;letter-spacing:0.1em;color:var(--red2);opacity:0.7;text-align:center;padding:0 1.5rem;}
  .corner-tag{
    position:absolute;top:0;right:0;
    background:var(--red);color:var(--black);
    font-family:'Share Tech Mono',monospace;
    font-size:0.5rem;letter-spacing:0.15em;text-transform:uppercase;
    padding:0.3rem 0.8rem;
  }
  .profile-badge{
    position:absolute;bottom:-1px;left:0;right:0;
    background:linear-gradient(90deg,var(--red),var(--yellow));
    padding:0.5rem 1.2rem;
    font-family:'Share Tech Mono',monospace;
    font-size:0.58rem;letter-spacing:0.15em;text-transform:uppercase;
    color:var(--black);font-weight:700;
    display:flex;align-items:center;justify-content:space-between;
  }
  .badge-dot{width:7px;height:7px;border-radius:50%;background:var(--black);animation:blink 1.5s ease-in-out infinite;}

  /* HERO TEXT */
  .hero-text{}
  .hero-tag{
    font-family:'Share Tech Mono',monospace;
    font-size:0.62rem;letter-spacing:0.2em;text-transform:uppercase;
    color:var(--red2);margin-bottom:1.5rem;
    display:flex;align-items:center;gap:1rem;
  }
  .hero-tag::before{content:'';display:block;width:3rem;height:1px;background:var(--red);}
  .hero-name{
    font-family:'Black Han Sans',sans-serif;
    font-size:clamp(2.5rem,5.5vw,4.5rem);
    line-height:1.0;color:var(--white);
    text-transform:uppercase;letter-spacing:0.02em;
    margin-bottom:0.8rem;
  }
  .hero-name .accent{
    display:block;
    background:linear-gradient(90deg,var(--red),var(--yellow));
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;
  }
  .hero-title{
    font-family:'Share Tech Mono',monospace;
    font-size:0.75rem;letter-spacing:0.15em;text-transform:uppercase;
    color:var(--yellow);margin-bottom:2rem;
    padding:0.5rem 1rem;
    border-left:3px solid var(--red);
    background:rgba(214,40,40,0.06);
  }
  .hero-bio{
    font-size:0.9rem;line-height:1.85;color:var(--gray);
    max-width:580px;margin-bottom:2.5rem;
    border-left:1px solid var(--border-r);padding-left:1.2rem;
  }
  .hero-stats{display:flex;gap:2.5rem;margin-bottom:2.5rem;}
  .stat{text-align:center;}
  .stat-num{
    font-family:'Black Han Sans',sans-serif;
    font-size:2rem;
    background:linear-gradient(135deg,var(--red),var(--yellow));
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;
  }
  .stat-label{font-family:'Share Tech Mono',monospace;font-size:0.55rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--gray);}
  .hero-btns{display:flex;gap:1rem;flex-wrap:wrap;}
  .btn-primary{
    display:inline-flex;align-items:center;gap:0.6rem;
    background:linear-gradient(90deg,var(--red),var(--red2));
    color:var(--white);padding:0.8rem 2rem;
    font-family:'Share Tech Mono',monospace;
    font-size:0.68rem;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;
    border:none;cursor:none;
    clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px));
    transition:all 0.25s;
  }
  .btn-primary:hover{background:linear-gradient(90deg,var(--yellow),var(--yellow2));color:var(--black);}
  .btn-outline{
    display:inline-flex;align-items:center;gap:0.6rem;
    background:transparent;color:var(--yellow);
    padding:0.8rem 2rem;
    font-family:'Share Tech Mono',monospace;
    font-size:0.68rem;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;
    border:1px solid var(--yellow);cursor:none;
    clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px));
    transition:all 0.25s;
  }
  .btn-outline:hover{background:var(--yellow);color:var(--black);}

  /* ══════════════════════════════
     ABOUT PAGE
  ══════════════════════════════ */
  .about{padding:100px 3rem 5rem;max-width:1200px;margin:0 auto;}
  .page-header{margin-bottom:4rem;}
  .page-num{font-family:'Share Tech Mono',monospace;font-size:0.6rem;letter-spacing:0.2em;color:var(--red2);}
  .page-title{
    font-family:'Black Han Sans',sans-serif;
    font-size:clamp(2.5rem,5vw,4rem);
    text-transform:uppercase;
    color:var(--white);line-height:1;
    margin:0.5rem 0;
  }
  .page-title span{
    background:linear-gradient(90deg,var(--red),var(--yellow));
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;
  }
  .page-line{height:2px;background:linear-gradient(90deg,var(--red),var(--yellow),transparent);margin-top:1rem;}

  .about-grid{display:grid;grid-template-columns:1fr 1fr;gap:3rem;margin-bottom:4rem;}
  .about-card{
    background:var(--black2);
    border:1px solid var(--border-r);
    padding:2.5rem;position:relative;overflow:hidden;
    clip-path:polygon(0 0,calc(100% - 15px) 0,100% 15px,100% 100%,0 100%);
    transition:border-color 0.3s,box-shadow 0.3s;
  }
  .about-card:hover{border-color:var(--yellow);box-shadow:0 0 30px rgba(255,214,0,0.08);}
  .about-card::before{
    content:'';position:absolute;top:0;left:0;right:0;height:2px;
    background:linear-gradient(90deg,var(--red),var(--yellow));
  }
  .card-title{
    font-family:'Black Han Sans',sans-serif;
    font-size:1.1rem;color:var(--yellow);
    text-transform:uppercase;letter-spacing:0.08em;
    margin-bottom:1.5rem;
  }
  .info-row{display:flex;justify-content:space-between;align-items:flex-start;padding:0.7rem 0;border-bottom:1px solid rgba(255,255,255,0.05);}
  .info-row:last-child{border-bottom:none;}
  .info-label{font-family:'Share Tech Mono',monospace;font-size:0.6rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--red2);}
  .info-value{font-size:0.82rem;color:var(--white);text-align:right;max-width:60%;}

  .skills-section{margin-bottom:4rem;}
  .skills-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem;}
  .skill-chip{
    background:var(--black3);
    border:1px solid var(--border-r);
    padding:1.2rem 1rem;text-align:center;
    transition:all 0.25s;cursor:none;
    position:relative;overflow:hidden;
  }
  .skill-chip::after{
    content:'';position:absolute;inset:0;
    background:linear-gradient(135deg,rgba(214,40,40,0.15),rgba(255,214,0,0.1));
    opacity:0;transition:opacity 0.25s;
  }
  .skill-chip:hover{border-color:var(--yellow);transform:translateY(-3px);}
  .skill-chip:hover::after{opacity:1;}
  .skill-icon{font-size:1.5rem;margin-bottom:0.5rem;}
  .skill-name{font-family:'Share Tech Mono',monospace;font-size:0.58rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--gray);}

  .langs-row{display:flex;gap:1.5rem;margin-top:2rem;}
  .lang-badge{
    padding:0.5rem 1.5rem;
    border:1px solid var(--border-y);
    font-family:'Share Tech Mono',monospace;
    font-size:0.62rem;letter-spacing:0.15em;text-transform:uppercase;
    color:var(--yellow);background:rgba(255,214,0,0.05);
  }

  /* ══════════════════════════════
     EXPERIENCE PAGE
  ══════════════════════════════ */
  .experience{padding:100px 3rem 5rem;max-width:1200px;margin:0 auto;}
  .exp-timeline{position:relative;padding-left:2rem;}
  .exp-timeline::before{
    content:'';position:absolute;left:0;top:0;bottom:0;
    width:2px;background:linear-gradient(to bottom,var(--red),var(--yellow),transparent);
  }
  .exp-item{
    position:relative;margin-bottom:4rem;
    padding-left:3rem;
  }
  .exp-dot{
    position:absolute;left:-2.45rem;top:0.3rem;
    width:14px;height:14px;border-radius:50%;
    background:var(--yellow);border:3px solid var(--black);
    box-shadow:0 0 16px rgba(255,214,0,0.6);
  }
  .exp-period{
    font-family:'Share Tech Mono',monospace;
    font-size:0.6rem;letter-spacing:0.2em;color:var(--red2);
    margin-bottom:0.8rem;text-transform:uppercase;
  }
  .exp-company{
    font-family:'Black Han Sans',sans-serif;
    font-size:clamp(1.5rem,3vw,2.5rem);
    text-transform:uppercase;color:var(--white);
    line-height:1;margin-bottom:0.5rem;
    letter-spacing:0.03em;
  }
  .exp-role{
    font-family:'Share Tech Mono',monospace;
    font-size:0.65rem;letter-spacing:0.15em;text-transform:uppercase;
    color:var(--yellow);margin-bottom:1.5rem;
    padding:0.4rem 1rem;
    background:rgba(255,214,0,0.08);
    border-left:3px solid var(--yellow);
    display:inline-block;
  }
  .exp-card{
    background:var(--black2);border:1px solid var(--border-r);
    padding:2rem;
    clip-path:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,0 100%);
    transition:border-color 0.3s;
  }
  .exp-card:hover{border-color:var(--red2);}
  .exp-list{list-style:none;}
  .exp-list li{
    font-size:0.82rem;line-height:1.85;color:var(--gray);
    padding-left:1.5rem;position:relative;margin-bottom:0.4rem;
  }
  .exp-list li::before{content:'▶';position:absolute;left:0;color:var(--red2);font-size:0.5rem;top:0.3rem;}
  .exp-link{
    display:inline-flex;align-items:center;gap:0.5rem;
    font-family:'Share Tech Mono',monospace;
    font-size:0.62rem;letter-spacing:0.1em;
    color:var(--yellow);text-decoration:none;
    margin-top:1.2rem;
    padding:0.4rem 0;
    border-bottom:1px solid rgba(255,214,0,0.3);
    transition:border-color 0.2s;
  }
  .exp-link:hover{border-color:var(--yellow);}

  /* ══════════════════════════════
     CONTACT PAGE
  ══════════════════════════════ */
  .contact{padding:100px 3rem 5rem;max-width:1200px;margin:0 auto;}
  .contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:3rem;}
  .contact-info{}
  .contact-intro{
    font-size:1rem;line-height:1.9;color:var(--gray);
    margin-bottom:3rem;max-width:480px;
  }
  .contact-items{display:flex;flex-direction:column;gap:1.2rem;}
  .contact-item{
    display:flex;align-items:flex-start;gap:1.2rem;
    padding:1.2rem;
    background:var(--black2);
    border:1px solid var(--border-r);
    transition:border-color 0.25s,transform 0.25s;
    clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,0 100%);
  }
  .contact-item:hover{border-color:var(--yellow);transform:translateX(4px);}
  .contact-ico{
    width:40px;height:40px;flex-shrink:0;
    background:linear-gradient(135deg,var(--red-dim),var(--yellow-dim));
    display:flex;align-items:center;justify-content:center;
    font-size:1.1rem;
  }
  .contact-label{font-family:'Share Tech Mono',monospace;font-size:0.55rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--red2);margin-bottom:0.3rem;}
  .contact-val{font-size:0.82rem;color:var(--white);}
  .contact-val a{color:var(--white);text-decoration:none;transition:color 0.2s;}
  .contact-val a:hover{color:var(--yellow);}

  .contact-cta{
    background:var(--black2);
    border:1px solid var(--border-y);
    padding:3rem;
    clip-path:polygon(0 0,calc(100% - 20px) 0,100% 20px,100% 100%,20px 100%,0 calc(100% - 20px));
    position:relative;overflow:hidden;
  }
  .contact-cta::before{
    content:'';position:absolute;top:0;left:0;right:0;height:3px;
    background:linear-gradient(90deg,var(--red),var(--yellow));
  }
  .cta-title{
    font-family:'Black Han Sans',sans-serif;
    font-size:2rem;text-transform:uppercase;
    color:var(--white);margin-bottom:1rem;line-height:1.1;
  }
  .cta-title span{
    background:linear-gradient(90deg,var(--red),var(--yellow));
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;
  }
  .cta-text{font-size:0.85rem;line-height:1.8;color:var(--gray);margin-bottom:2rem;}
  .cta-links{display:flex;flex-direction:column;gap:1rem;}
  .cta-link{
    display:flex;align-items:center;justify-content:space-between;
    padding:1rem 1.2rem;
    border:1px solid var(--border-r);
    color:var(--white);text-decoration:none;
    font-family:'Share Tech Mono',monospace;
    font-size:0.65rem;letter-spacing:0.1em;text-transform:uppercase;
    transition:all 0.25s;
    background:rgba(214,40,40,0.04);
  }
  .cta-link:hover{border-color:var(--yellow);background:rgba(255,214,0,0.06);color:var(--yellow);}

  /* FOOTER */
  .footer{
    position:relative;z-index:1;
    padding:2rem 3rem;
    border-top:1px solid var(--border-r);
    display:flex;justify-content:space-between;align-items:center;
  }
  .footer-brand{
    font-family:'Black Han Sans',sans-serif;
    font-size:0.9rem;
    background:linear-gradient(90deg,var(--red),var(--yellow));
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;
  }
  .footer-note{font-family:'Share Tech Mono',monospace;font-size:0.55rem;letter-spacing:0.1em;color:var(--gray);opacity:0.5;}

  /* ANIMATIONS */
  @keyframes blink{0%,100%{opacity:1;}50%{opacity:0.3;}}
  @keyframes fadeUp{from{opacity:0;transform:translateY(28px);}to{opacity:1;transform:translateY(0);}}
  @keyframes slideIn{from{opacity:0;transform:translateX(-20px);}to{opacity:1;transform:translateX(0);}}
  .fade-in{animation:fadeUp 0.7s ease both;}
  .slide-in{animation:slideIn 0.6s ease both;}
  .d1{animation-delay:0.1s;}.d2{animation-delay:0.25s;}.d3{animation-delay:0.4s;}.d4{animation-delay:0.55s;}.d5{animation-delay:0.7s;}

  /* SCROLLBAR */
  ::-webkit-scrollbar{width:4px;}
  ::-webkit-scrollbar-track{background:var(--black);}
  ::-webkit-scrollbar-thumb{background:var(--red);border-radius:2px;}

  /* RESPONSIVE */
  @media(max-width:960px){
    .home-inner,.about-grid,.contact-grid{grid-template-columns:1fr;}
    .profile-rect{height:340px;}
    .skills-grid{grid-template-columns:repeat(2,1fr);}
    nav{padding:0 1.5rem;}
    .about,.experience,.contact,.home{padding-left:1.5rem;padding-right:1.5rem;}
  }
  @media(max-width:600px){
    .skills-grid{grid-template-columns:repeat(2,1fr);}
    .hero-stats{gap:1.5rem;}
    .nav-links{gap:0;}
    .nav-btn{padding:0.4rem 0.6rem;font-size:0.55rem;}
    .refs-grid{grid-template-columns:1fr 1fr;}
  }
`;

function TechCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let animId, w, h, particles = [];

    const resize = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; };

    const init = () => {
      particles = [];
      const count = Math.min(Math.floor((w * h) / 14000), 90);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
          r: Math.random() * 1.5 + 0.5,
          color: Math.random() > 0.5 ? "#D62828" : "#FFD600",
          pulse: Math.random() * Math.PI * 2,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const t = Date.now();

      // Grid
      const gs = 80, off = (t * 0.01) % gs;
      ctx.strokeStyle = "rgba(214,40,40,0.04)";
      ctx.lineWidth = 1;
      for (let x = (off % gs) - gs; x < w + gs; x += gs) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = (off % gs) - gs; y < h + gs; y += gs) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

      // Hex scan line
      const scanY = (t * 0.03) % h;
      const grad = ctx.createLinearGradient(0, scanY - 60, 0, scanY + 60);
      grad.addColorStop(0, "transparent");
      grad.addColorStop(0.5, "rgba(214,40,40,0.04)");
      grad.addColorStop(1, "transparent");
      ctx.fillStyle = grad;
      ctx.fillRect(0, scanY - 60, w, 120);

      // Binary streams
      ctx.font = "9px 'Courier New'";
      for (let i = 0; i < 6; i++) {
        const sx = ((t * 0.02 * (i * 0.6 + 0.4)) % (w + 300)) - 150;
        const sy = (h / 7) * (i + 0.5);
        ctx.fillStyle = i % 2 === 0 ? "rgba(214,40,40,0.07)" : "rgba(255,214,0,0.05)";
        const str = "01101001011010010110";
        for (let c = 0; c < str.length; c++) ctx.fillText(str[c], sx + c * 12, sy);
      }

      // Particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        p.pulse += 0.02;

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x, dy = p.y - q.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 130) {
            const alpha = (1 - d / 130) * 0.25;
            ctx.strokeStyle = `rgba(214,40,40,${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }

        const g2 = (Math.sin(p.pulse) + 1) / 2;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r + g2 * 1, 0, Math.PI * 2);
        ctx.fillStyle = p.color.replace(")", `,${0.4 + g2 * 0.4})`).replace("rgb", "rgba").replace("#D62828", "rgba(214,40,40,").replace("#FFD600", "rgba(255,214,0,");
        // simplified fill
        ctx.fillStyle = p.color === "#D62828" ? `rgba(214,40,40,${0.4 + g2 * 0.5})` : `rgba(255,214,0,${0.3 + g2 * 0.4})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };

    resize(); init(); draw();
    window.addEventListener("resize", () => { resize(); init(); });
    return () => cancelAnimationFrame(animId);
  }, []);
  return <canvas ref={ref} id="bg-canvas" />;
}

function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  useEffect(() => {
    const move = (e) => {
      if (dot.current) { dot.current.style.left = e.clientX + "px"; dot.current.style.top = e.clientY + "px"; }
      if (ring.current) { ring.current.style.left = e.clientX + "px"; ring.current.style.top = e.clientY + "px"; }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return (
    <div className="cursor">
      <div ref={dot} className="cursor-dot" style={{ position: "fixed" }} />
      <div ref={ring} className="cursor-ring" style={{ position: "fixed" }} />
    </div>
  );
}

// ── PAGES ──

function HomePage({ onNav, img, fileRef, handleFile }) {
  return (
    <div className="home page">
      <div className="home-inner">
        <div className="hero-text">
          <div className="hero-tag fade-in">Founder · Creative Director · AI Producer</div>
          <h1 className="hero-name fade-in d1">
            Ramotlele<br />
            <span className="accent">Johannes</span>
            <br />Langa
          </h1>
          <div className="hero-title fade-in d2">Multimedia Content Specialist · Red Ink Media Store</div>
          <p className="hero-bio fade-in d3">
            Driven creative entrepreneur and AI video producer, leading the movement of
            tech-powered storytelling in South Africa. Founder of Red Ink Media Store
            and Inked ToonZz — turning everyday moments into masterpieces.
          </p>
          <div className="hero-stats fade-in d3">
            <div className="stat"><div className="stat-num">400K+</div><div className="stat-label">TikTok Likes</div></div>
            <div className="stat"><div className="stat-num">10+</div><div className="stat-label">Years Active</div></div>
            <div className="stat"><div className="stat-num">2</div><div className="stat-label">Brands Founded</div></div>
          </div>
          <div className="hero-btns fade-in d4">
            <button className="btn-primary" onClick={() => onNav("experience")}>View Work ▶</button>
            <button className="btn-outline" onClick={() => onNav("contact")}>Get In Touch</button>
          </div>
        </div>

        {/* PROFILE */}
        <div className="profile-wrap fade-in d2">
          <div className="profile-rect" onClick={() => fileRef.current.click()}>
            {img ? (
              <>
                <img src={img} alt="Ramotlele Johannes Langa" className="profile-img" />
                <div className="profile-overlay" />
              </>
            ) : (
              <div className="profile-empty">
                <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                  <circle cx="22" cy="17" r="10" stroke="#D62828" strokeWidth="2" />
                  <path d="M4 40c0-9.941 8.059-18 18-18s18 8.059 18 18" stroke="#D62828" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <span>Click to upload photo</span>
              </div>
            )}
            <div className="corner-tag">Founder</div>
          </div>
          <div className="profile-badge">
            <span>Open to Collaborations</span>
            <span className="badge-dot" />
          </div>
          <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleFile} />
        </div>
      </div>
    </div>
  );
}

function AboutPage() {
  const skills = [
    { icon: "🎨", name: "Graphic Design" },
    { icon: "✏️", name: "Illustration" },
    { icon: "📱", name: "Content Creation" },
    { icon: "🤖", name: "AI Animation" },
    { icon: "📣", name: "Digital Marketing" },
    { icon: "💼", name: "Business Strategy" },
    { icon: "📖", name: "Storytelling" },
    { icon: "🎤", name: "Leadership" },
  ];
  return (
    <div className="about page">
      <div className="page-header">
        <div className="page-num">// 02</div>
        <h2 className="page-title">About <span>Me</span></h2>
        <div className="page-line" />
      </div>

      <div className="about-grid">
        <div className="about-card slide-in">
          <div className="card-title">Personal Info</div>
          {[
            ["Date of Birth", "17 May 1991"],
            ["Location", "9 Kiaat Street, Mokopane, Limpopo"],
            ["Disability Status", "Wheelchair User (Mobility Impairment)"],
            ["Marital Status", "Not Married"],
            ["Languages", "English · Sepedi"],
          ].map(([l, v], i) => (
            <div key={i} className="info-row">
              <span className="info-label">{l}</span>
              <span className="info-value">{v}</span>
            </div>
          ))}
        </div>

        <div className="about-card slide-in d1">
          <div className="card-title">Education</div>
          {[
            ["Degree", "BA in Communication"],
            ["Institution", "University of Limpopo"],
            ["Status", "Graduated"],
            ["Certificate", "Business Administration"],
            ["Institution 2", "UNISA (Short Course)"],
          ].map(([l, v], i) => (
            <div key={i} className="info-row">
              <span className="info-label">{l}</span>
              <span className="info-value">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="skills-section">
        <div className="page-header" style={{ marginBottom: "2rem" }}>
          <div className="page-num">// Skills</div>
          <h3 className="page-title" style={{ fontSize: "2rem" }}>Core <span>Expertise</span></h3>
          <div className="page-line" />
        </div>
        <div className="skills-grid">
          {skills.map((s, i) => (
            <div key={i} className="skill-chip">
              <div className="skill-icon">{s.icon}</div>
              <div className="skill-name">{s.name}</div>
            </div>
          ))}
        </div>
        <div className="langs-row">
          <div className="lang-badge">English</div>
          <div className="lang-badge">Sepedi</div>
        </div>
      </div>
    </div>
  );
}

function ExperiencePage() {
  const jobs = [
    {
      period: "2015 – Present",
      company: "Red Ink Media Store",
      role: "Founder & Creative Director",
      points: [
        "Built one of South Africa's top art e-commerce stores",
        "Created thousands of custom artworks & canvas prints",
        "Generated consistent daily sales and national reach",
      ],
      link: "www.redinkmediastore.com",
    },
    {
      period: "2022 – Present",
      company: "Inked ToonZz",
      role: "Founder & AI Content Producer",
      points: [
        "Produced viral AI-animated content with 400K+ likes on TikTok",
        "Created shows and short films with emotional and cultural impact",
        "Signed multiple influencer & brand deals",
      ],
      link: null,
    },
  ];

  return (
    <div className="experience page">
      <div className="page-header">
        <div className="page-num">// 03</div>
        <h2 className="page-title">My <span>Experience</span></h2>
        <div className="page-line" />
      </div>
      <div className="exp-timeline">
        {jobs.map((j, i) => (
          <div key={i} className="exp-item fade-in" style={{ animationDelay: `${i * 0.2}s` }}>
            <div className="exp-dot" />
            <div className="exp-period">{j.period}</div>
            <div className="exp-company">{j.company}</div>
            <div className="exp-role">{j.role}</div>
            <div className="exp-card">
              <ul className="exp-list">
                {j.points.map((p, pi) => <li key={pi}>{p}</li>)}
              </ul>
              {j.link && (
                <a href={`https://${j.link}`} target="_blank" rel="noopener noreferrer" className="exp-link">
                  🔗 {j.link} ↗
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContactPage() {
  const items = [
    { ico: "📞", label: "Phone", val: "079 677 7952", href: "tel:0796777952" },
    { ico: "✉️", label: "Email", val: "ramolanga80@gmail.com", href: "mailto:ramolanga80@gmail.com" },
    { ico: "🌐", label: "Website", val: "www.redinkmediastore.com", href: "https://www.redinkmediastore.com" },
    { ico: "📍", label: "Location", val: "9 Kiaat Street, Mokopane, Limpopo", href: null },
  ];
  return (
    <div className="contact page">
      <div className="page-header">
        <div className="page-num">// 04</div>
        <h2 className="page-title">Get In <span>Touch</span></h2>
        <div className="page-line" />
      </div>
      <div className="contact-grid">
        <div className="contact-info">
          <p className="contact-intro">
            Ready to collaborate, create, or build something extraordinary?
            Ramotlele is open to brand deals, creative partnerships, speaking
            engagements, and AI content projects across South Africa and beyond.
          </p>
          <div className="contact-items">
            {items.map((c, i) => (
              <div key={i} className="contact-item">
                <div className="contact-ico">{c.ico}</div>
                <div>
                  <div className="contact-label">{c.label}</div>
                  <div className="contact-val">
                    {c.href
                      ? <a href={c.href} target="_blank" rel="noopener noreferrer">{c.val}</a>
                      : c.val
                    }
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="contact-cta">
          <div className="cta-title">Let's Build<br /><span>Something Great</span></div>
          <p className="cta-text">
            From viral AI content to custom art — Ramotlele brings ideas to life.
            Reach out through any channel below and let's start the conversation.
          </p>
          <div className="cta-links">
            {[
              { label: "Red Ink Media Store", sub: "www.redinkmediastore.com", href: "https://www.redinkmediastore.com" },
              { label: "Email Direct", sub: "ramolanga80@gmail.com", href: "mailto:ramolanga80@gmail.com" },
              { label: "Call Now", sub: "079 677 7952", href: "tel:0796777952" },
            ].map((l, i) => (
              <a key={i} href={l.href} target="_blank" rel="noopener noreferrer" className="cta-link">
                <div>
                  <div style={{ marginBottom: "0.2rem" }}>{l.label}</div>
                  <div style={{ fontSize: "0.55rem", color: "var(--gray)" }}>{l.sub}</div>
                </div>
                <span style={{ color: "var(--yellow)" }}>↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("home");
  const [img, setImg] = useState(profilePic);
  const fileRef = useRef();

  const handleFile = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = (ev) => setImg(ev.target.result);
    r.readAsDataURL(f);
  };

  const pages = ["home", "about", "experience", "contact"];

  return (
    <>
      <style>{G}</style>
      <TechCanvas />
      <Cursor />

      <nav>
        <div className="nav-logo">RJL · Portfolio</div>
        <div className="nav-links">
          {pages.map(p => (
            <button key={p} className={`nav-btn${page === p ? " active" : ""}`} onClick={() => setPage(p)}>
              {p}
            </button>
          ))}
        </div>
      </nav>

      {page === "home" && <HomePage onNav={setPage} img={img} fileRef={fileRef} handleFile={handleFile} />}
      {page === "about" && <AboutPage />}
      {page === "experience" && <ExperiencePage />}
      {page === "contact" && <ContactPage />}

      <footer className="footer">
        <div className="footer-brand">Ramotlele Johannes Langa</div>
        <div className="footer-note">Red Ink Media Store · Inked ToonZz · Mokopane 2025</div>
      </footer>
    </>
  );
}
