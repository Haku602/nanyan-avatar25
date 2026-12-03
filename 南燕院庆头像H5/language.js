// English copy shares the quiz order and personality codes with data.js.
const englishQuestions = [
  [
    "You have a rare Saturday afternoon with no classes or lab meetings. Where would we find you?",
    "At my desk, in the computer lab or in a study room, making the most of the quiet to code, run an experiment or write.",
    "Out on the University Town greenway, by Jing Lake or exploring a new corner of Shenzhen.",
    "In bed with the curtains drawn. I’m in power-saving mode until dinner.",
    "On the metro to try a little restaurant I’ve had bookmarked for ages."
  ],
  [
    "You leave class or the lab after a long day. What’s your first instinct?",
    "Check the campus cats’ usual spots and reach for the treats in my bag.",
    "Keep puzzling over that error or idea and plan what to try tomorrow.",
    "Open a delivery app or message my dinner group. I’ve earned a good meal.",
    "Put on my headphones and enjoy the evening breeze as my mind unwinds."
  ],
  [
    "A new presentation, event or course project lands on your desk. How do you start?",
    "Draw up an outline, break it into steps and give each one a deadline.",
    "Brainstorm wild ideas and visual styles until something grabs me.",
    "Joke with a friend about losing more hair, have a laugh, then get started.",
    "File the brief away. The deadline is still days off."
  ],
  [
    "What would we find most often in your camera roll or notes?",
    "Neat to-do lists, screenshots of research notes and error logs.",
    "Flashes of inspiration, sunsets and layouts or colours I want to try.",
    "Reviews of new canteen dishes, saved restaurant picks and food photos.",
    "Campus cats napping, nose-to-lens close-ups and snapshots from feeding time."
  ],
  [
    "After days of meetings and socialising, how much energy do you have for the weekend?",
    "My social battery is empty. I want to read, write or daydream alone.",
    "Plenty! I’m already thinking about next week’s get-together.",
    "I need to sleep for half a day before I can even think about rebooting.",
    "Invite me out for a feast and I’m fully recharged as soon as we sit down."
  ],
  [
    "On a tree-lined campus path, you run into someone you’ve only met once. What do you do?",
    "Look at my phone or put on my headphones and hope to skip the small talk.",
    "Smile, nod and ask what they’ve been up to.",
    "Miss them entirely because I’ve spotted a cat sunbathing.",
    "Give a polite nod. I’m just as happy to say hello as to walk on."
  ],
  [
    "A paper, presentation or project is due in a week. How far along are you?",
    "More than halfway. I’ve left time to polish it and check for gaps.",
    "Lots of research and a grand plan, but only a few lines on the page.",
    "Barely started. A night or two won’t make much difference yet.",
    "I do a little every day and switch off once I’ve done my share."
  ],
  [
    "If your campus life were a computer, how would it run?",
    "Tidy background processes, a steady schedule and a nice cool CPU.",
    "A dozen tabs open, exploring everything, then full-speed rendering when it counts.",
    "Usually in sleep mode, hitting 100% CPU just before the deadline.",
    "Unremarkable by day, surprisingly powerful when late-night focus kicks in."
  ]
];
const englishPeople = {
  "LSIP": [
    "The Night Watcher",
    "When the lab lights are still on late at night, chances are you’re there.",
    "Deep focus",
    "Papers first"
  ],
  "LCOR": [
    "The Academic Surfer",
    "You love following a fresh idea, even when the original task has to wait.",
    "Big ideas",
    "Deadlines",
    "Multitasking"
  ],
  "GCOR": [
    "The Campus Spark",
    "You’re already planning the next flash mob, stage visuals or club event that will bring campus to life.",
    "An eye for design",
    "Event organiser",
    "Sets the mood",
    "Endless ideas"
  ],
  "GSOP": [
    "The Steady Organiser",
    "From student events to volunteering and everyday plans, you keep things running. Everyone knows they can count on you.",
    "Gets things done",
    "Dependable",
    "Brings people together",
    "Even-tempered"
  ],
  "GCIP": [
    "The Lakeside Poet",
    "Headphones on, you wander through University Town or along Xili Lake, catching ideas for your next piece.",
    "Deep feeling",
    "Personal style",
    "Romantic spirit",
    "Rich inner life"
  ],
  "LSIR": [
    "The Deadline Dynamo",
    "You quietly refine your ideas, then find an extra burst of energy on the eve of a presentation or competition.",
    "Builds momentum",
    "Thrives under pressure",
    "Works independently"
  ],
  "ZZZZ": [
    "The Power Napper",
    "After a busy day, your bed knows you best. A quick nap between classes saves your energy for what matters.",
    "Low power mode",
    "Quick naps",
    "Happy offline"
  ],
  "AHHH": [
    "The Good-Humoured Optimist",
    "Even the toughest task can start with a laugh. Humour helps you shake off stress and get back to work.",
    "Laughs at oneself",
    "Optimistic",
    "Bounces back"
  ],
  "WAIT": [
    "The Last-Minute Finisher",
    "As the deadline draws near, your focus sharpens. The countdown brings out your best work.",
    "Last-minute progress",
    "Finishing touch",
    "Final burst"
  ],
  "YUMM": [
    "The Food Scout",
    "Your campus map is organised by food. From new canteen dishes to neighbourhood favourites, you always know where to eat next.",
    "Food radar",
    "Finds hidden gems",
    "Appetite first"
  ],
  "CALM": [
    "The Easygoing Navigator",
    "When things go smoothly, you carry on. When they don’t, you adjust. Even on busy days, you find your own pace.",
    "Steady mood",
    "Goes with the flow",
    "At ease"
  ],
  "MEOW": [
    "The Campus Cat Guardian",
    "You spot the cat in the shade first. You remember the cats’ favourite places and care about helping them responsibly.",
    "Treats on hand",
    "Responsible rescue",
    "Spots little joys"
  ]
};
const englishText = new Map(Object.entries({
  "南燕": "Nanyan",
  "南燕头像工坊": "Nanyan Avatar Studio",
  "参加校园人格测试，或直接制作一张南燕头像。": "Take the campus personality quiz or create your own Nanyan avatar.",
  "头像工坊": "Avatar Studio",
  "测测南燕人格": "Take the campus quiz",
  "直接制作头像": "Make an avatar",
  "校园人格测试": "Campus personality quiz",
  "选择一个答案": "Choose an answer",
  "返回": "Back",
  "上一题": "Previous question",
  "彩蛋人格": "Bonus personality",
  "你的南燕人格": "Your campus personality",
  "选择专属头像框": "Choose your exclusive frame",
  "重新测试": "Retake quiz",
  "制作头像": "Create my avatar",
  "制作南燕头像": "Create a Nanyan avatar",
  "头像合成预览": "Avatar preview",
  "＋ 添加照片": "＋ Add photo",
  "更换照片": "Change photo",
  "缩放照片": "Zoom",
  "拖动图片可调整位置": "Drag the photo to reposition it.",
  "选择头像框": "Choose a frame",
  "头像框分类": "Frame categories",
  "头像框样式": "Frame styles",
  "生成头像": "Generate avatar",
  "点「保存或分享」后，在系统菜单中选「存储图像」。": "Tap “Save or share”, then choose “Save Image”.",
  "点「保存或分享」可打开系统菜单。": "Tap “Save or share” to open the system menu.",
  "下载后，在「文件」中打开图片，点「分享 → 存储图像」。若微信无法下载，可从右上角菜单用 Safari 打开活动页后再制作。": "After downloading, open the image in Files and choose Share → Save Image. If WeChat blocks the download, open this page in Safari from the top-right menu and create your avatar there.",
  "智启新程": "A new chapter",
  "北京大学深圳研究生院祝您前程似锦，所行皆坦途。": "Peking University Shenzhen Graduate School wishes you a bright future, wherever your path takes you.",
  "已生成的南燕头像": "Your finished Nanyan avatar",
  "保存或分享": "Save or share",
  "下载图片": "Download image",
  "复制图片": "Copy image",
  "返回编辑": "Back to editor",
  "南燕头像.png": "Nanyan-avatar.png",
  "返回首页": "Home",
  "返回头像工坊首页": "Return to the avatar studio",
  "北京大学深圳研究生院": "Peking University Shenzhen Graduate School",
  "头像框加载失败，请再点一次该头像框。": "The frame could not load. Tap it to try again.",
  "无法读取这张照片，请选择 JPG 或 PNG 图片。": "This photo could not be opened. Choose a JPG or PNG image.",
  "图片生成失败，请重试。": "The image could not be generated. Please try again.",
  "生成失败，请重新选择照片后再试。": "Select your photo again and try generating the avatar once more.",
  "图片已复制。可粘贴到备忘录，再点图片的分享菜单保存。": "Image copied. Paste it into Notes, then use the image’s share menu to save it.",
  "当前浏览器未能完成操作。可点「下载图片」，或在 Safari 中打开活动页后重新制作并保存。": "This browser could not finish the action. Tap “Download image”, or open the activity in Safari to create and save your avatar.",
  "北大红": "PKU Red",
  "国风": "Chinese Art",
  "彩色": "Colour",
  "深圳": "Shenzhen",
  "校园建筑": "Campus Landmarks",
  "专属头像框": "Exclusive Frames",
  "小熊款": "Bear",
  "奶龙款": "Nailong",
  "彩蛋款": "Bonus Frame"
}));

