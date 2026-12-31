(function () {
  var config = window.YRB_ENQUIRY || {};
  var forms = document.querySelectorAll("form[data-enquiry-form]");

  function statusNode(form) {
    return form.querySelector("[data-enquiry-status]");
  }

  function setStatus(form, kind, message) {
    var status = statusNode(form);
    if (!status) return;
    status.textContent = message;
    status.classList.add("is-visible");
    status.classList.toggle("status-success", kind === "success");
    status.classList.toggle("status-error", kind === "error");
    status.setAttribute("role", kind === "error" ? "alert" : "status");
    status.focus({ preventScroll: true });
  }

  function clearStatus(form) {
    var status = statusNode(form);
    if (!status) return;
    status.textContent = "";
    status.classList.remove("is-visible", "status-success", "status-error");
  }

  function payloadFrom(form) {
    var data = new FormData(form);
    return {
      name: String(data.get("name") || "").trim(),
      organisation: String(data.get("organisation") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      email: String(data.get("email") || "").trim(),
      service: String(data.get("service") || "").trim(),
      message: String(data.get("message") || "").trim(),
      page: window.location.pathname
    };
  }

  function validate(payload) {
    if (!payload.name) return "Enter your name.";
    if (!payload.phone) return "Enter a phone number we can call.";
    if (!/^[0-9+\-\s()]{8,20}$/.test(payload.phone)) return "Enter a valid phone number.";
    if (!payload.email) return "Enter your email address.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) return "Enter a valid email address.";
    if (!payload.service) return "Choose the service you need.";
    if (!payload.message) return "Describe the problem or request.";
    return "";
  }

  function encodeNetlify(form) {
    var data = new FormData(form);
    data.set("form-name", config.netlifyFormName || "enquiry");
    return new URLSearchParams(data).toString();
  }

  function submitEnquiry(form) {
    if (config.endpoint) {
      return fetch(config.endpoint, {
        method: config.method || "POST",
        headers: config.headers || { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payloadFrom(form))
      });
    }

    return fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: encodeNetlify(form)
    });
  }

  function preselect(form) {
    var wanted = new URLSearchParams(window.location.search).get("service");
    var select = form.querySelector("[name=service]");
    if (!wanted || !select) return;
    Array.prototype.forEach.call(select.options, function (opt) {
      if (opt.value === wanted || opt.textContent === wanted) select.value = opt.value || wanted;
    });
  }

  forms.forEach(function (form) {
    preselect(form);
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      clearStatus(form);

      var payload = payloadFrom(form);
      var problem = validate(payload);
      if (problem) {
        setStatus(form, "error", problem);
        return;
      }

      var honeypot = form.querySelector("[name='bot-field']");
      if (honeypot && honeypot.value) {
        form.reset();
        setStatus(form, "success", "Enquiry sent. YRB Service Centre will reply by phone or email.");
        return;
      }

      var button = form.querySelector("[type='submit']");
      if (button) {
        button.disabled = true;
        button.dataset.label = button.textContent;
        button.textContent = "Sending…";
      }

      submitEnquiry(form)
        .then(function (response) {
          if (!response.ok) throw new Error("Request failed");
          form.reset();
          setStatus(form, "success", "Enquiry sent. YRB Service Centre will reply by phone or email.");
        })
        .catch(function () {
          setStatus(form, "error", "The enquiry could not be sent. Call +91 9739586645 or email yrbserviceshsk@gmail.com.");
        })
        .finally(function () {
          if (!button) return;
          button.disabled = false;
          button.textContent = button.dataset.label || "Send enquiry";
        });
    });
  });
})();
