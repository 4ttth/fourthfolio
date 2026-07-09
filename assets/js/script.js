(() => {
  'use strict';

  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- matrix rain ---------- */
  const canvas = document.getElementById('matrix-canvas');
  const ctx = canvas.getContext('2d');
  let cols, drops, fontSize = 15;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    cols = Math.floor(canvas.width / fontSize);
    drops = new Array(cols).fill(0).map(() => Math.random() * -100);
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const glyphs = '01アイウエオカキクケコ$#@%&+-<>/\\{}[]';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function drawMatrix() {
    ctx.fillStyle = 'rgba(8,11,12,0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = fontSize + 'px monospace';
    for (let i = 0; i < cols; i++) {
      const char = glyphs[Math.floor(Math.random() * glyphs.length)];
      const x = i * fontSize;
      const y = drops[i] * fontSize;
      ctx.fillStyle = Math.random() > 0.975 ? '#29d3ff' : '#00ff9c';
      ctx.fillText(char, x, y);
      if (y > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }

  if (!prefersReducedMotion) {
    setInterval(drawMatrix, 55);
  }

  /* ---------- scroll progress ---------- */
  const progressFill = document.getElementById('progress-fill');
  function updateProgress() {
    const h = document.documentElement;
    const scrolled = h.scrollTop;
    const height = h.scrollHeight - h.clientHeight;
    progressFill.style.width = (height > 0 ? (scrolled / height) * 100 : 0) + '%';
  }
  document.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* ---------- reveal on scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => io.observe(el));

  /* ---------- hero terminal typewriter ---------- */
  const heroTyped = document.getElementById('hero-typed');
  const whoamiOutput = [
    'guest@portfolio:~$ whoami',
    '4ttth — Francisco V. Olpindo IV',
    'guest@portfolio:~$ cat roles.txt',
    '  > CTF Developer',
    '  > Cybersecurity Student & Enthusiast',
    '  > Web App Developer',
    '  > Systems Administrator Enthusiast',
    '  > AI Development Enthusiast',
    'guest@portfolio:~$ echo "scroll to continue_"'
  ];

  function typeTerminal() {
    let lineIdx = 0, charIdx = 0;
    let output = '';
    heroTyped.textContent = '';

    function tick() {
      if (lineIdx >= whoamiOutput.length) {
        heroTyped.innerHTML = colorizeTerminal(output) + '<span class="term-caret">▌</span>';
        return;
      }
      const line = whoamiOutput[lineIdx];
      if (charIdx <= line.length) {
        heroTyped.innerHTML = colorizeTerminal(output + line.slice(0, charIdx)) + '<span class="term-caret">▌</span>';
        charIdx++;
        setTimeout(tick, line.startsWith('guest') ? 22 : 12);
      } else {
        output += line + '\n';
        lineIdx++;
        charIdx = 0;
        setTimeout(tick, 130);
      }
    }
    tick();
  }

  function colorizeTerminal(text) {
    return text
      .split('\n')
      .map((l) => {
        if (l.startsWith('guest@portfolio:~$')) {
          const rest = l.replace('guest@portfolio:~$', '');
          return '<span class="prompt">guest</span><span class="colon">@</span><span class="path">portfolio</span><span class="colon">:~</span><span class="dollar">$</span>' + rest;
        }
        return l;
      })
      .join('\n');
  }

  typeTerminal();

  /* ---------- rotating role text ---------- */
  const roles = [
    'CTF Developer',
    'Cybersecurity Student & Enthusiast',
    'Web App Developer',
    'Systems Administrator Enthusiast',
    'AI Development Enthusiast'
  ];
  const roleEl = document.getElementById('role-typed');
  let roleIdx = 0, charPos = 0, deleting = false;

  function roleTick() {
    const current = roles[roleIdx];
    if (!deleting) {
      charPos++;
      roleEl.textContent = current.slice(0, charPos);
      if (charPos === current.length) {
        deleting = true;
        setTimeout(roleTick, 1600);
        return;
      }
    } else {
      charPos--;
      roleEl.textContent = current.slice(0, charPos);
      if (charPos === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
      }
    }
    setTimeout(roleTick, deleting ? 22 : 45);
  }
  roleTick();

  /* ---------- animated stat counters ---------- */
  const statEls = document.querySelectorAll('.stat-num');
  const statIO = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const isYear = target > 100;
      let current = 0;
      const steps = 40;
      const increment = target / steps;
      const interval = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(interval);
        }
        el.textContent = isYear ? Math.floor(current) : Math.floor(current);
      }, 25);
      statIO.unobserve(el);
    });
  }, { threshold: 0.5 });
  statEls.forEach((el) => statIO.observe(el));

  /* ---------- project filter ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        const cats = card.dataset.cat.split(' ');
        const show = filter === 'all' || cats.includes(filter);
        card.classList.toggle('hidden', !show);
      });
    });
  });

  /* ---------- mobile nav ---------- */
  const burger = document.getElementById('nav-burger');
  const navLinks = document.getElementById('nav-links');
  burger.addEventListener('click', () => {
    const open = navLinks.style.display === 'flex';
    navLinks.style.display = open ? 'none' : 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '58px';
    navLinks.style.left = '0';
    navLinks.style.right = '0';
    navLinks.style.background = 'rgba(8,11,12,0.97)';
    navLinks.style.padding = '18px 28px';
    navLinks.style.borderBottom = '1px solid rgba(0,255,156,0.16)';
  });
  navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    if (window.innerWidth <= 720) navLinks.style.display = 'none';
  }));

  /* ---------- mini terminal easter egg ---------- */
  const miniTerm = document.getElementById('mini-term');
  const miniInput = document.getElementById('mini-term-input');
  const miniOutput = document.getElementById('mini-term-output');
  const termToggle = document.getElementById('term-toggle');

  const commands = {
    help: 'available commands: help, whoami, skills, projects, orgs, contact, sudo, clear, exit',
    whoami: 'Francisco V. Olpindo IV — a.k.a. 4ttth. CTF developer & cybersecurity student.',
    skills: 'security & ctf · web development · systems & infra · ai & automation · python/js/ts/php/c++/sql',
    projects: 'try: csia-gym, AIO-SIEM, ctf-knowledge, digital-news, OPAC-SYSTEM, Tools4Team — scroll to #projects for the full list.',
    orgs: 'Holy Angel University (School of Computing) · Cybersecurity Intelligence Alliance (CSIA) · CybCon Region 3',
    contact: 'github.com/4ttth — see the #contact section for details.',
    sudo: 'nice try. permission denied — this incident will be logged.',
    exit: 'closing session...'
  };

  function printLine(text, isEcho) {
    const div = document.createElement('div');
    div.className = 'line' + (isEcho ? ' echo' : '');
    div.textContent = text;
    miniOutput.appendChild(div);
    miniOutput.scrollTop = miniOutput.scrollHeight;
  }

  function openTerm() {
    miniTerm.classList.add('open');
    miniTerm.setAttribute('aria-hidden', 'false');
    if (!miniOutput.dataset.greeted) {
      printLine('welcome to 4ttth\'s shell. type "help" to get started.');
      miniOutput.dataset.greeted = '1';
    }
    miniInput.focus();
  }
  function closeTerm() {
    miniTerm.classList.remove('open');
    miniTerm.setAttribute('aria-hidden', 'true');
  }

  termToggle.addEventListener('click', () => {
    miniTerm.classList.contains('open') ? closeTerm() : openTerm();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== miniInput && document.activeElement.tagName !== 'INPUT') {
      e.preventDefault();
      openTerm();
    } else if (e.key === 'Escape' && miniTerm.classList.contains('open')) {
      closeTerm();
    }
  });

  miniInput.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const raw = miniInput.value.trim();
    if (!raw) return;
    printLine(raw, true);
    const cmd = raw.toLowerCase();
    if (cmd === 'clear') {
      miniOutput.innerHTML = '';
    } else if (cmd === 'exit') {
      printLine(commands.exit);
      setTimeout(closeTerm, 400);
    } else if (commands[cmd]) {
      printLine(commands[cmd]);
    } else {
      printLine(`command not found: ${raw} (try "help")`);
    }
    miniInput.value = '';
  });
})();
