const G = window.gsap,
        RM = matchMedia("(prefers-reduced-motion:reduce)").matches;
      if (G && window.ScrollTrigger) G.registerPlugin(ScrollTrigger);
      const $ = (s, r = document) => r.querySelector(s),
        $$ = (s, r = document) => [...r.querySelectorAll(s)],
        M = (n) => "$" + n.toLocaleString("en-US");
      const CAT = {
        living: "Living room",
        dining: "Dining",
        bedroom: "Bedroom",
        lighting: "Lighting",
        accessories: "Accessories",
      };
      const P = [
        {
          id: 1,
          n: "Arc Sofa",
          c: "living",
          p: 4200,
          t: "sofa",
          cols: ["#B7AA98", "#9B8061", "#4a4b46"],
          d: "A low, generous three-seater with a sculpted back and hand-stitched boucle upholstery.",
        },
        {
          id: 2,
          n: "Lune Lounge Chair",
          c: "living",
          p: 1850,
          t: "chair",
          cols: ["#9B8061", "#B7AA98", "#242522"],
          d: "A curved lounge chair in solid oak, shaped to hold you at a relaxed angle.",
        },
        {
          id: 3,
          n: "Oriel Dining Table",
          c: "dining",
          p: 5400,
          t: "table",
          cols: ["#9B8061", "#6b5a45", "#B7AA98"],
          d: "A pedestal table with a soft oval top, seating eight beneath a single sculpted base.",
        },
        {
          id: 4,
          n: "Vesper Dining Chair",
          c: "dining",
          p: 690,
          t: "chair",
          cols: ["#B7AA98", "#242522", "#9B8061"],
          d: "A slim, supportive dining chair with a woven back and tapered ash legs.",
        },
        {
          id: 5,
          n: "Halo Floor Lamp",
          c: "lighting",
          p: 820,
          t: "lamp",
          cols: ["#F5F2EC", "#B7AA98", "#9B8061"],
          d: "A hand-blown opal glass globe on a bronzed steel stem, giving a warm, even glow.",
        },
        {
          id: 6,
          n: "Sill Pendant",
          c: "lighting",
          p: 560,
          t: "lamp",
          cols: ["#B7AA98", "#F5F2EC", "#9B8061"],
          d: "A pendant in spun brass with a diffused shade, made for dining and stairwells.",
        },
        {
          id: 7,
          n: "Noor Bed",
          c: "bedroom",
          p: 3900,
          t: "bed",
          cols: ["#B7AA98", "#9B8061", "#4a4b46"],
          d: "An upholstered bed with a tall, softly padded headboard and slim bronze feet.",
        },
        {
          id: 8,
          n: "Ember Vase",
          c: "accessories",
          p: 240,
          t: "vase",
          cols: ["#9B8061", "#242522", "#B7AA98"],
          d: "A hand-thrown stoneware vase with a matte, mineral glaze. Each piece is unique.",
        },
      ];
      const IMG = {
        1: "images/image-01.jpg",
        2: "images/image-02.jpg",
        3: "images/image-03.jpg",
        4: "images/image-04.jpg",
        5: "images/image-05.jpg",
        6: "images/image-06.jpg",
        7: "images/image-07.jpg",
        8: "images/image-08.jpg",
        9: "images/image-09.jpg",
        10: "images/image-10.jpg",
        11: "images/image-11.jpg",
        12: "images/image-12.jpg",
        13: "images/image-13.jpg",
        14: "images/image-14.jpg",
        15: "images/image-15.jpg",
        16: "images/image-16.jpg",
        17: "images/image-17.jpg"
      };
      const im = (n) =>
        `<img src="${IMG[n]}" alt="CIRCA FORM interior" loading="lazy" decoding="async">`;
      const PM = {
        1: [16, 17, 9],
        2: [8, 15, 7],
        3: [13, 5, 14],
        4: [14, 13, 5],
        5: [17, 3, 1],
        6: [10, 13, 17],
        7: [11, 12, 11],
        8: [15, 16, 17],
      };
      const pim = (p, v = 0) =>
        `<img src="${IMG[PM[p.id][v % 3]]}" alt="${p.n}" loading="lazy" decoding="async">`;
      const BG = ["#E9E3D8", "#D9CFC0", "#CBBFAE"];
      function art(t, c, v = 0) {
        const d = "#242522",
          b = BG[v % 3];
        let s = "";
        if (t == "sofa")
          s = `<rect x="70" y="250" width="260" height="85" rx="16" fill="${c}"/><rect x="90" y="195" width="220" height="75" rx="18" fill="${c}" opacity=".88"/><rect x="52" y="250" width="44" height="85" rx="16" fill="${c}"/><rect x="304" y="250" width="44" height="85" rx="16" fill="${c}"/><rect x="82" y="335" width="6" height="20" fill="${d}"/><rect x="312" y="335" width="6" height="20" fill="${d}"/>`;
        if (t == "chair")
          s = `<path d="M135 180Q200 130 265 180L255 290H145Z" fill="${c}"/><rect x="120" y="285" width="160" height="30" rx="12" fill="${c}" opacity=".9"/><path d="M140 315L125 380M260 315L275 380" stroke="${d}" stroke-width="6" stroke-linecap="round"/>`;
        if (t == "table")
          s = `<ellipse cx="200" cy="250" rx="160" ry="34" fill="${c}"/><path d="M170 270Q200 300 190 365H210Q200 300 230 270Z" fill="${d}" opacity=".85"/><ellipse cx="200" cy="368" rx="60" ry="9" fill="${d}"/>`;
        if (t == "lamp")
          s = `<circle cx="200" cy="170" r="62" fill="${c}"/><circle cx="200" cy="170" r="84" fill="${c}" opacity=".25"/><rect x="198" y="232" width="4" height="125" fill="${d}"/><ellipse cx="200" cy="360" rx="42" ry="7" fill="${d}"/>`;
        if (t == "bed")
          s = `<rect x="55" y="150" width="290" height="140" rx="10" fill="${c}" opacity=".9"/><rect x="55" y="270" width="290" height="55" rx="8" fill="#F5F2EC"/><rect x="90" y="240" width="90" height="35" rx="12" fill="#fff"/><rect x="220" y="240" width="90" height="35" rx="12" fill="#fff"/><rect x="65" y="325" width="6" height="26" fill="${d}"/><rect x="329" y="325" width="6" height="26" fill="${d}"/>`;
        if (t == "vase")
          s = `<path d="M170 140Q160 160 185 200Q130 250 150 330Q170 365 230 365Q270 330 250 250Q240 210 220 200Q245 160 230 140Z" fill="${c}"/>`;
        if (t == "room")
          s = `<rect x="0" y="0" width="400" height="500" fill="${b}"/><rect x="40" y="60" width="130" height="210" fill="#F5F2EC" opacity=".6"/><rect x="230" y="60" width="130" height="210" fill="#F5F2EC" opacity=".6"/><rect x="60" y="300" width="280" height="75" rx="14" fill="${c}"/><rect x="80" y="262" width="240" height="60" rx="14" fill="${c}" opacity=".85"/><circle cx="200" cy="130" r="30" fill="#9B8061" opacity=".6"/>`;
        return `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${t} illustration"><rect width="400" height="500" fill="${b}"/><rect y="385" width="400" height="115" fill="#000" opacity=".06"/>${s}</svg>`;
      }
      const card = (p) =>
        `<div class="cw"><a class="card" href="#product-${p.id}"><div class="ph" data-clip>${pim(p, 0)}${pim(p, 1).replace("<img", '<img class="h2" aria-hidden="true"')}</div><h3>${p.n}</h3><p class="sm">${CAT[p.c]}, ${M(p.p)}</p></a><button class="qv" data-q="${p.id}">Quick view</button></div>`;
      let cart = [];
      try {
        cart = JSON.parse(sessionStorage.getItem("cf") || "[]");
      } catch (e) {}
      const save = () => {
        try {
          sessionStorage.setItem("cf", JSON.stringify(cart));
        } catch (e) {}
      };
      function toast(m) {
        const t = $("#toast");
        t.textContent = m;
        t.classList.add("on");
        clearTimeout(toast.t);
        toast.t = setTimeout(() => t.classList.remove("on"), 2200);
      }
      function drawCart() {
        const n = cart.reduce((a, i) => a + i.q, 0);
        $("#cc").textContent = n;
        $("#items").innerHTML = cart.length
          ? cart
              .map((i, x) => {
                const p = P.find((q) => q.id == i.id);
                return `<div class="it"><div class="ph" style="aspect-ratio:1">${pim(p, 0)}</div><div><b>${p.n}</b><div class="sm">${M(p.p)}</div><div class="qt" style="margin-top:8px"><button data-m="${x}" aria-label="Fewer">−</button><span>${i.q}</span><button data-a="${x}" aria-label="More">+</button></div> <button class="sm" data-r="${x}">Remove</button></div></div>`;
              })
              .join("")
          : `<p class="sm" style="margin-top:20px">Your cart is empty. Browse the collection to add a piece.</p>`;
        $("#tot").innerHTML = cart.length
          ? `<p style="display:flex;justify-content:space-between;margin:18px 0"><span>Subtotal</span><b>${M(cart.reduce((a, i) => a + i.q * P.find((q) => q.id == i.id).p, 0))}</b></p><button class="btn f" style="width:100%;justify-content:center" id="co">Checkout</button><p class="sm" style="margin-top:10px">Demo site: checkout is not connected to payments or orders.</p>`
          : "";
      }
      function add(id, col, q = 1) {
        const f = cart.find((i) => i.id == id && i.col == col);
        f ? (f.q += q) : cart.push({ id, col, q });
        save();
        drawCart();
        toast("Added to cart");
        fly();
        if (G && !RM)
          G.fromTo(
            "#cc",
            { scale: 1.8 },
            { scale: 1, duration: 0.6, delay: 0.8, ease: "back.out(3)" },
          );
      }
      let LC = null;
      addEventListener(
        "click",
        (e) => {
          LC = e.target;
        },
        true,
      );
      function fly() {
        const b = LC && LC.closest && LC.closest("button");
        if (!b || !G || RM) return;
        const r = b.getBoundingClientRect(),
          c = $("#bagb").getBoundingClientRect(),
          d = document.createElement("div");
        d.style.cssText = `position:fixed;z-index:120;left:${r.left + r.width / 2 - 9}px;top:${r.top + r.height / 2 - 9}px;width:18px;height:18px;border-radius:50%;background:#9B8061;pointer-events:none`;
        document.body.appendChild(d);
        G.to(d, {
          x: c.left + c.width / 2 - r.left - r.width / 2,
          y: c.top + c.height / 2 - r.top - r.height / 2,
          scale: 0.4,
          duration: 0.9,
          ease: "power2.inOut",
          onComplete: () => d.remove(),
        });
      }
      function cd(o) {
        if (!G || RM) {
          $("#dr").style.transform = o ? "none" : "";
          return;
        }
        G.to("#dr", { x: o ? 0 : "105%", duration: 0.7, ease: "power4.inOut" });
        if (o)
          G.from("#items .it", {
            x: 40,
            opacity: 0,
            stagger: 0.08,
            delay: 0.35,
            duration: 0.6,
            ease: "power3.out",
          });
      }
      $("#bagb").onclick = () => cd(1);
      $("#dx").onclick = () => cd(0);
      $("#items").onclick = (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        const d = b.dataset;
        if (d.a != null) cart[d.a].q++;
        if (d.m != null && --cart[d.m].q < 1) cart.splice(d.m, 1);
        if (d.r != null) cart.splice(d.r, 1);
        save();
        drawCart();
      };
      $("#tot").onclick = (e) => {
        if (e.target.id == "co") toast("Demo only: no payment is processed");
      };
      function quick(id) {
        const p = P.find((q) => q.id == id);
        let col = p.cols[0];
        const m = $("#mdl");
        m.style.display = "grid";
        m.innerHTML = `<div role="dialog" aria-modal="true"><button id="mx" style="position:absolute;right:20px;top:16px">Close</button><div class="g2"><div class="ph">${pim(p, 1)}</div><div><h2 style="font-size:2.4rem">${p.n}</h2><p class="sm">${M(p.p)}</p><p>${p.d}</p><button class="btn f" id="qa">Add to cart</button> <a class="btn" href="#product-${p.id}" id="qd">Full details</a></div></div></div>`;
        if (G && !RM)
          G.from(m.firstChild, {
            y: 40,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
          });
        $("#mx").onclick = () => (m.style.display = "none");
        $("#qd").onclick = () => (m.style.display = "none");
        $("#qa").onclick = () => {
          add(p.id, col);
          m.style.display = "none";
        };
        $("#mx").focus();
      }
      $("#mdl").onclick = (e) => {
        if (e.target.id == "mdl") e.target.style.display = "none";
      };
      document.addEventListener("keydown", (e) => {
        if (e.key == "Escape") {
          $("#mdl").style.display = "none";
          cd(0);
        }
      });
      document.addEventListener("click", (e) => {
        const q = e.target.closest("[data-q]");
        if (q) quick(+q.dataset.q);
      });
      const V = {
        home() {
          return `<section class="hero" data-h><div class="bgz">${im(10)}</div><div class="w in"><h1><span class="ln"><span>Design That</span></span><span class="ln"><span>Lives Beyond Time.</span></span></h1><p class="hp">Thoughtfully crafted furniture and timeless objects designed to bring character, comfort and beauty into every space.</p><div class="ac hp"><a class="btn" href="#collection">Explore Collection</a><a class="btn" href="#story">Discover Our Story</a></div></div></section>
<section class="sec w g2"><h2 data-r>Furniture made to be lived with, for decades.</h2><div data-r><p>CIRCA FORM designs sofas, chairs, tables, lighting and objects in small runs, using solid timber, natural fibres and metals that age well. Every piece is drawn to be quiet, proportionate and comfortable.</p><a class="btn" href="#story">Read our philosophy</a></div></section>
<div class="mq" aria-hidden="true"><div>${"<span>Design That Lives Beyond Time&nbsp;&nbsp;—&nbsp;&nbsp;</span>".repeat(8)}</div></div><section class="w"><h2 data-r style="margin-bottom:40px">Featured collections</h2><div class="g3">${[
            ["living", "Living room", 0],
            ["dining", "Dining", 3],
            ["lighting", "Lighting", 4],
          ]
            .map(
              ([c, n, i]) =>
                `<a class="col" href="#collection-${c}"><div class="ph" data-clip>${im({ 0: 16, 3: 13, 4: 17 }[i])}</div><h3>${n}</h3><p class="sm">View pieces</p></a>`,
            )
            .join("")}</div></section>
<section class="sec w"><div class="bar"><h2 data-r>Best sellers</h2><a class="btn" href="#collection">View all</a></div><div class="g4 keep">${[0, 1, 2, 6].map((i) => card(P[i])).join("")}</div></section>
<section class="w"><div class="g2"><div class="ph wide" data-clip>${im(1)}</div><div class="ph wide" data-clip>${im(2)}</div></div><p class="sm" style="margin-top:12px">Interior studies in warm natural light.</p></section>
<section class="sec w g2"><div class="ph" data-clip>${im(14)}</div><div data-r><h2 style="margin-bottom:24px">Craftsmanship you can feel</h2><p>Frames are joined by hand in family workshops in Portugal and Italy. Oak and ash are kiln-dried for a year, finished with plant oils, and checked by the maker who built them.</p><table><tr><td>Timber</td><td>FSC-certified oak and ash</td></tr><tr><td>Upholstery</td><td>Wool, linen and boucle</td></tr><tr><td>Warranty</td><td>10 years on frames</td></tr></table></div></section>
<section class="dk sec"><div class="w g3">${[
            [
              "The Arc Sofa changed how we use our living room. It is the piece everyone gravitates to.",
              "Amara O., Lagos",
            ],
            [
              "Impeccably finished. The table arrived with a hand-written note from the maker.",
              "Lucas M., Lisbon",
            ],
            [
              "Calm, proportionate, honest. Exactly what I wanted for the house.",
              "Ines R., London",
            ],
          ]
            .map(
              ([q, a]) =>
                `<div data-r><p class="quote">“${q}”</p><p class="sm">${a}</p></div>`,
            )
            .join("")}</div></section>
<section class="sec w g2"><div data-r><h2>Letters from the studio</h2><p style="margin-top:14px">New pieces, material notes and showroom events, sent a few times a year.</p></div><form id="nl" novalidate data-r><label for="ne">Email address</label><input id="ne" type="email" autocomplete="email"><div class="err" id="nerr"></div><button class="btn f" style="margin-top:12px">Subscribe</button></form></section>`;
        },
        collection(f) {
          const c = f || "all";
          return `<section class="w sec" style="padding-top:150px"><h1 style="font-size:clamp(2.8rem,6vw,5.5rem)" data-r>Collection</h1><div class="bar" style="margin-top:40px"><div class="chips" id="chips">${["all", ...Object.keys(CAT)].map((k) => `<button class="chip ${k == c ? "on" : ""}" data-c="${k}">${k == "all" ? "All" : CAT[k]}</button>`).join("")}</div><div style="display:flex;gap:22px"><select id="pf" aria-label="Price"><option value="0">Any price</option><option value="500">Under $500</option><option value="1500">$500 to $1,500</option><option value="9999">Over $1,500</option></select><select id="so" aria-label="Sort"><option value="f">Featured</option><option value="a">Price, low to high</option><option value="d">Price, high to low</option><option value="n">Name</option></select></div></div><div class="g4 keep" id="gr"></div></section>`;
        },
        product(id) {
          const p = P.find((q) => q.id == id) || P[0];
          return `<section class="w sec" style="padding-top:140px"><div class="g2" style="align-items:start"><div><div class="ph" id="pm">${pim(p, 0)}</div><div class="th">${[0, 1, 2].map((v) => `<button class="ph ${v ? "" : "on"}" data-v="${v}" aria-label="View ${v + 1}">${pim(p, v)}</button>`).join("")}</div></div>
<div data-r><p class="sm">${CAT[p.c]}</p><h1 style="font-size:clamp(2.6rem,5vw,4.4rem)">${p.n}</h1><p style="font-size:1.4rem;margin:12px 0">${M(p.p)}</p><p>${p.d}</p><div class="sm">Colour</div><div class="sw" id="sw">${p.cols.map((c, i) => `<button style="background:${c}" class="${i ? "" : "on"}" data-col="${c}" aria-label="Colour ${i + 1}"></button>`).join("")}</div><div class="qt" id="qt"><button data-d="-1" aria-label="Fewer">−</button><span id="qn">1</span><button data-d="1" aria-label="More">+</button></div><div style="margin:20px 0 40px"><button class="btn f" id="ad">Add to cart</button></div><table><tr><td>Materials</td><td>Solid oak or ash, natural textiles</td></tr><tr><td>Dimensions</td><td>Made to order; sizes on request</td></tr><tr><td>Lead time</td><td>8 to 10 weeks</td></tr><tr><td>Care</td><td>Wipe clean, re-oil yearly</td></tr></table></div></div></section>
<section class="w sec"><h2 style="margin-bottom:36px">Related pieces</h2><div class="g4 keep">${P.filter(
            (q) => q.id != p.id,
          )
            .slice(0, 4)
            .map(card)
            .join("")}</div></section>`;
        },
        story() {
          return `<section class="w sec" style="padding-top:150px"><h1 data-r>Our story</h1></section><section class="w g2"><div class="ph wide" data-clip>${im(12)}</div><div data-r><h2 style="margin-bottom:20px">Philosophy</h2><p>We believe a good chair should still be good in thirty years. CIRCA FORM began in 2014 as a two-person studio drawing furniture that resists trends.</p></div></section>
<section class="sec w g3">${[
            [
              "Craftsmanship",
              "Every frame is joined, sanded and finished by one maker, whose mark is stamped on the underside.",
            ],
            [
              "Materials",
              "Oak, ash, brass, linen and wool. We choose materials that soften and deepen with age.",
            ],
            [
              "Sustainability",
              "Certified timber, water-based finishes, repairable construction and take-back for reupholstery.",
            ],
          ]
            .map(
              ([h, t]) =>
                `<div data-r><h3>${h}</h3><p style="margin-top:12px">${t}</p></div>`,
            )
            .join("")}</section>
<section class="w"><div class="ph wide" data-clip>${im(17)}</div></section><section class="sec w"><h2 style="margin-bottom:28px" data-r>Design journey</h2><table>${[
            ["2014", "Studio founded in Lisbon"],
            ["2018", "First lighting collection"],
            ["2022", "Reupholstery programme begins"],
            ["2026", "Flagship showroom opens"],
          ]
            .map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`)
            .join("")}</table></section>`;
        },
        journal() {
          const A = [
            [
              "Styling a living room with one statement piece",
              "Start with the sofa, then edit everything else down to what supports it.",
              0,
            ],
            [
              "How to choose a dining table",
              "Seat count, base position and edge shape matter more than finish.",
              2,
            ],
            [
              "Lighting in layers",
              "Combine ceiling, floor and table sources for evenings that feel warm.",
              4,
            ],
            [
              "Caring for oiled oak",
              "A yearly re-oil keeps timber supple and resistant to marks.",
              1,
            ],
          ];
          return `<section class="w sec" style="padding-top:150px"><h1 data-r>Journal</h1><div class="g2" style="margin-top:50px;align-items:start">${A.map(([h, t, i]) => `<article class="art" data-r><div class="ph wide" data-clip>${im({ 0: 10, 2: 13, 4: 5, 1: 8 }[i])}</div><h3>${h}</h3><p class="sm">${t}</p></article>`).join("")}</div></section>`;
        },
        contact() {
          return `<section class="w sec" style="padding-top:150px"><h1 data-r>Contact</h1><div class="g2" style="margin-top:50px;align-items:start"><form id="cf" novalidate><label for="cn">Name</label><input id="cn"><div class="err"></div><label for="ce">Email</label><input id="ce" type="email"><div class="err"></div><label for="cm">Message</label><textarea id="cm"></textarea><div class="err"></div><button class="btn f" style="margin-top:14px">Send message</button><p class="sm ok" id="cs" style="margin-top:10px"></p></form><div><h3>Showroom</h3><p>14 Rua do Alecrim, Lisbon<br>Email: studio@circaform.example</p><h3>Hours</h3><p>Tuesday to Saturday, 10:00 to 18:00<br>Closed Sunday and Monday</p><h3>Social</h3><p>Instagram, Pinterest, LinkedIn</p><p class="sm">The form checks your entries but does not send them anywhere.</p></div></div></section>`;
        },
      };
      function grid() {
        const c = $("#chips .on").dataset.c,
          pf = +$("#pf").value,
          s = $("#so").value;
        let l = P.filter(
          (p) =>
            (c == "all" || p.c == c) &&
            (!pf ||
              (pf == 500
                ? p.p < 500
                : pf == 1500
                  ? p.p >= 500 && p.p <= 1500
                  : p.p > 1500)),
        );
        if (s == "a") l.sort((a, b) => a.p - b.p);
        if (s == "d") l.sort((a, b) => b.p - a.p);
        if (s == "n") l.sort((a, b) => a.n.localeCompare(b.n));
        $("#gr").innerHTML = l.length
          ? l.map(card).join("")
          : `<p>No pieces match these filters. Try a wider price range.</p>`;
        if (G && !RM)
          G.from("#gr .cw", {
            y: 24,
            opacity: 0,
            stagger: 0.06,
            duration: 0.7,
            ease: "power2.out",
          });
      }
      function wire(k, a) {
        if (k == "collection") {
          $("#chips").onclick = (e) => {
            const b = e.target.closest(".chip");
            if (!b) return;
            $$(".chip").forEach((x) => x.classList.remove("on"));
            b.classList.add("on");
            grid();
          };
          $("#pf").onchange = grid;
          $("#so").onchange = grid;
          grid();
        }
        if (k == "product") {
          let col = $("#sw .on").dataset.col,
            q = 1,
            v = 0;
          const p = P.find((x) => x.id == a) || P[0];
          const pm = () => {
            const n = pim(p, v);
            if (G && !RM)
              G.to("#pm img", {
                opacity: 0,
                duration: 0.25,
                onComplete() {
                  $("#pm").innerHTML = n;
                  G.from("#pm img", { opacity: 0, duration: 0.4 });
                },
              });
            else $("#pm").innerHTML = n;
          };
          $("#sw").onclick = (e) => {
            const b = e.target.closest("button");
            if (!b) return;
            $$("#sw button").forEach((x) => x.classList.remove("on"));
            b.classList.add("on");
            col = b.dataset.col;
            pm();
          };
          $$(".th button").forEach(
            (b) =>
              (b.onclick = () => {
                $$(".th button").forEach((x) => x.classList.remove("on"));
                b.classList.add("on");
                v = +b.dataset.v;
                pm();
              }),
          );
          $("#qt").onclick = (e) => {
            const b = e.target.closest("button");
            if (!b) return;
            q = Math.max(1, Math.min(9, q + +b.dataset.d));
            $("#qn").textContent = q;
          };
          $("#ad").onclick = () => add(p.id, col, q);
        }
        if (k == "home") {
          $("#nl").onsubmit = (e) => {
            e.preventDefault();
            const v = $("#ne").value.trim(),
              r = $("#nerr");
            if (!/^\S+@\S+\.\S+$/.test(v)) {
              r.className = "err";
              r.textContent =
                "Enter a valid email address, such as name@example.com.";
              return;
            }
            r.className = "err ok";
            r.textContent =
              "Thank you. This is a demo, so no subscription was created.";
            $("#ne").value = "";
          };
        }
        if (k == "contact") {
          $("#cf").onsubmit = (e) => {
            e.preventDefault();
            const f = [
              ["cn", (v) => v.length > 1, "Enter your name."],
              [
                "ce",
                (v) => /^\S+@\S+\.\S+$/.test(v),
                "Enter a valid email address.",
              ],
              ["cm", (v) => v.length > 9, "Write at least 10 characters."],
            ];
            let ok = 1;
            f.forEach(([id, t, m]) => {
              const el = $("#" + id),
                pass = t(el.value.trim());
              el.nextElementSibling.textContent = pass ? "" : m;
              if (!pass) ok = 0;
            });
            $("#cs").textContent = ok
              ? "Thank you. This demo form does not send messages."
              : "";
            if (ok) e.target.reset();
          };
        }
      }
      function anim(k) {
        if (!G || RM) return;
        if (k == "home") {
          const t = G.timeline({
            delay: INTRO ? 1.7 : 0.1,
            defaults: { ease: "power4.out" },
          });
          INTRO = 0;
          t.from("[data-h] .ln>span", {
            yPercent: 110,
            duration: 1.4,
            stagger: 0.15,
          }).from(
            ".hp",
            { y: 24, opacity: 0, duration: 1, stagger: 0.15 },
            "-=.8",
          );
          G.to(".bgz img", { scale: 1.14, duration: 22, ease: "none" });
        }
        if (window.ScrollTrigger) {
          ScrollTrigger.getAll().forEach((s) => s.kill());
          if (k == "home")
            G.to(".bgz", {
              yPercent: 8,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-h]",
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            });
          $$("[data-r]:not(h2)").forEach((el) =>
            G.from(el, {
              y: 36,
              opacity: 0,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            }),
          );
          $$("h2[data-r]").forEach((h) => {
            h.setAttribute("aria-label", h.textContent);
            h.innerHTML = h.textContent
              .split(" ")
              .map(
                (w) =>
                  `<span aria-hidden="true" style="display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.12em"><span class="wd" style="display:inline-block">${w}</span></span>`,
              )
              .join(" ");
            G.from(h.querySelectorAll(".wd"), {
              yPercent: 110,
              duration: 1.1,
              stagger: 0.06,
              ease: "power4.out",
              scrollTrigger: { trigger: h, start: "top 88%", once: true },
            });
          });
          $$("[data-clip]").forEach((el) => {
            G.fromTo(
              el,
              { clipPath: "inset(0 0 100% 0)" },
              {
                clipPath: "inset(0 0 0% 0)",
                duration: 1.3,
                ease: "power3.inOut",
                scrollTrigger: { trigger: el, start: "top 90%", once: true },
              },
            );
            el.classList.contains("wide")
              ? G.fromTo(
                  el.firstElementChild,
                  { yPercent: -7, scale: 1.18 },
                  {
                    yPercent: 7,
                    ease: "none",
                    scrollTrigger: {
                      trigger: el,
                      start: "top bottom",
                      end: "bottom top",
                      scrub: true,
                    },
                  },
                )
              : G.from(el.firstElementChild, {
                  scale: 1.25,
                  duration: 1.6,
                  ease: "power2.out",
                  scrollTrigger: { trigger: el, start: "top 90%", once: true },
                });
          });
        }
      }
      function render() {
        const h = location.hash.slice(1) || "home";
        let k = h,
          a = null;
        if (h.startsWith("product-")) {
          k = "product";
          a = h.slice(8);
        } else if (h.startsWith("collection-")) {
          k = "collection";
          a = h.slice(11);
        }
        if (!V[k]) {
          k = "home";
        }
        $("#app").innerHTML = V[k](a);
        window.scrollTo(0, 0);
        if (LN) LN.scrollTo(0, { immediate: true });
        wire(k, a);
        anim(k);
        const light = [
          "collection",
          "product",
          "story",
          "journal",
          "contact",
        ].includes(k);
        $("#hd").classList.toggle("l", light);
        $$("nav a").forEach((x) =>
          x.classList.toggle("on", x.getAttribute("href") == "#" + k),
        );
        document.title =
          "CIRCA FORM — " +
          (k == "home"
            ? "Design That Lives Beyond Time"
            : k[0].toUpperCase() + k.slice(1));
      }
      let first = 1,
        INTRO = 0;
      function intro() {
        INTRO = 1;
        const l = document.createElement("div");
        l.id = "ld";
        l.innerHTML = "<span>CIRCA FORM</span>";
        document.body.appendChild(l);
        G.timeline()
          .fromTo(
            "#ld span",
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
          )
          .to(
            "#ld",
            { yPercent: -100, duration: 1, ease: "power4.inOut" },
            "+=.3",
          )
          .add(() => l.remove());
      }
      function go() {
        $("#hd").classList.remove("mo");
        if (first || !G || RM) {
          const fi = first;
          first = 0;
          if (fi && G && !RM) intro();
          render();
          return;
        }
        G.timeline()
          .set("#ov", { pointerEvents: "auto" })
          .to("#ov", {
            y: 0,
            yPercent: -100,
            startAt: { yPercent: 0, y: "100%" },
            duration: 0.5,
            ease: "power3.in",
          })
          .add(render)
          .to("#ov", { yPercent: -200, duration: 0.5, ease: "power3.out" })
          .set("#ov", { yPercent: 0, y: "100%", pointerEvents: "none" });
      }
      addEventListener("hashchange", go);
      $("#bur").onclick = () => $("#hd").classList.toggle("mo");
      let LY = 0;
      addEventListener(
        "scroll",
        () => {
          const y = scrollY,
            h = $("#hd");
          h.classList.toggle("s", y > 60);
          h.classList.toggle(
            "hd",
            y > 500 && y > LY && !h.classList.contains("mo"),
          );
          LY = y;
        },
        { passive: true },
      );
      let LN = null;
      if (window.Lenis && G && !RM && window.ScrollTrigger) {
        LN = new Lenis({ lerp: 0.09 });
        LN.on("scroll", ScrollTrigger.update);
        G.ticker.add((t) => LN.raf(t * 1000));
        G.ticker.lagSmoothing(0);
      }
      if (G && !RM && matchMedia("(hover:hover)").matches) {
        document.addEventListener("mousemove", (e) => {
          const b = e.target.closest && e.target.closest(".btn");
          if (!b) return;
          const r = b.getBoundingClientRect();
          G.to(b, {
            x: (e.clientX - r.left - r.width / 2) * 0.18,
            y: (e.clientY - r.top - r.height / 2) * 0.28,
            duration: 0.4,
            ease: "power3.out",
          });
        });
        document.addEventListener("mouseout", (e) => {
          const b = e.target.closest && e.target.closest(".btn");
          if (b && !b.contains(e.relatedTarget))
            G.to(b, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1,.4)" });
        });
      }
      drawCart();
      go();