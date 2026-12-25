
// ==========================================
// 1. SPAMGUARD AI API CONNECTION
// ==========================================

const API_URL = "https://spamguard-ai-5ytf.onrender.com/predict";


// ==========================================
// 2. NAVIGATION ELEMENTS
// ==========================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");


// ==========================================
// 3. SPAMGUARD ELEMENTS
// ==========================================

const form = document.getElementById("predict-form");
const textarea = document.getElementById("email_text");
const charCount = document.getElementById("char-count");

const checkBtn = document.getElementById("check-btn");
const clearBtn = document.getElementById("clear-btn");

const resultPlaceholder = document.getElementById("result-placeholder");
const resultBody = document.getElementById("result-body");
const resultBadge = document.getElementById("result-badge");
const resultConfidence = document.getElementById("result-confidence");
const resultExplanation = document.getElementById("result-explanation");
const resultError = document.getElementById("result-error");

const confidenceMeter = document.getElementById("confidence-meter");


// ==========================================
// 4. SAMPLE MESSAGES
// ==========================================

const samples = {

  spam: "Congratulations! You have won a $1000 gift card. Click this link immediately to claim your prize: http://example.com/prize",

  ham: "Hello Rahul, your project meeting is scheduled for tomorrow. Please bring your notes."

};


// ==========================================
// 5. HAMBURGER NAVIGATION
// ==========================================

if (menuToggle && navLinks) {

  menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

  });

  navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      navLinks.classList.remove("open");

      menuToggle.setAttribute("aria-expanded", "false");

    });

  });

}


// ==========================================
// 6. CHARACTER COUNTER
// ==========================================

if (textarea && charCount) {

  const updateCount = () => {

  charCount.textContent = `${textarea.value.length} / 8000`;

};

  textarea.addEventListener("input", updateCount);

  updateCount();

}


// ==========================================
// 7. DISPLAY ERROR
// ==========================================

function showError(message) {

  if (!resultError) return;

  resultError.textContent = message;

  resultError.classList.remove("hidden");

  resultBody?.classList.add("hidden");

  resultPlaceholder?.classList.add("hidden");

}


// ==========================================
// 8. DISPLAY PREDICTION RESULT
// ==========================================

function showResult(data) {

  resultError?.classList.add("hidden");

  resultPlaceholder?.classList.add("hidden");

  resultBody?.classList.remove("hidden");

  const isSpam = Boolean(data.is_spam);

  if (resultBadge) {

    resultBadge.textContent = data.label || (isSpam ? "SPAM" : "LEGITIMATE");

    resultBadge.className = `result-badge ${isSpam ? "spam" : "ham"}`;

  }

  const confidence = Number(data.confidence);

  if (resultConfidence) {

    resultConfidence.textContent = Number.isFinite(confidence)
      ? `Model confidence: ${confidence.toFixed(2)}%`
      : "Confidence unavailable";

  }

  if (resultExplanation) {

    resultExplanation.textContent =
      data.explanation || "The model has completed its classification.";

  }

  if (confidenceMeter) {

    confidenceMeter.style.width =
      `${Math.max(0, Math.min(100, Number.isFinite(confidence) ? confidence : 0))}%`;

  }

}


// ==========================================
// 9. SPAM SAMPLE BUTTON
// ==========================================

document.getElementById("sample-spam")?.addEventListener("click", () => {

  if (!textarea) return;

  textarea.value = samples.spam;

  textarea.dispatchEvent(new Event("input"));

  textarea.focus();

});


// ==========================================
// 10. LEGITIMATE SAMPLE BUTTON
// ==========================================

document.getElementById("sample-ham")?.addEventListener("click", () => {

  if (!textarea) return;

  textarea.value = samples.ham;

  textarea.dispatchEvent(new Event("input"));

  textarea.focus();

});


// ==========================================
// 11. CLEAR BUTTON
// ==========================================

clearBtn?.addEventListener("click", () => {

  if (!textarea) return;

  textarea.value = "";

  textarea.dispatchEvent(new Event("input"));

  resultError?.classList.add("hidden");

  resultBody?.classList.add("hidden");

  resultPlaceholder?.classList.remove("hidden");

  if (confidenceMeter) {

    confidenceMeter.style.width = "0%";

  }

  textarea.focus();

});


// ==========================================
// 12. SPAMGUARD AI PREDICTION
// ==========================================

form?.addEventListener("submit", async (event) => {

  event.preventDefault();

  if (!textarea || !checkBtn) return;

  const emailText = textarea.value.trim();

  if (!emailText) {

    showError("Please enter a message before checking.");

    return;

  }

  checkBtn.disabled = true;

  checkBtn.textContent = "Analyzing…";

  try {

    const response = await fetch(API_URL, {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        email_text: emailText
      })

    });

    const data = await response.json();

    if (!response.ok || !data.ok) {

      throw new Error(data.error || `Request failed (${response.status}).`);

    }

    showResult(data);

  } catch (error) {

    showError(
      error.message === "Failed to fetch"
        ? "Could not connect to SpamGuard AI. The service may be waking up; wait a moment and try again."
        : (error.message || "Something went wrong. Please try again.")
    );

  } finally {

    checkBtn.disabled = false;

    checkBtn.innerHTML = 'Check message <span>→</span>';

  }

});


// ==========================================
// 13. AUTOMATIC COPYRIGHT YEAR
// ==========================================

const yearElement = document.getElementById("year");

if (yearElement) {

  yearElement.textContent = new Date().getFullYear();

}

// ==========================================
// 14. SCROLL REVEAL ANIMATION
// ==========================================

const revealElements = document.querySelectorAll(
    "section, .project-card, .skill-card"
);

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("reveal", "active");
            observer.unobserve(entry.target);
        }
    });
});

revealElements.forEach(element => {
    element.classList.add("reveal");
    revealObserver.observe(element);
});

// ==========================================
// 15. BACK TO TOP BUTTON
// ==========================================

const backToTopBtn = document.getElementById("back-to-top");

if (backToTopBtn) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add("show");
        } else {
            backToTopBtn.classList.remove("show");
        }
    });

    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}