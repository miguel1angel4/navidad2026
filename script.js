const letterMessage = `Querida Ani:

Te deseo una feliz Navidad. Que puedas disfrutar mucho con tu familia. Disfruta de cada momento, las luces, las decoraciones, el árbol, la cena; cada detalle es importante.

Me encantaría pasar estas fechas junto a ti, presencialmente, pero por ahora no podemos y no está mal. Mi deseo por Navidad se cumplió mucho antes del 25, cuando pude volver a verte...

Me diste los mejores días y agradezco mucho cada detalle, cada atención. Estar a tu lado es lo mejor y soy el más afortunado de poder compartir esta vida contigo. Pasamos días muy hermosos, hicimos nuestra cena navideña mucho antes y nuestro pequeño intercambio de regalos. <3

Te mereces todo lo bonito de este mundo, te mereces mucho más. Sé que por ahora lo que puedo darte es expresarte mi amor mediante esta carta, pero también sé que en unos meses podré darte más detalles. Seamos pacientes, sigamos manteniendo esta bonita relación.

A pesar de que no estoy presencialmente, te siento cerca de mí y créeme que eso es lo más importante por ahora...

Hubo un momento en el que parecía complicado vernos por primera vez, pero nunca fue imposible para ambos. Ahora ya nos vamos viendo 3 veces y seguiré esforzándome para que en una Navidad futura estés a mi lado.

Te deseo lo más bonito, los mejores éxitos y ánimos, todo lo hermoso y con todas las fuerzas de mi corazón.

Te amo millones, Ani bonita.

Diossss, ¡te amo tantoooooo!

¡Feliz Navidad, chiquilla bonita! ❤️`;

const photos = [
  { src: "imagen1.jpeg", caption: "Renitos ❤️", position: [190, 205], rotation: -8 },
  { src: "imagen2.jpeg", caption: "La flor más hermosa eres tú 🩷", position: [370, 250], rotation: 7 },
  { src: "imagen3.jpeg", caption: "Amo tus ojos 💘", position: [225, 345], rotation: 5 },
  { src: "imagen4.jpeg", caption: "Una sonrisa inolvidable 💓", position: [390, 420], rotation: -6 },
  { src: "imagen5.jpeg", caption: "ternurita 💕", position: [145, 470], rotation: 8 }
];

const ornamentPositions = [
  [285,155,"gold"],[330,188,"red"],[235,220,"cream"],[420,238,"gold"],
  [185,290,"red"],[292,275,"cream"],[350,320,"gold"],[155,350,"gold"],
  [455,365,"red"],[250,390,"cream"],[325,430,"gold"],[210,465,"red"],
  [375,475,"cream"],[278,510,"red"],[105,520,"gold"],[470,525,"cream"],
  [440,300,"gold"],[120,410,"red"],[350,210,"cream"],[205,545,"gold"]
];

const lightPositions = [
  [275,122],[320,145],[232,180],[378,205],[270,224],[175,260],[420,278],
  [220,305],[330,335],[130,360],[470,385],[285,372],[380,420],[205,445],
  [445,470],[155,490],[330,500],[245,530],[390,550],[105,545]
];

function buildTreeDecorations() {
  const ornaments = document.getElementById("ornaments");
  ornamentPositions.forEach(([left, top, color], index) => {
    const ornament = document.createElement("span");
    ornament.className = `ornament ${color}${index % 5 === 0 ? " small" : ""}`;
    ornament.style.left = `${left}px`;
    ornament.style.top = `${top}px`;
    ornaments.appendChild(ornament);
  });

  lightPositions.forEach(([left, top], index) => {
    const light = document.createElement("span");
    light.className = "tree-light";
    light.style.left = `${left}px`;
    light.style.top = `${top}px`;
    light.style.setProperty("--speed", `${1.6 + (index % 4) * .35}s`);
    light.style.setProperty("--delay", `${-(index % 5) * .42}s`);
    ornaments.appendChild(light);
  });
}

function buildPhotoOrnaments() {
  const container = document.getElementById("photo-ornaments");
  photos.forEach((photo, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "photo-ornament";
    button.style.left = `${photo.position[0] - 59}px`;
    button.style.top = `${photo.position[1]}px`;
    button.style.setProperty("--rotation", `${photo.rotation}deg`);
    button.style.setProperty("--delay", `${index * -.7}s`);
    button.setAttribute("aria-label", `Ampliar fotografía: ${photo.caption}`);
    button.innerHTML = `<img src="${photo.src}" alt="${photo.caption}" loading="eager"><span>${photo.caption}</span>`;
    button.addEventListener("click", () => openPhoto(photo));
    container.appendChild(button);
  });
}

