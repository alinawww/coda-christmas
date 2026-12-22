// Header, canal houses and snow. Pure decoration, no secrets here. Honest.
(() => {
  document.body.insertAdjacentHTML("afterbegin", `
    <div class="strip"><span>Largest naughty list in Amsterdam</span><span>Certified elves</span><span>Instant coal delivery</span></div>
    <header class="bar">
      <a class="brand" href="index.html"><svg width="26" height="30" viewBox="0 0 26 30" aria-hidden="true"><path d="M13 0 22 11H18L25 22H1L8 11H4Z" fill="#05e27e"/><rect x="10.5" y="22" width="5" height="7" rx="1.5" fill="#1f2226"/></svg>coda christmas</a>
      <a class="help" href=".well-known/security.txt">Help</a>
    </header>`);

  const gables = [
    w => `V60 L${w/2} 22 L${w} 60`,
    w => `V62 H8 V50 H16 V38 H24 V26 H${w-24} V38 H${w-16} V50 H${w-8} V62 H${w}`,
    w => `V60 Q${w*.25} 58 ${w*.28} 30 H${w*.72} Q${w*.75} 58 ${w} 60`,
  ];
  const colours = ["#3b3554", "#24404a", "#4d3a4f", "#1f4a44", "#2f3f5e"];
  let houses = "", x = 0;
  for (let i = 0; x < 2600; i++) {
    const w = 64 + (i * 37 % 4) * 8, drop = i * 53 % 4 * 9;
    let windows = "";
    for (let row = 0; row < 3; row++) for (let col = 0; col < 2; col++) {
      const lit = (i * 7 + row * 5 + col * 3) % 4 !== 0;
      windows += `<rect x="${w*(col ? .58 : .2)}" y="${72 + row*30}" width="${w*.22}" height="18" fill="${lit ? ["#ffe27a", "#ffb27a", "#ffe27a"][(i + row) % 3] : "#1a242c"}"/>`;
    }
    houses += `<g transform="translate(${x} ${drop})"><path d="M0 200 ${gables[i % 3](w)} V200Z" fill="${colours[i % 5]}"/>${windows}</g>`;
    x += w;
  }
  document.body.insertAdjacentHTML("beforeend",
    `<svg id="skyline" aria-hidden="true" viewBox="0 0 2600 176" preserveAspectRatio="xMidYMax slice">${houses}<rect y="166" width="2600" height="10" fill="#eef3f5"/></svg><canvas id="snow" aria-hidden="true"></canvas>`);

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = document.getElementById("snow"), ctx = canvas.getContext("2d");
  const size = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
  size(); addEventListener("resize", size);
  const flakes = Array.from({length: 70}, () => ({x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2}));
  (function draw(t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffffffb0";
    for (const f of flakes) {
      f.y = (f.y + f.r * .0005) % 1;
      ctx.beginPath();
      ctx.arc(f.x * canvas.width + Math.sin(t / 1500 + f.r * 9) * 12, f.y * canvas.height, f.r, 0, 7);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  })(0);
})();