siteData.questions.forEach((question, i) => {
  const [prompt, ...options] = englishQuestions[i];
  englishText.set(question.prompt, prompt);
  question.options.forEach((option, j) => englishText.set(option.text, options[j]));
  englishText.set(`第 ${i + 1} / ${siteData.questions.length} 题`, `Question ${i + 1} of ${siteData.questions.length}`);
});
for (const [code, person] of Object.entries(siteData.people)) {
  const [name, description, ...keywords] = englishPeople[code];
  englishText.set(person.name, name);
  englishText.set(person.description, description);
  person.keywords.forEach((word, i) => englishText.set(word, keywords[i]));
  for (const label of [person.name, "彩蛋人格", "你的南燕人格"]) {
    englishText.set(`${label} · ${code}`, `${englishText.get(label)} · ${code}`);
  }
}
for (const frame of siteData.frames) {
  const numbered = frame.name.match(/^(.+) (\d+)$/);
  if (numbered) englishText.set(frame.name, englishText.get(numbered[1]) + " " + numbered[2]);
}
englishText.set(`${siteData.frames.length} 款头像框拼成的数字 25`, `The number 25 made from ${siteData.frames.length} avatar frames`);

let language = "zh-CN";
try { if (localStorage.getItem("nanyan-language") === "en") language = "en"; } catch {}
function translated(text) {
  return language === "en" ? englishText.get(text) ?? text : text;
}

