(function () {
  "use strict";

  var config = window.RINGLORA_CONFIG || {};

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Interactive demo ---------- */
  var screen = document.getElementById("demoScreen");
  if (screen) {
    var stepItems = Array.prototype.slice.call(
      document.querySelectorAll("#demoSteps li")
    );
    var backBtn = document.getElementById("demoBack");
    var nextBtn = document.getElementById("demoNext");
    var autoBtn = document.getElementById("demoAuto");
    var restartBtn = document.getElementById("demoRestart");
    var note = document.getElementById("demoNote");

    var state = { step: 0, issue: null, slot: null, stars: 0 };
    var autoTimer = null;
    var MAX_STEP = 4;

    var issues = [
      "Water heater is leaking",
      "Furnace stopped working",
      "Need a quote for a new AC"
    ];
    var slots = ["Tomorrow 9:00 AM", "Tomorrow 1:00 PM", "Friday 10:00 AM"];

    function bubble(cls, html) {
      return '<div class="bubble ' + cls + '">' + html + "</div>";
    }

    function render() {
      var html = '<p class="phone-title">Your customer’s phone</p>';
      html += bubble(
        "bubble-system",
        "Missed call · Your Plumbing Co.<br><span>2:41 PM</span>"
      );
      if (state.step >= 1) {
        html += bubble(
          "bubble-in",
          "Hi, this is Your Plumbing Co. Sorry we missed your call — what can we help with today?"
        );
      }
      if (state.step === 2 && !state.issue) {
        html += '<div class="choice-row" role="group" aria-label="Choose a reply">';
        issues.forEach(function (issue, i) {
          html +=
            '<button type="button" class="choice-btn" data-issue="' +
            i +
            '">' +
            issue +
            "</button>";
        });
        html += "</div>";
      }
      if (state.issue) {
        html += bubble("bubble-out", state.issue);
      }
      if (state.step >= 3) {
        html += bubble(
          "bubble-in",
          "Thanks — we can help with that. Which time works best for a visit?"
        );
        if (!state.slot) {
          html += '<div class="choice-row" role="group" aria-label="Choose a time">';
          slots.forEach(function (slot, i) {
            html +=
              '<button type="button" class="slot-btn" data-slot="' +
              i +
              '">' +
              slot +
              "</button>";
          });
          html += "</div>";
        }
      }
      if (state.slot) {
        html += bubble("bubble-out", state.slot + " works for me.");
        html += bubble(
          "bubble-in bubble-confirm",
          "Booked: " +
            state.slot +
            ". We’ll text you when the tech is on the way. Reply here if anything changes."
        );
      }
      if (state.step >= 4) {
        html += bubble(
          "bubble-system",
          "Later, after the job is complete"
        );
        html += bubble(
          "bubble-in",
          "Thanks for choosing Your Plumbing Co. today. How did we do?"
        );
        html += '<div class="star-row" role="group" aria-label="Rate the job">';
        for (var s = 1; s <= 5; s++) {
          html +=
            '<button type="button" class="star-btn' +
            (s <= state.stars ? " lit" : "") +
            '" data-star="' +
            s +
            '" aria-label="' +
            s +
            ' star' +
            (s > 1 ? "s" : "") +
            '">★</button>';
        }
        html += "</div>";
        if (state.stars >= 4) {
          html += bubble(
            "bubble-in",
            "Thank you! Would you mind sharing that on Google? It really helps a local business like ours. [Review link]"
          );
          html += '<p class="demo-done">Demo complete — missed call recovered, job booked, review requested.</p>';
        } else if (state.stars > 0) {
          html += bubble(
            "bubble-in",
            "Sorry to hear that. We’ve flagged this for the owner so we can make it right."
          );
        }
      }
      screen.innerHTML = html;

      stepItems.forEach(function (li, i) {
        li.classList.toggle("active", i === state.step);
        li.classList.toggle("done", i < state.step);
      });
      backBtn.disabled = state.step === 0;
      nextBtn.disabled = state.step >= MAX_STEP;
      nextBtn.textContent =
        state.step >= MAX_STEP ? "Demo finished" : "Next step";
      if (note) {
        var notes = [
          "Step 1: the customer calls while the team is on a job. Nobody can pick up.",
          "Step 2: within seconds, Ringlora texts the caller back in your business name.",
          "Step 3: pick a customer reply to see the conversation continue.",
          "Step 4: the customer chooses a time and the job is booked by text.",
          "Step 5: after the job, a review request goes out. Try tapping the stars."
        ];
        note.textContent = notes[state.step];
      }
    }

    function stopAuto() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
        autoBtn.textContent = "Auto-play";
      }
    }

    function next() {
      if (state.step < MAX_STEP) {
        state.step += 1;
        if (state.step === 3 && !state.issue) state.issue = issues[0];
        if (state.step === 4 && !state.slot) state.slot = slots[1];
        render();
      } else {
        stopAuto();
      }
    }

    screen.addEventListener("click", function (event) {
      var t = event.target;
      if (t.hasAttribute("data-issue")) {
        state.issue = issues[Number(t.getAttribute("data-issue"))];
        render();
      } else if (t.hasAttribute("data-slot")) {
        state.slot = slots[Number(t.getAttribute("data-slot"))];
        render();
      } else if (t.hasAttribute("data-star")) {
        state.stars = Number(t.getAttribute("data-star"));
        render();
      }
    });

    nextBtn.addEventListener("click", function () {
      stopAuto();
      next();
    });
    backBtn.addEventListener("click", function () {
      stopAuto();
      if (state.step > 0) {
        state.step -= 1;
        if (state.step < 2) state.issue = null;
        if (state.step < 3) state.slot = null;
        if (state.step < 4) state.stars = 0;
        render();
      }
    });
    restartBtn.addEventListener("click", function () {
      stopAuto();
      state = { step: 0, issue: null, slot: null, stars: 0 };
      render();
    });
    autoBtn.addEventListener("click", function () {
      if (autoTimer) {
        stopAuto();
        return;
      }
      if (state.step >= MAX_STEP) {
        state = { step: 0, issue: null, slot: null, stars: 0 };
        render();
      }
      autoBtn.textContent = "Stop auto-play";
      autoTimer = setInterval(function () {
        if (state.step >= MAX_STEP) {
          stopAuto();
          return;
        }
        next();
      }, 2200);
    });

    render();
  }

  /* ---------- Missed-call calculator ---------- */
  var calcCalls = document.getElementById("calcCalls");
  if (calcCalls) {
    var calcValue = document.getElementById("calcValue");
    var calcRate = document.getElementById("calcRate");
    var calcRateOut = document.getElementById("calcRateOut");
    var calcAmount = document.getElementById("calcAmount");

    function updateCalc() {
      var calls = Math.max(0, Number(calcCalls.value) || 0);
      var value = Math.max(0, Number(calcValue.value) || 0);
      var rate = Number(calcRate.value) || 0;
      calcRateOut.textContent = rate + "%";
      var monthly = calls * value * (rate / 100) * 4.33;
      calcAmount.textContent =
        "$" + Math.round(monthly).toLocaleString("en-US");
    }
    [calcCalls, calcValue, calcRate].forEach(function (el) {
      el.addEventListener("input", updateCalc);
    });
    updateCalc();
  }

  /* ---------- Demo request form ---------- */
  var form = document.getElementById("demoForm");
  if (form) {
    var summaryBox = document.getElementById("formSummary");
    var summaryText = document.getElementById("summaryText");
    var summaryNote = document.getElementById("formSummaryNote");
    var copyBtn = document.getElementById("copySummary");
    var mailtoBtn = document.getElementById("mailtoSummary");
    var copyStatus = document.getElementById("copyStatus");

    function setError(name, message) {
      var el = form.querySelector('[data-error-for="' + name + '"]');
      if (el) el.textContent = message || "";
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = {
        name: form.name.value.trim(),
        business: form.business.value.trim(),
        trade: form.trade.value,
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        city: form.city.value.trim(),
        message: form.message.value.trim()
      };
      var valid = true;
      var firstInvalid = null;

      function check(name, ok, message) {
        setError(name, ok ? "" : message);
        if (!ok) {
          valid = false;
          if (!firstInvalid) firstInvalid = form[name];
        }
      }
      check("name", data.name.length > 0, "Please enter your name.");
      check("business", data.business.length > 0, "Please enter your business name.");
      check("trade", data.trade.length > 0, "Please select your trade.");
      check(
        "email",
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email),
        "Please enter a valid email address."
      );
      if (!valid) {
        summaryBox.hidden = true;
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var lines = [
        "Ringlora free demo request",
        "--------------------------",
        "Name: " + data.name,
        "Business: " + data.business,
        "Trade: " + data.trade,
        "Email: " + data.email
      ];
      if (data.phone) lines.push("Phone: " + data.phone);
      if (data.city) lines.push("City & state: " + data.city);
      if (data.message) lines.push("Notes: " + data.message);
      var summary = lines.join("\n");

      summaryText.value = summary;
      summaryBox.hidden = false;
      copyStatus.textContent = "";

      var subject = encodeURIComponent(
        "Ringlora demo request — " + data.business
      );
      var body = encodeURIComponent(summary);
      mailtoBtn.href =
        "mailto:" + (config.contactEmail || "") +
        "?subject=" + subject + "&body=" + body;

      if (config.formEndpoint) {
        summaryNote.textContent = "Sending your request…";
        fetch(config.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data)
        })
          .then(function (res) {
            summaryNote.textContent = res.ok
              ? "Thank you — your demo request has been sent. We’ll be in touch shortly."
              : "We couldn’t send it automatically. Please copy the summary below or use the email button.";
          })
          .catch(function () {
            summaryNote.textContent =
              "We couldn’t send it automatically. Please copy the summary below or use the email button.";
          });
      } else {
        summaryNote.textContent =
          "Almost done — send this summary to us with the email button below, or copy it and paste it into an email.";
      }
      summaryBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    copyBtn.addEventListener("click", function () {
      function done() {
        copyStatus.textContent = "Copied. Paste it into an email to us.";
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(summaryText.value).then(done, function () {
          summaryText.select();
          document.execCommand("copy");
          done();
        });
      } else {
        summaryText.select();
        document.execCommand("copy");
        done();
      }
    });
  }
})();
