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
    status.focus({ preventScroll: kind === "error" });
  }

  function clearStatus(form) {
    var status = statusNode(form);
    if (!status) return;
    status.textContent = "";
    status.classList.remove("is-visible", "status-success", "status-error");
  }

  function fieldError(form, name) {
    return form.querySelector('[data-error-for="' + name + '"]');
  }

  function clearFieldErrors(form) {
    form.querySelectorAll("[data-error-for]").forEach(function (node) {
      node.textContent = "";
      node.hidden = true;
    });
    form.querySelectorAll("[aria-invalid]").forEach(function (field) {
      field.removeAttribute("aria-invalid");
    });
  }

  function showFieldError(form, name, message) {
    var field = form.querySelector("[name='" + name + "']");
    var error = fieldError(form, name);
    if (field) field.setAttribute("aria-invalid", "true");
    if (error) {
      error.hidden = false;
      error.textContent = message;
    }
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

  function validate(form, payload) {
    var first = "";
    clearFieldErrors(form);
    if (!payload.name) {
      showFieldError(form, "name", "Enter your name.");
      first = first || "name";
    }
    if (!payload.phone) {
      showFieldError(form, "phone", "Enter a phone number we can call.");
      first = first || "phone";
    } else if (!/^[0-9+\-\s()]{8,20}$/.test(payload.phone)) {
      showFieldError(form, "phone", "Enter a valid phone number.");
      first = first || "phone";
    }
    if (!payload.email) {
      showFieldError(form, "email", "Enter your email address.");
      first = first || "email";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      showFieldError(form, "email", "Enter a valid email address.");
      first = first || "email";
    }
    if (!payload.service) {
      showFieldError(form, "service", "Choose the service you need.");
      first = first || "service";
    }
    if (!payload.message) {
      showFieldError(form, "message", "Describe the machine and what you need.");
      first = first || "message";
    }
    return first;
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
    form.addEventListener("input", function (event) {
      var name = event.target && event.target.name;
      if (!name) return;
      var error = fieldError(form, name);
      if (error) {
        error.textContent = "";
        error.hidden = true;
      }
      event.target.removeAttribute("aria-invalid");
    });
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      clearStatus(form);

      var payload = payloadFrom(form);
      var problem = validate(form, payload);
      if (problem) {
        setStatus(form, "error", "Check the highlighted fields, then send the enquiry again.");
        var field = form.querySelector("[name='" + problem + "']");
        if (field) {
          field.focus();
          field.scrollIntoView({ block: "center", behavior: "auto" });
        }
        return;
      }

      var honeypot = form.querySelector("[name='bot-field']");
      if (honeypot && honeypot.value) {
        form.reset();
        clearFieldErrors(form);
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
          clearFieldErrors(form);
          setStatus(form, "success", "Enquiry sent. YRB Service Centre will reply by phone or email. You can also call +91 9739586645 or email yrbserviceshsk@gmail.com.");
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
