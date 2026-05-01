document.addEventListener('DOMContentLoaded', () => {
    // 1. Lenis Smooth Scroll
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    
    const scanline = document.querySelector('.scanline');
    let scanlineTimeout;
    
    function raf(time) { 
        lenis.raf(time); 
        requestAnimationFrame(raf); 
    }
    requestAnimationFrame(raf);
    
    lenis.on('scroll', (e) => {
        // Parallax
        document.querySelectorAll('.parallax-bg').forEach(bg => {
            const rect = bg.parentElement.getBoundingClientRect();
            if(rect.top < window.innerHeight && rect.bottom > 0) {
                bg.style.transform = `translateY(${rect.top * 0.3}px)`;
            }
        });
        
        if(scanline) {
            scanline.style.opacity = '0.6';
            scanline.style.transform = `translateY(${(e.progress * window.innerHeight * 5) % window.innerHeight}px)`;
            clearTimeout(scanlineTimeout);
            scanlineTimeout = setTimeout(() => {
                scanline.style.opacity = '0';
            }, 500);
        }
    });

    // 2. Cursor
    const cur = document.createElement('div');
    cur.classList.add('cursor');
    document.body.appendChild(cur);
    
    document.addEventListener('mousemove', e => {
      cur.style.left = e.clientX + 'px';
      cur.style.top  = e.clientY + 'px';
    });
    
    document.querySelectorAll('img, section, .swatch, .poster').forEach(el => {
      el.addEventListener('mouseenter', () => cur.classList.add('big'));
      el.addEventListener('mouseleave', () => cur.classList.remove('big'));
    });

    // 3. Typewriter
    function typeWriter(el) {
        if(el.dataset.typed) return;
        el.dataset.typed = "true";
        
        const html = el.innerHTML;
        el.innerHTML = '';
        
        const temp = document.createElement('div');
        temp.innerHTML = html;
        const textNodes = [];
        
        function extractText(node) {
            if(node.nodeType === 3) {
                const chars = node.nodeValue.split('');
                chars.forEach(c => textNodes.push({ type: 'text', val: c }));
            } else if(node.nodeType === 1 && node.tagName === 'BR') {
                textNodes.push({ type: 'br' });
            } else if(node.nodeType === 1 && node.tagName === 'SPAN') {
                const chars = node.innerText.split('');
                chars.forEach((c, idx) => {
                    textNodes.push({ type: 'span', val: c, isFirst: idx === 0, isLast: idx === chars.length - 1, class: node.className });
                });
            } else {
                node.childNodes.forEach(extractText);
            }
        }
        extractText(temp);
        
        let i = 0;
        let currentSpan = null;
        function type() {
            if(i < textNodes.length) {
                const item = textNodes[i];
                if(item.type === 'br') {
                    el.appendChild(document.createElement('br'));
                } else if(item.type === 'text') {
                    el.appendChild(document.createTextNode(item.val));
                } else if(item.type === 'span') {
                    if(item.isFirst) {
                        currentSpan = document.createElement('span');
                        if(item.class) currentSpan.className = item.class;
                        el.appendChild(currentSpan);
                    }
                    if(currentSpan) {
                        currentSpan.appendChild(document.createTextNode(item.val));
                    }
                }
                i++;
                setTimeout(type, 40); 
            } else {
                el.classList.remove('typewriter'); // remove cursor
            }
        }
        type();
    }

    // 4. VHS Static
    const canvas = document.getElementById('vhs-canvas');
    const ctx = canvas ? canvas.getContext('2d') : null;
    let vhsInterval;
    
    function playVHS() {
        if(!canvas || !ctx) return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        canvas.style.opacity = '0.12';
        
        clearInterval(vhsInterval);
        vhsInterval = setInterval(() => {
            const imgData = ctx.createImageData(canvas.width, canvas.height);
            const data = imgData.data;
            for(let i = 0; i < data.length; i += 4) {
                const color = Math.random() > 0.5 ? 255 : 200;
                data[i] = color;
                data[i+1] = color;
                data[i+2] = color;
                data[i+3] = 255;
            }
            ctx.putImageData(imgData, 0, 0);
        }, 50);
        
        setTimeout(() => {
            clearInterval(vhsInterval);
            canvas.style.opacity = '0';
        }, 400);
    }

    // 5. Observers
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if(e.isIntersecting) {
            e.target.classList.add('visible');
            
            if(e.target.classList.contains('typewriter')) {
                typeWriter(e.target);
            }
            
            // VHS on dark sections
            const sec = e.target.closest('section');
            if(sec && sec.classList.contains('bg-negro') && !sec.dataset.vhsPlayed) {
                sec.dataset.vhsPlayed = "true";
                playVHS();
            }
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach(r => observer.observe(r));

    // Stagger for grids
    document.querySelectorAll('.sec-masonry, .sec-grid-3').forEach(grid => {
        const imgs = grid.querySelectorAll('img.reveal');
        imgs.forEach((img, index) => {
            img.style.transitionDelay = `${index * 60}ms`;
        });
    });

    // 6. Nav Dots
    const sections = document.querySelectorAll('section[data-nav]');
    const navContainer = document.querySelector('.nav-dots');
    
    sections.forEach((sec, i) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        dot.dataset.index = i;
        dot.addEventListener('click', () => lenis.scrollTo(sec));
        navContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');
    const navObserver = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if(e.isIntersecting) {
                const index = Array.from(sections).indexOf(e.target);
                dots.forEach(d => d.classList.remove('active'));
                if(dots[index]) dots[index].classList.add('active');
            }
        });
    }, { threshold: 0.5 });
    
    sections.forEach(s => navObserver.observe(s));
});
