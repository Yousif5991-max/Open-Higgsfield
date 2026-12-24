/* Adult 18+ presets for create and edit tools. Every person in a preset is an adult. */
(function() {
  var ADULT = "adult, 25 or older, consensual";

  var PRESETS = {
    stPrompt: [
      [ "Boudoir portrait", "Photoreal boudoir portrait of an " + ADULT + " woman in lingerie, warm lamp light, shallow depth of field" ],
      [ "Couple in bed", "Two consenting adults in bed, intimate embrace, cinematic lighting, tasteful nude" ],
      [ "Studio nude", "Fine-art nude of an adult model, soft studio light, neutral backdrop, elegant pose" ],
      [ "Night out", "Adult couple dressed for a night out, close, flirty, city lights behind them" ]
    ],
    evPrompt: [
      [ "Warmer light", "Keep the same adult subjects. Change the lighting to warm, low bedroom light." ],
      [ "Lingerie", "Keep the same adult person. Change the outfit to lingerie. Same pose and camera." ],
      [ "Remove clothes", "Keep the same consenting adult. Remove clothing. Same face, pose, and background." ],
      [ "Closer crop", "Keep the same adult scene. Crop closer and slow the camera push-in." ]
    ],
    xvPrompt: [
      [ "Hold the look", "Continue the same adult scene. The person holds eye contact and breathes slowly." ],
      [ "Turn toward camera", "Continue the clip. The adult turns toward the camera and smiles." ],
      [ "Pull back", "Continue the clip. The camera slowly pulls back to show the full adult figure." ],
      [ "Lights dim", "Continue the clip. The room lights dim and the adult stays in frame." ]
    ],
    rfPrompt: [
      [ "Keep the subject", "Extend the frame and keep the adult subject centered, same lighting." ],
      [ "Show more room", "Fill the new area with the same bedroom, matching light and color." ],
      [ "Soft background", "Fill the new area with a soft, out-of-focus continuation of the background." ]
    ],
    rmPrompt: [
      [ "Same motion", "Transfer the motion onto the adult in the reference image. Keep identity." ],
      [ "Swap outfit", "Swap the adult's outfit to match the reference image. Keep face and pose." ],
      [ "Swap partner", "Replace the second adult with the adult from the reference. Keep the motion." ]
    ],
    lyPrompt: [
      [ "Warmer skin", "Warm the adult subject's skin tones and keep the face the same." ],
      [ "Lingerie", "Change the adult's clothing to lingerie. Keep pose, face, and background." ],
      [ "Remove background", "Remove the background and keep the adult subject." ],
      [ "Night grade", "Grade the photo as a night scene with soft practical lights." ]
    ],
    plsPrompt: [
      [ "Slow push-in", "Slow push-in. The adult looks at the camera and speaks softly." ],
      [ "Small smile", "The adult smiles slightly while speaking, shoulders relaxed." ],
      [ "Turn and speak", "The adult turns toward the camera and continues speaking." ]
    ]
  };

  var LIBRARY = {
    image: {
      Pose: [
        [ "Standing portrait", "Photoreal portrait of an " + ADULT + " standing, looking at the camera, soft window light" ],
        [ "Seated on a bed", "An " + ADULT + " seated on the edge of a bed, relaxed pose, warm lamp light" ],
        [ "Looking back", "An " + ADULT + " looking back over one shoulder, cinematic portrait" ]
      ],
      Scene: [
        [ "Bedroom", "An " + ADULT + " in a quiet bedroom at night, warm practical lights" ],
        [ "Hotel suite", "An " + ADULT + " in a hotel suite, city lights through the window" ],
        [ "Studio", "Fine-art studio portrait of an " + ADULT + ", neutral backdrop, soft key light" ]
      ],
      Outfit: [
        [ "Lingerie", "An " + ADULT + " wearing lingerie, tasteful boudoir portrait" ],
        [ "Silk robe", "An " + ADULT + " in a silk robe, loosely tied, morning light" ],
        [ "Evening dress", "An " + ADULT + " in an evening dress, close portrait, low light" ]
      ],
      Expression: [
        [ "Soft smile", "Close portrait of an " + ADULT + " with a soft smile and direct eye contact" ],
        [ "Playful", "An " + ADULT + " with a playful expression, slight head tilt" ],
        [ "Calm", "An " + ADULT + " with a calm, steady expression, intimate framing" ]
      ]
    },
    video: {
      Motion: [
        [ "Turn to camera", "Animate the uploaded photo of an adult. The person turns toward the camera and holds eye contact." ],
        [ "Slow walk", "Animate the uploaded photo of an adult. The person walks slowly toward the camera." ],
        [ "Hair and breath", "Animate the uploaded photo of an adult. Hair moves slightly and the person breathes slowly." ]
      ],
      Camera: [
        [ "Slow push-in", "Animate the uploaded photo of an adult. Slow camera push-in, subject stays centered." ],
        [ "Pull back", "Animate the uploaded photo of an adult. Camera slowly pulls back to show more of the scene." ],
        [ "Gentle orbit", "Animate the uploaded photo of an adult. Camera makes a gentle orbit around the subject." ]
      ],
      Mood: [
        [ "Warm night", "Animate the uploaded photo of an adult. Warm night lighting, quiet intimate mood." ],
        [ "Morning light", "Animate the uploaded photo of an adult. Soft morning light, calm mood." ],
        [ "Neon", "Animate the uploaded photo of an adult. Neon city light, slow cinematic motion." ]
      ]
    }
  };

  function chip(label, onClick) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "st-chip";
    b.textContent = label;
    b.onclick = onClick;
    return b;
  }

  function fillPrompt(id, items) {
    var field = document.getElementById(id);
    if (!field || field.getAttribute("data-presets")) return;
    field.setAttribute("data-presets", "1");
    var row = document.createElement("div");
    row.className = "nsfw-presets";
    if (id === "stPrompt") row.id = "nsfwPromptPresets";
    row.setAttribute("aria-label", "Presets");
    items.forEach(function(item) {
      row.appendChild(chip(item[0], function() {
        field.value = item[1];
        field.dispatchEvent(new Event("input", { bubbles: true }));
        field.focus();
      }));
    });
    var host = field.closest(".ly-prompt") || field;
    host.insertAdjacentElement("afterend", row);
  }

  function mobileImageToVideo() {
    var row = document.getElementById("studioSubtabRow");
    if (!row || document.getElementById("nsfwI2vTab")) return;
    if (!window.matchMedia("(max-width:980px)").matches) return;
    if (document.documentElement.getAttribute("data-st-kind") !== "image") return;
    var b = document.createElement("button");
    b.type = "button";
    b.id = "nsfwI2vTab";
    b.textContent = "Image to Video";
    b.onclick = function() {
      location.href = "/studio/nsfw?kind=video&tab=image_to_video";
    };
    row.insertBefore(b, row.children[1] || null);
  }

  function clearCarriedPreset() {
    var field = document.getElementById("stPrompt");
    if (!field || !field.value) return;
    var known = [];
    Object.keys(PRESETS).forEach(function(id) {
      PRESETS[id].forEach(function(item) { known.push(item[1]); });
    });
    if (known.indexOf(field.value) !== -1) field.value = "";
  }

  function fillSelect(selectId, host) {
    var sel = document.getElementById(selectId);
    if (!sel || !host || host.getAttribute("data-presets")) return;
    var opts = Array.prototype.filter.call(sel.options, function(o) { return o.value; });
    if (!opts.length) return;
    host.setAttribute("data-presets", "1");
    var row = document.createElement("div");
    row.className = "nsfw-presets";
    opts.forEach(function(o) {
      row.appendChild(chip(o.textContent, function() {
        sel.value = o.value;
        sel.dispatchEvent(new Event("change", { bubbles: true }));
      }));
    });
    host.appendChild(row);
  }

  function fillActions(host, actions) {
    if (!host || host.getAttribute("data-presets")) return;
    host.setAttribute("data-presets", "1");
    var row = document.createElement("div");
    row.className = "nsfw-presets";
    actions.forEach(function(action) {
      row.appendChild(chip(action[0], action[1]));
    });
    host.appendChild(row);
  }

  function ageGate() {
    if (localStorage.getItem("oh-adult-18") === "1") return;
    var gate = document.createElement("div");
    gate.className = "nsfw-age";
    gate.id = "nsfwAge";
    gate.innerHTML = '<div class="nsfw-age-card"><h2>Adults only</h2><p>This studio is exclusively for adults 18 and older. Confirm that you are 18 or older before you continue.</p><button type="button" id="nsfwAgeOk">I am 18 or older</button></div>';
    document.body.appendChild(gate);
    document.getElementById("nsfwAgeOk").onclick = function() {
      localStorage.setItem("oh-adult-18", "1");
      gate.remove();
    };
  }

  function applyPrompt(text) {
    var field = document.getElementById("stPrompt");
    if (!field) return;
    field.value = text;
    field.dispatchEvent(new Event("input", { bubbles: true }));
    field.focus();
  }

  function libraryMode() {
    var sub = document.documentElement.getAttribute("data-st-sub");
    var kind = document.documentElement.getAttribute("data-st-kind");
    if (sub === "image_to_video" || kind === "video") return "video";
    return "image";
  }

  function renderLibrary(mode) {
    var body = document.getElementById("nsfwLibBody");
    if (!body) return;
    var groups = LIBRARY[mode] || LIBRARY.image;
    body.innerHTML = "";
    Object.keys(groups).forEach(function(cat) {
      var h = document.createElement("h3");
      h.textContent = cat;
      body.appendChild(h);
      var row = document.createElement("div");
      row.className = "nsfw-presets";
      groups[cat].forEach(function(item) {
        row.appendChild(chip(item[0], function() {
          applyPrompt(item[1]);
          closeLibrary();
        }));
      });
      body.appendChild(row);
    });
  }

  function openLibrary() {
    var lib = document.getElementById("nsfwLib");
    if (!lib) return;
    renderLibrary(libraryMode());
    lib.hidden = false;
  }

  function closeLibrary() {
    var lib = document.getElementById("nsfwLib");
    if (lib) lib.hidden = true;
  }

  function ensureLibrary() {
    if (document.getElementById("nsfwLib")) return;
    var lib = document.createElement("div");
    lib.id = "nsfwLib";
    lib.className = "nsfw-lib";
    lib.hidden = true;
    lib.innerHTML = '<div class="nsfw-lib-card" role="dialog" aria-label="Prompt Library"><div class="nsfw-lib-head"><strong>Prompt Library</strong><button type="button" id="nsfwLibClose" aria-label="Close Prompt Library">×</button></div><div id="nsfwLibBody"></div></div>';
    document.body.appendChild(lib);
    lib.addEventListener("click", function(e) { if (e.target === lib) closeLibrary(); });
    document.getElementById("nsfwLibClose").onclick = closeLibrary;
  }

  function ensureCreateChrome() {
    var box = document.querySelector("#stGenView .st-promptbox");
    var prompt = document.getElementById("stPrompt");
    if (!box || !prompt) return;
    if (!document.getElementById("nsfwLibBtn")) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.id = "nsfwLibBtn";
      btn.className = "nsfw-lib-btn";
      btn.textContent = "Prompt Library";
      btn.onclick = openLibrary;
      box.insertBefore(btn, prompt);
    }
    if (!document.getElementById("nsfwTemplates")) {
      var grid = document.createElement("div");
      grid.id = "nsfwTemplates";
      grid.className = "nsfw-templates";
      grid.hidden = true;
      var title = document.createElement("div");
      title.className = "nsfw-templates-title";
      title.textContent = "Templates";
      grid.appendChild(title);
      var row = document.createElement("div");
      row.className = "nsfw-presets";
      LIBRARY.video.Motion.concat(LIBRARY.video.Camera, LIBRARY.video.Mood).forEach(function(item) {
        row.appendChild(chip(item[0], function() { applyPrompt(item[1]); }));
      });
      grid.appendChild(row);
      box.insertBefore(grid, prompt);
    }
    if (!document.getElementById("nsfwRights")) {
      var note = document.createElement("p");
      note.id = "nsfwRights";
      note.className = "nsfw-rights";
      note.textContent = "Adults 18+ only. Use a photo you have the right to use.";
      var gen = document.getElementById("stGenBtn");
      if (gen && gen.parentNode) gen.parentNode.appendChild(note);
    }
    syncCreateChrome();
  }

  function syncCreateChrome() {
    var kind = document.documentElement.getAttribute("data-st-kind");
    var sub = document.documentElement.getAttribute("data-st-sub");
    var box = document.querySelector("#stGenView .st-promptbox");
    var prompt = document.getElementById("stPrompt");
    var templates = document.getElementById("nsfwTemplates");
    var libBtn = document.getElementById("nsfwLibBtn");
    var i2v = sub === "image_to_video";
    if (templates) templates.hidden = !i2v;
    var promptPresets = document.getElementById("nsfwPromptPresets");
    if (promptPresets) promptPresets.hidden = i2v;
    if (libBtn) libBtn.hidden = !(kind === "image" || i2v);
    if (box && prompt) {
      if (kind === "image") {
        box.setAttribute("data-label", "Describe your edit");
        if (!prompt.value) prompt.placeholder = "Describe your edit…";
      } else if (i2v) {
        box.setAttribute("data-label", "Describe the motion");
        if (!prompt.placeholder || prompt.placeholder.indexOf("Upload") === 0 || prompt.placeholder.indexOf("Describe") === 0) {
          prompt.placeholder = "Upload a photo, pick a template, then describe the motion…";
        }
      }
    }
    var cap = document.getElementById("stStartCap");
    if (cap && i2v) cap.textContent = "Upload photo";
  }

  function boot() {
    ageGate();
    ensureLibrary();
    ensureCreateChrome();
    Object.keys(PRESETS).forEach(function(id) { fillPrompt(id, PRESETS[id]); });
    fillSelect("phePreset", document.getElementById("pheForm"));
    fillSelect("vdePreset", document.getElementById("stVideoEnhanceView"));
    fillSelect("lsLang", document.getElementById("lsForm"));
    fillActions(document.querySelector("#stActView .act-tabs"), [
      [ "Swap Avatar", function() { if (window.actSetOrientation) actSetOrientation("image"); } ],
      [ "Act Mimic", function() { if (window.actSetOrientation) actSetOrientation("video"); } ]
    ]);
    fillActions(document.querySelector("#stFaceSwapView, #fswVideoDrop") && document.getElementById("fswVideoDrop") && document.getElementById("fswVideoDrop").parentNode, [
      [ "One face", function() { var el = document.getElementById("fswFaceFile"); if (el) el.click(); } ],
      [ "Change video", function() { var el = document.getElementById("fswVideoFile"); if (el) el.click(); } ]
    ]);
    var tries = 0;
    var timer = setInterval(function() {
      fillSelect("phePreset", document.getElementById("pheForm"));
      fillSelect("vdePreset", document.getElementById("stVideoEnhanceView"));
      fillSelect("lsLang", document.getElementById("lsForm"));
      mobileImageToVideo();
      ensureCreateChrome();
      if (++tries > 20) clearInterval(timer);
    }, 400);
    var lastKind = document.documentElement.getAttribute("data-st-kind");
    new MutationObserver(function() {
      var kind = document.documentElement.getAttribute("data-st-kind");
      if (kind !== lastKind) {
        lastKind = kind;
        clearCarriedPreset();
      }
      mobileImageToVideo();
      syncCreateChrome();
    }).observe(document.documentElement, { attributes: true, attributeFilter: [ "data-st-kind", "data-st-sub" ] });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
