 const emojis = [
      "🍒","🍋","🍉","⭐","🔔","7️⃣","🍀","💎","🥝","🍇"
    ];

    const e1 = document.getElementById('e1');
    const e2 = document.getElementById('e2');
    const e3 = document.getElementById('e3');
    const playBtn = document.getElementById('playBtn');
    const msg = document.getElementById('msg');
    const cards = Array.from(document.querySelectorAll('.card'));

    function randEmoji(){
      return emojis[Math.floor(Math.random()*emojis.length)];
    }

    function setEmojis(a,b,c){
      e1.textContent=a; e2.textContent=b; e3.textContent=c;
    }

    function setSpinning(on){
      cards.forEach(c=> c.classList.toggle('spinning', !!on));
    }

    function play(){
      msg.textContent = '';
      msg.className = 'msg';
      playBtn.disabled = true;
      setSpinning(true);

      const start = performance.now();
      const tempTimer = setInterval(()=>{
        setEmojis(randEmoji(), randEmoji(), randEmoji());
      }, 70);

      setTimeout(()=>{
        clearInterval(tempTimer);
        const final = [randEmoji(), randEmoji(), randEmoji()];
        setEmojis(...final);
        setSpinning(false);
        const win = final[0] === final[1] && final[1] === final[2];
        if(win){
          msg.textContent = 'Você ganhou!';
          msg.classList.add('win');
          confettiBurst();
        }else{
          msg.textContent = 'Você perdeu.';
          msg.classList.add('lose');
        }
        playBtn.disabled = false;
      }, 1000);
    }

    function confettiBurst(){
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const { innerWidth:w, innerHeight:h } = window;
      canvas.width = w; canvas.height = h;
      canvas.style.position='fixed';
      canvas.style.inset='0';
      canvas.style.pointerEvents='none';
      document.body.appendChild(canvas);

      const N = 120;
      const parts = Array.from({length:N},()=>({
        x: w/2, y: h/3, vx: (Math.random()*2-1)*6, vy: -Math.random()*8-4,
        g: .25 + Math.random()*.15, size: 6+Math.random()*6, rot: Math.random()*Math.PI,
        vr: (Math.random()*2-1)*.2, life: 60+Math.random()*40
      }));

      let frame = 0;
      (function tick(){
        frame++;
        ctx.clearRect(0,0,w,h);
        parts.forEach(p=>{
          p.vy += p.g; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life--;
          ctx.save();
          ctx.translate(p.x,p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = `hsl(${(p.x+p.y)%360} 90% 60%)`;
          ctx.fillRect(-p.size/2,-p.size/2,p.size,p.size/1.8);
          ctx.restore();
        });
        if(frame<140){ requestAnimationFrame(tick); }
        else canvas.remove();
      })();
    }

    playBtn.addEventListener('click', play);