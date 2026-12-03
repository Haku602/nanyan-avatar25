const { questions, people, base, frames, easterEgg } = siteData;
const app = document.querySelector("#app");
const homeLink = document.querySelector("#home-link");
const photoSize = 1024;
const commonGroups = ["北大红", "彩色", "国风", "校园建筑", "深圳"];
// Each mark is a frame on the cover, in a 460 × 285 composition (x, y, width, tilt).
const coverMarks = [
  [29,86,35,-17], [49,58,42,-10], [80,39,37,8], [112,30,46,-9],
  [146,36,38,12], [172,55,44,17], [182,87,40,-9], [171,119,39,11],
  [147,146,36,-13], [119,166,44,-17], [88,187,38,-5], [59,211,42,-13],
  [32,238,45,-8], [66,243,36,6], [96,241,39,8], [128,240,37,-5],
  [159,237,38,8], [191,231,42,-12],
  [421,23,39,10], [386,28,38,-10], [352,29,46,4], [317,30,38,-6],
  [290,39,42,8], [284,74,36,6], [275,109,43,9], [309,105,38,-11],
  [342,104,45,-5], [375,114,38,14], [399,136,40,17], [413,165,44,-8],
  [410,198,37,12], [392,225,42,11], [363,242,38,-8], [330,247,42,8],
  [298,240,37,-5], [269,222,39,-13]
];
// These open-edged designs sit alongside the strokes so the numeral stays legible.
const coverAccents = [
  ["red2", 15,110,27,-14], ["red4", 153,91,27,13], ["ink1", 108,196,34,-16],
  ["ink2", 178,252,33,4], ["color2", 421,53,32,8],
  ["shenzhen1", 301,133,31,-8], ["shenzhen2", 365,218,29,12]
];
// Tile order in assets/frame-previews-v1.webp, left to right in seven columns.
const previewTiles = [
  "red1", "red2", "red3", "red4", "ink1", "ink2", "ink3",
  "color1", "color2", "shenzhen1", "shenzhen2", "shenzhen3", "shenzhen4", "building1",
  "building2", "building3", "building4", "building5", "building6", "lsip-bear", "lcor-bear",
  "gcor-bear", "gsop-bear", "gcip-bear", "lsir-bear", "lsip-dragon", "lcor-dragon", "gcor-dragon",
  "gsop-dragon", "gcip-dragon", "lsir-dragon", "yumm-1", "meow-1", "ahhh-1", "wait-1",
  "zzzz-1", "calm-1", "wait-2", "calm-2", "meow-2", "zzzz-2", "ahhh-2",
  "yumm-2"
];
const frameLoads = new Map();
window.frameImages = Object.create(null);

let screen = "home";
let answers = [];
let questionIndex = 0;
let resultCode = null;
let resultFrame = null;
let editor = null;
let advanceTimer = null;

function grade(selections) {
  const totals = Object.create(null);
  const marks = selections.map((choice, index) => questions[index].options[choice].scores);
  for (const scores of marks) {
    for (const [code, value] of Object.entries(scores)) totals[code] = (totals[code] || 0) + value;
  }
  const eggs = easterEgg.codes.filter(code => totals[code] >= easterEgg.threshold);
  eggs.sort((a, b) => {
    if (totals[a] !== totals[b]) return totals[b] - totals[a];
    for (const number of easterEgg.tieQuestions) {
      const scores = marks[number - 1];
      const difference = (scores[b] || 0) - (scores[a] || 0);
      if (difference) return difference;
    }
    return 0;
  });
  if (eggs.length) return eggs[0];
  const direction = ["LG", "SC", "IO", "PR"].map(([positive, negative]) =>
    (totals[positive] || 0) - (totals[negative] || 0)
  );
  let bestCode;
  let bestScore = -Infinity;
  // When dot products are equal, retain the order of the document's matching table.
  for (const [code, vector] of Object.entries(base)) {
    const score = direction.reduce((sum, value, index) => sum + value * vector[index], 0);
    if (score > bestScore) {
      bestScore = score;
      bestCode = code;
    }
  }
  return bestCode;
}

function framePreview(frame) {
  const index = previewTiles.indexOf(frame.asset);
  if (index < 0) {
    return `<img class="frame-preview" src="assets/${frame.asset}.webp" alt="" width="240" height="240" draggable="false">`;
  }
  const x = (index % 7) * 100 / 6;
  const y = Math.floor(index / 7) * 100 / 6;
  return `<span class="frame-preview frame-tile" style="background-position:${x}% ${y}%" aria-hidden="true"></span>`;
}

function decodeImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

function loadFrame(frame) {
  const asset = frame.asset;
  if (!frameLoads.has(asset)) {
    // A data URL keeps Canvas export available when index.html is opened from disk.
    const request = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "assets/" + asset + ".js";
      script.onload = () => {
        script.remove();
        const src = window.frameImages[asset];
        delete window.frameImages[asset];
        if (src) resolve(decodeImage(src));
        else reject(new Error("Frame data unavailable"));
      };
      script.onerror = () => {
        script.remove();
        reject(new Error("Frame failed to load"));
      };
      document.head.append(script);
    }).catch(error => {
      frameLoads.delete(asset);
      throw error;
    });
    frameLoads.set(asset, request);
  }
  return frameLoads.get(asset);
}

function anniversaryMosaic() {
  const accents = new Map(coverAccents.map(([asset, ...mark]) => [asset, mark]));
  const bodyFrames = frames.filter(frame => !accents.has(frame.asset));
  // Alternate styles along both strokes, using each design once.
  const placements = coverMarks.map((mark, i) => [bodyFrames[(i * 13) % bodyFrames.length], mark]);
  for (const frame of frames) {
    if (accents.has(frame.asset)) placements.push([frame, accents.get(frame.asset)]);
  }
  return placements.map(([frame, [x, y, width, tilt]]) => {
    return `<span class="mosaic-frame" style="left:${x / 460 * 100}%;top:${y / 285 * 100}%;width:${width / 460 * 100}%;--tilt:${tilt}deg">
      ${framePreview(frame)}
    </span>`;
  }).join("");
}

function homeView() {
  return `
    <section class="home">
      <h1 class="cover-title"><span class="title-first">南燕</span><span class="title-last">头像工坊</span></h1>
      <div class="routes">
        <button class="route route-primary" type="button" data-action="start">测测南燕人格</button>
        <button class="route route-direct" type="button" data-action="direct">直接制作头像</button>
      </div>
      <div class="showcase" role="img" aria-label="${frames.length} 款头像框拼成的数字 25">
        <div class="anniversary-mosaic" aria-hidden="true">${anniversaryMosaic()}</div>
      </div>
    </section>`;
}

function quizView() {
  const current = questions[questionIndex];
  const number = questionIndex + 1;
  return `
    <section class="flow">
      <div class="panel">
        <p class="progress-label"><span>校园人格测试</span><span>第 ${number} / ${questions.length} 题</span></p>
        <div class="progress-track" aria-hidden="true"><span style="width:${number / questions.length * 100}%"></span></div>
        <h1 class="question">${current.prompt}</h1>
        <div class="options" role="group" aria-label="选择一个答案">
          ${current.options.map((option, index) => `
            <button class="option" type="button" data-action="answer" data-index="${index}" aria-pressed="${answers[questionIndex] === index}">
              <b>${"ABCD"[index]}</b><span>${option.text}</span>
            </button>`).join("")}
        </div>
        <div class="flow-actions">
          <button class="secondary" type="button" data-action="previous">${questionIndex === 0 ? "返回" : "上一题"}</button>
        </div>
      </div>
    </section>`;
}

function resultView() {
  const person = people[resultCode];
  return `
    <section class="flow">
      <div class="panel">
        <p class="eyebrow">${easterEgg.codes.includes(resultCode) ? "彩蛋人格" : "你的南燕人格"} · ${resultCode}</p>
        <h1 class="screen-title">${person.name}</h1>
        <p class="result-description">${person.description}</p>
        <div class="tags">${person.keywords.map(word => `<span class="tag">${word}</span>`).join("")}</div>
        <div class="frames result-pair" id="result-frames" role="group" aria-label="选择专属头像框"></div>
        <div class="flow-actions">
          <div class="result-navigation">
            <button class="secondary" type="button" data-action="previous">上一题</button>
            <button class="quiet" type="button" data-action="start">重新测试</button>
          </div>
          <button class="primary" type="button" data-action="personal">制作头像</button>
        </div>
      </div>
    </section>`;
}

