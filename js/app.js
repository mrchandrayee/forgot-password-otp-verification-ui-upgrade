(() => {
  const flows = [...document.querySelectorAll(".flow")];
  const DEMO_OTP = "123456";

  function showToast(message) {
    const toast = document.querySelector(".toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function maskEmail(email) {
    const [name, domain] = email.split("@");
    return `${name.slice(0, 2)}${"*".repeat(Math.max(2, name.length - 2))}@${domain}`;
  }

  function initFlow(flow) {
    const stepNames = ["forgot", "check", "otp", "verified"];
    const steps = Object.fromEntries(stepNames.map(name => [name, flow.querySelector(`.step-${name}`)]));
    const emailInput = flow.querySelector(".email-input");
    const emailDestination = flow.querySelector(".email-destination");
    const errorFields = [...flow.querySelectorAll(".error")];
    const otpInputs = [...flow.querySelectorAll(".otp-inputs input")];
    const countdown = flow.querySelector(".countdown");
    const resend = flow.querySelector(".resend-btn");
    let email = "";
    let remaining = 120;
    let clock = null;

    function setStep(name) {
      Object.entries(steps).forEach(([key, element]) => { element.hidden = key !== name; });
      if (name === "otp") otpInputs[0].focus();
    }

    function clearErrors() { errorFields.forEach(el => el.textContent = ""); }
    function setError(message) {
      const active = flow.querySelector(".step:not([hidden]) .error");
      if (active) active.textContent = message;
    }
    function clearOtp() { otpInputs.forEach(input => input.value = ""); }
    function updateTimer() {
      const mins = String(Math.floor(remaining / 60)).padStart(2, "0");
      const secs = String(remaining % 60).padStart(2, "0");
      countdown.textContent = `${mins}:${secs}`;
      resend.disabled = remaining > 0;
      resend.textContent = remaining > 0 ? "Resend Code" : "Resend Code";
    }
    function startTimer() {
      clearInterval(clock);
      remaining = 120;
      updateTimer();
      clock = setInterval(() => {
        remaining = Math.max(0, remaining - 1);
        updateTimer();
        if (remaining === 0) clearInterval(clock);
      }, 1000);
    }
    function sendCode() {
      startTimer();
      clearOtp();
      setStep("otp");
    }
    function getCode() { return otpInputs.map(input => input.value).join(""); }

    flow.addEventListener("submit", event => {
      event.preventDefault();
      clearErrors();
      email = emailInput.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError("Please enter a valid email address.");
        emailInput.focus();
        return;
      }
      emailDestination.textContent = maskEmail(email);
      setStep("check");
      showToast("Demo reset link sent to " + maskEmail(email));
    });

    flow.querySelectorAll(".go-otp").forEach(button => button.addEventListener("click", sendCode));
    flow.querySelectorAll(".back-forgot").forEach(button => button.addEventListener("click", () => {
      clearInterval(clock); clearErrors(); setStep("forgot");
    }));
    flow.querySelectorAll(".back-login").forEach(button => button.addEventListener("click", () => {
      showToast("Back to Login is a demo navigation action.");
    }));
    resend.addEventListener("click", () => {
      if (resend.disabled) return;
      sendCode();
      showToast("A new demo verification code was sent.");
    });

    otpInputs.forEach((input, index) => {
      input.addEventListener("input", () => {
        input.value = input.value.replace(/\D/g, "").slice(-1);
        if (input.value && index < otpInputs.length - 1) otpInputs[index + 1].focus();
        if (getCode().length === 6) flow.querySelector(".verify-btn").focus();
      });
      input.addEventListener("keydown", event => {
        if (event.key === "Backspace" && !input.value && index > 0) otpInputs[index - 1].focus();
        if (event.key === "ArrowLeft" && index > 0) otpInputs[index - 1].focus();
        if (event.key === "ArrowRight" && index < otpInputs.length - 1) otpInputs[index + 1].focus();
      });
      input.addEventListener("paste", event => {
        const pasted = (event.clipboardData || window.clipboardData).getData("text").replace(/\D/g, "").slice(0, 6);
        if (!pasted) return;
        event.preventDefault();
        pasted.split("").forEach((digit, i) => { otpInputs[i].value = digit; });
        otpInputs[Math.min(pasted.length, 5)].focus();
      });
    });

    flow.querySelector(".verify-btn").addEventListener("click", () => {
      clearErrors();
      const code = getCode();
      if (code.length !== 6) { setError("Please enter all 6 digits."); return; }
      if (remaining === 0) { setError("This code has expired. Please resend a new code."); return; }
      if (code !== DEMO_OTP) { setError("Invalid code. For this demo, enter 123456."); return; }
      clearInterval(clock);
      setStep("verified");
      showToast("Verification successful!");
    });

    flow.querySelector(".continue-btn").addEventListener("click", () => {
      showToast("Identity verified. Next step: Reset Password (next episode).");
    });
  }

  flows.forEach(initFlow);
})();