function openPhoto(photo) {
  const modal = document.getElementById("photo-modal");
  document.getElementById("modal-image").src = photo.src;
  document.getElementById("modal-image").alt = photo.caption;
  document.getElementById("modal-caption").textContent = photo.caption;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("modal-close").focus();
}

function closePhoto() {
  const modal = document.getElementById("photo-modal");
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function setupLetter() {
  const copy = document.getElementById("letter-copy");
  copy.innerHTML = letterMessage.split("\n\n").map(paragraph => `<p>${paragraph}</p>`).join("");
  const overlay = document.getElementById("letter-overlay");
  const envelope = document.getElementById("letter-envelope");
  const openButton = document.getElementById("open-letter");
  const sealButton = document.getElementById("open-letter-seal");
  const closeButton = document.getElementById("close-letter");
  const overlayCloseButton = document.getElementById("letter-overlay-close");

  openButton.addEventListener("click", () => {
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    sealButton.focus();
  });

  sealButton.addEventListener("click", () => {
    overlay.classList.add("has-open-letter");
    envelope.classList.add("is-open");
    closeButton.focus();
  });

  function closeLetter() {
    envelope.classList.remove("is-open");
    overlay.classList.remove("has-open-letter");
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    openButton.focus();
  }

  closeButton.addEventListener("click", closeLetter);
  overlayCloseButton.addEventListener("click", closeLetter);
  overlay.addEventListener("click", event => {
    if (event.target === overlay) closeLetter();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && overlay.classList.contains("is-open")) closeLetter();
  });
}

function setupSnow() {
  const canvas = document.getElementById("snow-canvas");
  const context = canvas.getContext("2d");
  let flakes = [];
  let width = 0;
  let height = 0;

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.min(90, Math.max(35, Math.floor(width / 18)));
    flakes = Array.from({ length: count }, () => createFlake(true));
  }

  function createFlake(randomY) {
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -10,
      radius: Math.random() * 1.7 + .35,
      speed: Math.random() * .55 + .18,
      drift: Math.random() * .35 - .175,
      alpha: Math.random() * .45 + .12
    };
  }

  function animate() {
    context.clearRect(0, 0, width, height);
    flakes.forEach((flake, index) => {
      flake.y += flake.speed;
      flake.x += flake.drift;
      if (flake.y > height + 10) flakes[index] = createFlake(false);
      if (flake.x > width + 10) flake.x = -10;
      if (flake.x < -10) flake.x = width + 10;
      context.beginPath();
      context.fillStyle = `rgba(255, 250, 240, ${flake.alpha})`;
      context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      context.fill();
    });
    requestAnimationFrame(animate);
  }

  window.addEventListener("resize", resize);
  resize();
  animate();
}

function setupControls() {
  document.getElementById("discover-button").addEventListener("click", () => {
    document.getElementById("welcome").classList.add("is-opening");
    document.getElementById("experience").classList.add("is-visible");
  });

  const lightToggle = document.getElementById("light-toggle");
  lightToggle.addEventListener("click", () => {
    const tree = document.getElementById("tree");
    const isOn = lightToggle.classList.toggle("is-on");
    tree.classList.toggle("lights-off", !isOn);
    lightToggle.setAttribute("aria-pressed", String(isOn));
    lightToggle.setAttribute("aria-label", isOn ? "Apagar luces" : "Encender luces");
    lightToggle.querySelector(".toggle-label").textContent = isOn ? "Luces encendidas" : "Luces apagadas";
  });

  document.querySelectorAll(".gift").forEach(gift => {
    gift.addEventListener("click", () => {
      const message = document.getElementById("gift-message");
      message.textContent = gift.dataset.message;
      message.classList.add("is-visible");
      clearTimeout(window.giftMessageTimer);
      window.giftMessageTimer = setTimeout(() => message.classList.remove("is-visible"), 2600);
    });
  });

  document.getElementById("modal-close").addEventListener("click", closePhoto);
  document.getElementById("photo-modal").addEventListener("click", event => {
    if (event.target.id === "photo-modal") closePhoto();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && document.getElementById("photo-modal").classList.contains("is-open")) closePhoto();
  });
}

document.querySelectorAll("img").forEach(image => {
  image.addEventListener("error", () => image.closest(".photo-ornament")?.classList.add("image-error"));
});

buildTreeDecorations();
buildPhotoOrnaments();
setupLetter();
setupSnow();
setupControls();