function editorView() {
  return `
    <section class="editor">
      ${editor.person ? `<p class="eyebrow">${people[editor.person].name} · ${editor.person}</p>` : ""}
      <h1 class="screen-title">制作南燕头像</h1>
      <div class="editor-grid">
        <div class="panel preview-box">
          <div class="photo-stage">
            <canvas id="avatar" width="${photoSize}" height="${photoSize}" role="img" aria-label="头像合成预览"></canvas>
            <div class="photo-frame-preview" id="photo-frame-preview" aria-hidden="true" hidden></div>
            <button class="photo-hint" id="photo-hint" type="button" data-action="photo">＋ 添加照片</button>
          </div>
          <div class="photo-tools">
            <input id="photo-file" type="file" accept="image/*" hidden>
            <button class="secondary" type="button" data-action="photo" id="photo-button" hidden>更换照片</button>
            <label id="zoom-row" hidden>缩放照片 <input id="zoom" type="range" min="1" max="3" step="0.01" value="${editor.zoom}"></label>
            <small id="move-tip" hidden>拖动图片可调整位置</small>
            <p class="photo-error" id="photo-error" role="status" hidden></p>
          </div>
        </div>
        <div class="panel gallery">
          <h2>选择头像框</h2>
          <div class="tabs" id="frame-tabs" role="group" aria-label="头像框分类" ${editor.person ? "hidden" : ""}></div>
          <div class="frames" id="frame-list" role="group" aria-label="头像框样式"></div>
          <button class="primary export-action" id="export-button" type="button" data-action="export" disabled>生成头像</button>
        </div>
      </div>
    </section>`;
}

function saveView() {
  const canShare = editor.shareFile && typeof navigator.share === "function" && navigator.canShare?.({files: [editor.shareFile]});
  const canCopy = typeof ClipboardItem !== "undefined" && navigator.clipboard?.write;
  const appleMobile = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const saveHint = canShare
    ? (appleMobile ? "点「保存或分享」后，在系统菜单中选「存储图像」。" : "点「保存或分享」可打开系统菜单。")
    : (appleMobile ? "下载后，在「文件」中打开图片，点「分享 → 存储图像」。若微信无法下载，可从右上角菜单用 Safari 打开活动页后再制作。" : "");
  return `
    <section class="flow">
      <div class="panel">
        <div class="save-greeting">
          <img src="assets/anniversary-logo-color.png" width="433" height="191" alt="">
          <h1 class="screen-title">智启新程</h1>
          <p>北京大学深圳研究生院祝您前程似锦，所行皆坦途。</p>
        </div>
        <img class="save-image" src="${editor.output}" alt="已生成的南燕头像">
        <div class="save-tools">
          ${canShare ? '<button class="primary" type="button" data-action="share-image">保存或分享</button>' : ""}
          <a class="${canShare ? "secondary" : "primary"}" href="${editor.output}" download="南燕头像.png">下载图片</a>
          ${canCopy ? '<button class="quiet" type="button" data-action="copy-image">复制图片</button>' : ""}
        </div>
        <p class="save-tip" id="save-status" role="status">${saveHint}</p>
        <button class="quiet" type="button" data-action="edit">返回编辑</button>
      </div>
    </section>`;
}