// Update the existing text nodes so a language change never interrupts a drag,
// file picker, quiz timer or the generated image's object URL.
const originalText = new WeakMap();
function localize(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const source = originalText.get(node) ?? node.data;
    const key = source.trim();
    if (!englishText.has(key)) continue;
    originalText.set(node, source);
    node.data = source.replace(key, translated(key));
  }
  for (const attribute of ["aria-label", "alt", "download"]) {
    for (const element of root.querySelectorAll("[" + attribute + "]")) {
      const dataKey = "zh" + attribute.replace("-", "");
      const source = element.dataset[dataKey] ?? element.getAttribute(attribute);
      if (!englishText.has(source)) continue;
      element.dataset[dataKey] = source;
      element.setAttribute(attribute, translated(source));
    }
  }
}
function applyLanguage() {
  document.documentElement.lang = language;
  document.title = translated("南燕头像工坊");
  document.querySelector('meta[name="description"]').content = translated("参加校园人格测试，或直接制作一张南燕头像。");
  localize(document.querySelector(".shell"));
  const toggle = document.querySelector("#language-toggle");
  toggle.textContent = language === "en" ? "中文" : "English";
  toggle.lang = language === "en" ? "zh-CN" : "en";
  toggle.setAttribute("aria-label", language === "en" ? "切换为中文" : "Switch to English");
}
function toggleLanguage() {
  language = language === "en" ? "zh-CN" : "en";
  try { localStorage.setItem("nanyan-language", language); } catch {}
  applyLanguage();
}

