/* Her drawn avatars next to her name in the header, taking turns (11 Dec 2026, her request).
   One file for all pages. Size and timing are proposals. With reduced motion the first one stays. */
(() => {
  const logo = document.querySelector("header .logo");
  if (!logo) return;
  const css = document.createElement("style");
  css.textContent = `
.logo{gap:10px}
.avatar{position:relative;width:36px;height:36px;flex:none;border-radius:50%;background:rgba(255,255,255,.94)}   /* white circle: on the dark header the drawings were hard to see (her words, 11 Dec 2026) */
.avatar img{position:absolute;inset:3px;width:calc(100% - 6px);height:calc(100% - 6px);opacity:0;transform:scale(.8) rotate(-8deg);
  transition:opacity .35s ease,transform .45s cubic-bezier(.3,1.6,.5,1)}
.avatar img.on{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){ .avatar img{transition:none;transform:none} }`;
  document.head.append(css);
  const box = document.createElement("span"); box.className = "avatar"; box.setAttribute("aria-hidden", "true");
  const base = new URL(".", document.currentScript.src).href;
  const imgs = [1, 2, 3].map(i => { const im = new Image(); im.src = `${base}avatar-${i}.png?v=2`; im.alt = ""; im.decoding = "async"; box.append(im); return im; });
  logo.prepend(box);
  let k = 0; imgs[0].classList.add("on");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  setInterval(() => { imgs[k].classList.remove("on"); k = (k + 1) % imgs.length; imgs[k].classList.add("on"); }, 2400);
})();