function show(view, focus = true) {
  const draw = { home: homeView, quiz: quizView, result: resultView, editor: editorView, save: saveView };
  clearTimeout(advanceTimer);
  advanceTimer = null;
  if (screen === "save" && editor?.output) {
    URL.revokeObjectURL(editor.output);
    editor.output = "";
    editor.shareFile = null;
  }
  screen = view;
  document.body.dataset.view = view;
  app.innerHTML = draw[view]();
  homeLink.hidden = view === "home";
  if (view === "result") showResultGallery();
  if (view === "editor") setupEditor();
  localize(app);
  if (focus) {
    const heading = app.querySelector("h1");
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

function openEditor(person, preferredFrame) {
  const available = frames.filter(frame => person
    ? frame.person === person
    : !frame.person);
  const groups = person ? ["专属头像框"] : commonGroups;
  const selected = preferredFrame ?? available.find(frame => frame.group === groups[0]);
  editor = {
    person, available, groups, group: selected.group, selected,
    overlay: null, photo: null, zoom: 1, x: 0, y: 0, output: ""
  };
  show("editor");
}

function frameButtons(available, selected, action) {
  return available.map(frame => `<button class="frame" type="button" data-action="${action}" data-id="${frame.id}" aria-pressed="${frame === selected}">
    ${framePreview(frame)}<span>${frame.name}</span>
  </button>`).join("");
}

function showResultGallery() {
  const available = frames.filter(frame => frame.person === resultCode);
  document.querySelector("#result-frames").innerHTML = frameButtons(available, resultFrame, "result-frame");
  localize(document.querySelector("#result-frames"));
}

function showGallery() {
  document.querySelector("#frame-tabs").innerHTML = editor.groups.map((group, index) => `
    <button class="tab" type="button" data-action="group" data-index="${index}" aria-pressed="${group === editor.group}">${group}</button>
  `).join("");
  const available = editor.available.filter(frame => frame.group === editor.group);
  document.querySelector("#frame-list").innerHTML = frameButtons(available, editor.selected, "frame");
  localize(document.querySelector(".gallery"));
}

function photoError(message) {
  const error = document.querySelector("#photo-error");
  error.textContent = message;
  localize(error);
  error.hidden = !message;
}

function renderAvatar() {
  const canvas = document.querySelector("#avatar");
  const context = canvas.getContext("2d");
  context.clearRect(0, 0, photoSize, photoSize);
  if (editor.photo) {
    const source = editor.photo;
    const scale = Math.max(photoSize / source.naturalWidth, photoSize / source.naturalHeight) * editor.zoom;
    const width = source.naturalWidth * scale;
    const height = source.naturalHeight * scale;
    // Let either edge cross the canvas while keeping the photo under its center.
    const maxX = width / 2;
    const maxY = height / 2;
    editor.x = Math.min(maxX, Math.max(-maxX, editor.x));
    editor.y = Math.min(maxY, Math.max(-maxY, editor.y));
    context.fillStyle = "#f4ecdf";
    context.fillRect(0, 0, photoSize, photoSize);
    context.drawImage(source, (photoSize - width) / 2 + editor.x, (photoSize - height) / 2 + editor.y, width, height);
  }
  if (editor.overlay) context.drawImage(editor.overlay, 0, 0, photoSize, photoSize);
  const preview = document.querySelector("#photo-frame-preview");
  preview.hidden = Boolean(editor.overlay);
  if (!preview.hidden && preview.dataset.asset !== editor.selected.asset) {
    preview.innerHTML = framePreview(editor.selected);
    preview.dataset.asset = editor.selected.asset;
  }
  canvas.parentElement.classList.toggle("has-photo", Boolean(editor.photo));
  document.querySelector("#photo-hint").hidden = Boolean(editor.photo);
  document.querySelector("#zoom-row").hidden = !editor.photo;
  document.querySelector("#move-tip").hidden = !editor.photo;
  document.querySelector("#photo-button").hidden = !editor.photo;
  document.querySelector("#export-button").disabled = !(editor.photo && editor.overlay);
}

async function setFrame(frame) {
  const activeEditor = editor;
  editor.selected = frame;
  editor.overlay = null;
  photoError("");
  renderAvatar();
  try {
    const image = await loadFrame(frame);
    if (screen !== "editor" || editor !== activeEditor || editor.selected !== frame) return;
    editor.overlay = image;
    renderAvatar();
  } catch {
    if (screen === "editor" && editor === activeEditor && editor.selected === frame) {
      photoError("头像框加载失败，请再点一次该头像框。");
    }
  }
}

function setupEditor() {
  const canvas = document.querySelector("#avatar");
  const file = document.querySelector("#photo-file");
  const zoom = document.querySelector("#zoom");
  const activeEditor = editor;
  let drag = null;
  let photoRequest = 0;
  showGallery();
  renderAvatar();
  if (!editor.overlay) setFrame(editor.selected);
  file.addEventListener("change", async () => {
    const selected = file.files[0];
    file.value = "";
    if (!selected) return;
    const attempt = ++photoRequest;
    const url = URL.createObjectURL(selected);
    try {
      const photo = await decodeImage(url);
      if (screen !== "editor" || editor !== activeEditor || !canvas.isConnected || attempt !== photoRequest) return;
      editor.photo = photo;
      editor.zoom = 1;
      editor.x = editor.y = 0;
      zoom.value = "1";
      photoError("");
      renderAvatar();
    } catch {
      if (canvas.isConnected && attempt === photoRequest) photoError("无法读取这张照片，请选择 JPG 或 PNG 图片。");
    } finally {
      URL.revokeObjectURL(url);
    }
  });
  zoom.addEventListener("input", () => {
    editor.zoom = Number(zoom.value);
    renderAvatar();
  });
  canvas.addEventListener("pointerdown", event => {
    if (!editor.photo || drag || event.button !== 0) return;
    canvas.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
  });
  canvas.addEventListener("pointermove", event => {
    if (drag?.id !== event.pointerId) return;
    const ratio = photoSize / canvas.getBoundingClientRect().width;
    editor.x += (event.clientX - drag.x) * ratio;
    editor.y += (event.clientY - drag.y) * ratio;
    drag.x = event.clientX;
    drag.y = event.clientY;
    renderAvatar();
  });
  canvas.addEventListener("lostpointercapture", () => { drag = null; });
}

function selectGroup(index) {
  editor.group = editor.groups[index];
  const first = editor.available.find(frame => frame.group === editor.group);
  if (editor.selected.group !== editor.group) setFrame(first);
  showGallery();
  document.querySelectorAll("#frame-tabs button")[index].focus({ preventScroll: true });
}

function selectFrame(id) {
  const frame = editor.available.find(item => item.id === id);
  for (const option of document.querySelectorAll("#frame-list button")) {
    option.setAttribute("aria-pressed", String(option.dataset.id === id));
  }
  setFrame(frame);
}

function exportAvatar() {
  if (!editor.photo || !editor.overlay) return;
  const canvas = document.querySelector("#avatar");
  try {
    canvas.toBlob(blob => {
      if (!canvas.isConnected) return;
      if (!blob) return photoError("图片生成失败，请重试。");
      editor.output = URL.createObjectURL(blob);
      editor.shareFile = typeof File === "function" ? new File([blob], "南燕头像.png", {type: blob.type}) : blob;
      show("save");
    }, "image/png");
  } catch {
    photoError("生成失败，请重新选择照片后再试。");
  }
}

async function saveToDevice(action) {
  const status = document.querySelector("#save-status");
  try {
    if (action === "share-image") {
      const file = new File([editor.shareFile], translated("南燕头像.png"), {type: "image/png"});
      await navigator.share({files: [file]});
    } else {
      await navigator.clipboard.write([new ClipboardItem({"image/png": editor.shareFile})]);
      status.textContent = "图片已复制。可粘贴到备忘录，再点图片的分享菜单保存。";
    }
  } catch (error) {
    if (error.name !== "AbortError") status.textContent = "当前浏览器未能完成操作。可点「下载图片」，或在 Safari 中打开活动页后重新制作并保存。";
  }
  localize(status);
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  switch (button.dataset.action) {
    case "language": toggleLanguage(); break;
    case "home":
      show("home");
      editor = null;
      break;
    case "start":
      answers = [];
      questionIndex = 0;
      resultCode = null;
      show("quiz");
      break;
    case "direct": openEditor(null); break;
    case "answer":
      if (advanceTimer !== null) break;
      answers[questionIndex] = Number(button.dataset.index);
      for (const option of app.querySelectorAll(".option")) option.setAttribute("aria-pressed", String(option === button));
      advanceTimer = setTimeout(() => {
        if (questionIndex + 1 === questions.length) {
          resultCode = grade(answers);
          resultFrame = frames.find(frame => frame.person === resultCode);
          show("result");
        } else {
          questionIndex++;
          show("quiz");
        }
      }, 170);
      break;
    case "previous":
      if (screen === "result") show("quiz");
      else if (questionIndex > 0) {
        questionIndex--;
        show("quiz");
      } else show("home");
      break;
    case "result-frame":
      resultFrame = frames.find(frame => frame.id === button.dataset.id);
      for (const choice of app.querySelectorAll("#result-frames .frame")) choice.setAttribute("aria-pressed", String(choice === button));
      break;
    case "personal": openEditor(resultCode, resultFrame); break;
    case "photo": document.querySelector("#photo-file").click(); break;
    case "group": selectGroup(Number(button.dataset.index)); break;
    case "frame": selectFrame(button.dataset.id); break;
    case "export": exportAvatar(); break;
    case "share-image":
    case "copy-image": saveToDevice(button.dataset.action); break;
    case "edit": show("editor"); break;
  }
});

show("home", false);
applyLanguage();
