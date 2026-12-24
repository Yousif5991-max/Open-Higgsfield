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

  function boot() {
    ageGate();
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
    }).observe(document.documentElement, { attributes: true, attributeFilter: [ "data-st-kind" ] });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
