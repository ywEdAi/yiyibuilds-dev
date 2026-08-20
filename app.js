(function () {
  const data = window.YI_BUILDS;
  const world = document.querySelector("#world");
  const roomLabel = document.querySelector("#current-room-label");
  const buildShelf = document.querySelector("#build-shelf");
  const detailLayer = document.querySelector("#detail-layer");
  const smallLayer = document.querySelector("#small-layer");
  const aboutLayer = document.querySelector("#about-layer");
  const threadLayer = document.querySelector("#thread-layer");
  const thinkingObject = document.querySelector("#thinking-object");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let currentRoom = "home";
  let moving = false;
  let pointerStart = null;
  let lastFocus = null;

  function renderBuilds() {
    buildShelf.innerHTML = data.builds.map((build) => `
      <button class="build-object" type="button" data-build="${build.id}" data-color="${build.color}">
        <small>${build.index}<br>${build.type}</small>
        <strong>${build.title}</strong>
        <p>${build.question}</p>
        <em>UNFOLD OBJECT +</em>
        <i class="object-art" aria-hidden="true"></i>
      </button>
    `).join("");
  }

  function goTo(roomName) {
    const room = data.rooms[roomName];
    if (!room || roomName === currentRoom || moving || hasOpenLayer()) return;
    moving = true;
    world.classList.add("is-moving");
    document.querySelector(`[data-room="${currentRoom}"]`).classList.remove("is-current");
    currentRoom = roomName;
    document.body.dataset.room = roomName;
    roomLabel.textContent = room.label;
    world.style.transform = `translate3d(${-room.x * 100}vw, ${-room.y * 100}svh, 0)`;
    document.querySelector(`[data-room="${currentRoom}"]`).classList.add("is-current");
    document.querySelectorAll("[data-map-room]").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.mapRoom === currentRoom);
    });
    window.setTimeout(() => {
      moving = false;
      world.classList.remove("is-moving");
    }, reducedMotion.matches ? 20 : 920);
  }

  function hasOpenLayer() {
    return [detailLayer, smallLayer, aboutLayer, threadLayer].some((layer) => !layer.hidden);
  }

  function openLayer(layer, trigger) {
    lastFocus = trigger || document.activeElement;
    layer.hidden = false;
    document.body.classList.add("layer-open");
    const close = layer.querySelector("[data-close-detail], [data-close-small], [data-close-about], [data-close-thread]");
    if (close) window.setTimeout(() => close.focus(), 20);
  }

  function closeLayer(layer) {
    layer.hidden = true;
    document.body.classList.remove("layer-open");
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  function openBuild(id, trigger) {
    const build = data.builds.find((item) => item.id === id);
    if (!build) return;
    document.querySelector("#detail-index").textContent = build.index;
    document.querySelector("#detail-title").textContent = build.title;
    document.querySelector("#detail-question").textContent = build.question;
    document.querySelector("#detail-description").textContent = build.description;
    document.querySelector("#detail-tags").innerHTML = build.tags.map((tag) => `<span>${tag}</span>`).join("");
    const artifact = document.querySelector("#detail-artifact");
    artifact.dataset.color = build.color;
    const link = document.querySelector("#detail-link");
    link.href = build.link;
    link.target = "_blank";
    link.rel = "noopener";
    link.innerHTML = `${build.cta} <span>↗</span>`;
    openLayer(detailLayer, trigger);
  }

  function openThread(id, trigger) {
    const thread = data.threads[id];
    if (!thread) return;
    document.querySelector("#thread-number").textContent = thread.number;
    document.querySelector("#thread-title").textContent = thread.title;
    document.querySelector("#thread-copy").textContent = thread.copy;
    document.querySelector("#thread-questions").innerHTML = thread.questions.map((question) => `<span>${question}</span>`).join("");
    openLayer(threadLayer, trigger);
  }

  function directionFromHome(dx, dy) {
    if (Math.abs(dx) > Math.abs(dy)) return dx > 0 ? "think" : "make";
    return dy > 0 ? "share" : "now";
  }

  function handleDirectionalInput(dx, dy, target) {
    if (moving || hasOpenLayer()) return false;
    if (currentRoom === "home") {
      goTo(directionFromHome(dx, dy));
      return true;
    }
    if (currentRoom === "make" && dx > 0) { goTo("home"); return true; }
    if (currentRoom === "think" && dx < 0) { goTo("home"); return true; }
    if (currentRoom === "now" && dy > 0) {
      const shell = target.closest?.(".room-shell");
      if (!shell || shell.scrollTop + shell.clientHeight >= shell.scrollHeight - 2) { goTo("home"); return true; }
    }
    if (currentRoom === "share" && dy < 0) {
      const shell = target.closest?.(".room-shell");
      if (!shell || shell.scrollTop <= 2) { goTo("home"); return true; }
    }
    return false;
  }

  document.addEventListener("click", (event) => {
    const go = event.target.closest("[data-go]");
    if (go) goTo(go.dataset.go);

    const build = event.target.closest("[data-build]");
    if (build) openBuild(build.dataset.build, build);

    const thread = event.target.closest("[data-thread]");
    if (thread) openThread(thread.dataset.thread, thread);

    if (event.target.closest("[data-open-small]")) openLayer(smallLayer, event.target.closest("[data-open-small]"));
    if (event.target.closest("[data-open-about]")) openLayer(aboutLayer, event.target.closest("[data-open-about]"));
    if (event.target.closest("[data-close-detail]")) closeLayer(detailLayer);
    if (event.target.closest("[data-close-small]")) closeLayer(smallLayer);
    if (event.target.closest("[data-close-about]")) closeLayer(aboutLayer);
    if (event.target.closest("[data-close-thread]")) closeLayer(threadLayer);
  });

  document.querySelectorAll("[data-idea]").forEach((button) => {
    const setIdea = () => { thinkingObject.dataset.mode = button.dataset.idea; };
    button.addEventListener("mouseenter", setIdea);
    button.addEventListener("focus", setIdea);
  });

  window.addEventListener("wheel", (event) => {
    const dx = Math.abs(event.deltaX) > 10 ? event.deltaX : 0;
    const dy = Math.abs(event.deltaY) > 10 ? event.deltaY : 0;
    if (!dx && !dy) return;
    if (handleDirectionalInput(dx, dy, event.target)) event.preventDefault();
  }, { passive: false });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      const open = [detailLayer, smallLayer, aboutLayer, threadLayer].find((layer) => !layer.hidden);
      if (open) closeLayer(open);
      else if (currentRoom !== "home") goTo("home");
      return;
    }
    if (hasOpenLayer() || ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
    const directions = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1]
    };
    if (directions[event.key]) {
      const [dx, dy] = directions[event.key];
      if (handleDirectionalInput(dx, dy, document.body)) event.preventDefault();
    }
  });

  window.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse") return;
    pointerStart = { x: event.clientX, y: event.clientY };
  }, { passive: true });

  window.addEventListener("pointerup", (event) => {
    if (!pointerStart || event.pointerType === "mouse") return;
    const dx = pointerStart.x - event.clientX;
    const dy = pointerStart.y - event.clientY;
    pointerStart = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 52) return;
    handleDirectionalInput(dx, dy, event.target);
  }, { passive: true });

  if (window.location.protocol === "file:") {
    document.querySelectorAll('a[href="/portfolio/"]').forEach((link) => {
      link.href = "../yi-portfolio-site/index.html";
    });
  }

  renderBuilds();
  document.body.dataset.room = currentRoom;
})();
