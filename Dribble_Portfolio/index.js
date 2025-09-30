/*
// Add Font Awesome Kit (replace with your actual kit)
const faScript = document.createElement("script");
faScript.src = "https://kit.fontawesome.com/a076d05399.js";
document.head.appendChild(faScript);

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Navbar background on scroll
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 100) {
    navbar.style.backgroundColor = "rgba(10, 25, 47, 0.98)";
  } else {
    navbar.style.backgroundColor = "rgba(10, 25, 47, 0.95)";
  }
});

// Fade in animation on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Enhanced link interactions
document.querySelectorAll(".contact-link").forEach((link) => {
  link.addEventListener("click", function (e) {
    // Add click feedback
    this.style.transform = "scale(0.95)";
    setTimeout(() => {
      this.style.transform = "";
    }, 150);
  });
});

// Resume download tracking
document.querySelector(".resume-link").addEventListener("click", function () {
  // You can add analytics here
  console.log("Resume downloaded");
});
// Observe all fade-in elements
document.querySelectorAll(".fade-in").forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(30px)";
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(el);
});

// Enhanced form submission with validation
document
  .querySelector(".contact-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    // Basic validation
    if (!name || !email || !message) {
      showNotification("Please fill in all required fields", "error");
      return;
    }

    if (!isValidEmail(email)) {
      showNotification("Please enter a valid email address", "error");
      return;
    }

    if (phone && !isValidPhone(phone)) {
      showNotification("Please enter a valid phone number", "error");
      return;
    }

    // Simulate form submission
    simulateFormSubmission(name, email, phone, subject, message);
  });

// Phone validation function
function isValidPhone(phone) {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ""));
}

// Email validation function (add this if not already present)
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Update the simulateFormSubmission function to include phone
function simulateFormSubmission(name, email, phone, subject, message) {
  const submitBtn = document.querySelector(".submit-btn");
  const originalText = submitBtn.innerHTML;

  // Show loading state
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  submitBtn.disabled = true;

  // Simulate API call
  setTimeout(() => {
    // Show success message
    showNotification(
      "Message sent successfully! I'll get back to you soon.",
      "success"
    );

    // Reset form
    document.querySelector(".contact-form").reset();

    // Reset button
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;

    // Log form data
    console.log("Form submitted:", { name, email, phone, subject, message });
  }, 2000);
}
*/

// index.js - Fixed Version

// Notification System
function showNotification(message, type = "info") {
  // Remove existing notifications
  const existingNotification = document.querySelector(".notification");
  if (existingNotification) {
    existingNotification.remove();
  }

  // Create notification element
  const notification = document.createElement("div");
  notification.className = `notification ${type}`;
  notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">×</button>
    `;

  // Add styles
  notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${
          type === "error"
            ? "#f44336"
            : type === "success"
            ? "#4CAF50"
            : "#2196F3"
        };
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: 300px;
        animation: slideInRight 0.3s ease;
    `;

  // Close button
  const closeButton = notification.querySelector(".notification-close");
  closeButton.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 20px;
        cursor: pointer;
        padding: 0;
        margin: 0;
    `;

  closeButton.addEventListener("click", function () {
    notification.style.animation = "slideOutRight 0.3s ease";
    setTimeout(() => {
      notification.remove();
    }, 300);
  });

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (notification.parentElement) {
      notification.style.animation = "slideOutRight 0.3s ease";
      setTimeout(() => {
        notification.remove();
      }, 300);
    }
  }, 5000);

  document.body.appendChild(notification);

  // Add keyframes for animation if not already added
  if (!document.querySelector("#notification-styles")) {
    const style = document.createElement("style");
    style.id = "notification-styles";
    style.innerHTML = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
    document.head.appendChild(style);
  }
}

// Add Font Awesome Kit
const faScript = document.createElement("script");
faScript.src = "https://kit.fontawesome.com/a076d05399.js";
document.head.appendChild(faScript);

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Navbar background on scroll
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 100) {
    navbar.style.backgroundColor = "rgba(10, 25, 47, 0.98)";
  } else {
    navbar.style.backgroundColor = "rgba(10, 25, 47, 0.95)";
  }
});

// Fade in animation on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Enhanced link interactions
document.querySelectorAll(".contact-link").forEach((link) => {
  link.addEventListener("click", function (e) {
    // Add click feedback
    this.style.transform = "scale(0.95)";
    setTimeout(() => {
      this.style.transform = "";
    }, 150);
  });
});

// Resume download tracking
document.querySelector(".resume-link").addEventListener("click", function () {
  console.log("Resume downloaded");
});

// Observe all fade-in elements
document.querySelectorAll(".fade-in").forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(30px)";
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(el);
});

// Email validation function
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Enhanced email interaction
document.getElementById("emailLink").addEventListener("click", function (e) {
  e.preventDefault();

  // Create custom notification for email options
  showEmailOptions();
});

function showEmailOptions() {
  // Remove existing email options if any
  const existingEmailOptions = document.querySelector(".email-options");
  if (existingEmailOptions) {
    existingEmailOptions.remove();
  }

  // Create email options modal
  const emailOptions = document.createElement("div");
  emailOptions.className = "email-options";
  emailOptions.innerHTML = `
        <div class="email-options-content">
            <h5>Choose Email App</h5>
            <p>Select your preferred email application to send a message:</p>
            <div class="email-options-buttons">
                <button class="email-option-btn gmail-btn" onclick="openGmail()">
                    <i class="fab fa-google"></i> Gmail
                </button>
                <button class="email-option-btn outlook-btn" onclick="openOutlook()">
                    <i class="fas fa-envelope"></i> Outlook
                </button>
                <button class="email-option-btn default-btn" onclick="openDefaultEmail()">
                    <i class="fas fa-at"></i> Default Email
                </button>
                <button class="email-option-btn yahoo-btn" onclick="openYahooMail()">
                    <i class="fas fa-envelope"></i> Yahoo Mail
                </button>
                <button class="email-option-btn cancel-btn" onclick="closeEmailOptions()">
                    <i class="fas fa-times"></i> Cancel
                </button>
            </div>
        </div>
    `;

  document.body.appendChild(emailOptions);

  // Add styles for email options
  if (!document.querySelector("#email-options-styles")) {
    const style = document.createElement("style");
    style.id = "email-options-styles";
    style.innerHTML = `
            .email-options {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10001;
                animation: fadeIn 0.3s ease;
            }
            
            .email-options-content {
                background: var(--secondary-dark);
                padding: 2rem;
                border-radius: 15px;
                text-align: center;
                max-width: 400px;
                width: 90%;
                border: 1px solid var(--accent);
                animation: slideInUp 0.3s ease;
            }
            
            .email-options-content h5 {
                color: var(--text-primary);
                margin-bottom: 1rem;
                font-size: 1.3rem;
            }
            
            .email-options-content p {
                color: var(--text-secondary);
                margin-bottom: 1.5rem;
            }
            
            .email-options-buttons {
                display: flex;
                flex-direction: column;
                gap: 0.8rem;
            }
            
            .email-option-btn {
                padding: 12px 20px;
                border: none;
                border-radius: 8px;
                font-size: 1rem;
                font-weight: 500;
                cursor: pointer;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 10px;
            }
            
            .gmail-btn {
                background: #ea4335;
                color: white;
            }
            
            .gmail-btn:hover {
                background: #d33426;
                transform: translateY(-2px);
            }
            
            .outlook-btn {
                background: #0078d4;
                color: white;
            }
            
            .outlook-btn:hover {
                background: #106ebe;
                transform: translateY(-2px);
            }
            
            .default-btn {
                background: rgba(100, 255, 218, 0.1);
                color: var(--accent);
                border: 1px solid var(--accent);
            }
            
            .default-btn:hover {
                background: rgba(100, 255, 218, 0.2);
                transform: translateY(-2px);
            }
            
            .yahoo-btn {
                background: #720e9e;
                color: white;
            }
            
            .yahoo-btn:hover {
                background: #600d85;
                transform: translateY(-2px);
            }
            
            .cancel-btn {
                background: rgba(136, 146, 176, 0.1);
                color: var(--text-secondary);
                border: 1px solid rgba(136, 146, 176, 0.3);
                margin-top: 0.5rem;
            }
            
            .cancel-btn:hover {
                background: rgba(136, 146, 176, 0.2);
                transform: translateY(-2px);
            }
        `;
    document.head.appendChild(style);
  }
}

function openGmail() {
  const subject = "Regarding Your Portfolio";
  const body =
    "Hello Asuvathaman,\n\nI came across your portfolio and would like to connect with you regarding...";
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=rcasuvath1996@gmail.com&su=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  window.open(gmailUrl, "_blank");
  closeEmailOptions();
}

function openOutlook() {
  const subject = "Regarding Your Portfolio";
  const body =
    "Hello Asuvathaman,%0D%0A%0D%0AI came across your portfolio and would like to connect with you regarding...";
  const outlookUrl = `https://outlook.live.com/owa/?path=/mail/action/compose&to=rcasuvath1996@gmail.com&subject=${encodeURIComponent(
    subject
  )}&body=${body}`;

  window.open(outlookUrl, "_blank");
  closeEmailOptions();
}

function openDefaultEmail() {
  const subject = "Regarding Your Portfolio";
  const body =
    "Hello Asuvathaman,\n\nI came across your portfolio and would like to connect with you regarding...";
  const mailtoUrl = `mailto:rcasuvath1996@gmail.com?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  window.location.href = mailtoUrl;
  closeEmailOptions();
}

function openYahooMail() {
  const subject = "Regarding Your Portfolio";
  const body =
    "Hello Asuvathaman,\n\nI came across your portfolio and would like to connect with you regarding...";
  const yahooUrl = `https://compose.mail.yahoo.com/?to=rcasuvath1996@gmail.com&subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  window.open(yahooUrl, "_blank");
  closeEmailOptions();
}

function closeEmailOptions() {
  const emailOptions = document.querySelector(".email-options");
  if (emailOptions) {
    emailOptions.style.animation = "fadeOut 0.3s ease";
    setTimeout(() => {
      emailOptions.remove();
    }, 300);
  }
}

// Phone validation function
function isValidPhone(phone) {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ""));
}
// Enhanced phone number interaction
document.getElementById("phoneLink").addEventListener("click", function (e) {
  e.preventDefault();

  // Create custom notification for call options
  showCallOptions();
});

function showCallOptions() {
  // Remove existing call options if any
  const existingCallOptions = document.querySelector(".call-options");
  if (existingCallOptions) {
    existingCallOptions.remove();
  }

  // Create call options modal
  const callOptions = document.createElement("div");
  callOptions.className = "call-options";
  callOptions.innerHTML = `
        <div class="call-options-content">
            <h5>Choose an action</h5>
            <p>What would you like to do with this number?</p>
            <div class="call-options-buttons">
                <button class="call-option-btn call-btn" onclick="initiateCall()">
                    <i class="fas fa-phone"></i> Make a Call
                </button>
                <button class="call-option-btn message-btn" onclick="initiateMessage()">
                    <i class="fas fa-sms"></i> Send Message
                </button>
                <button class="call-option-btn cancel-btn" onclick="closeCallOptions()">
                    <i class="fas fa-times"></i> Cancel
                </button>
            </div>
        </div>
    `;

  document.body.appendChild(callOptions);

  // Add styles for call options
  if (!document.querySelector("#call-options-styles")) {
    const style = document.createElement("style");
    style.id = "call-options-styles";
    style.innerHTML = `
            .call-options {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10001;
                animation: fadeIn 0.3s ease;
            }
            
            .call-options-content {
                background: var(--secondary-dark);
                padding: 2rem;
                border-radius: 15px;
                text-align: center;
                max-width: 400px;
                width: 90%;
                border: 1px solid var(--accent);
                animation: slideInUp 0.3s ease;
            }
            
            .call-options-content h5 {
                color: var(--text-primary);
                margin-bottom: 1rem;
                font-size: 1.3rem;
            }
            
            .call-options-content p {
                color: var(--text-secondary);
                margin-bottom: 1.5rem;
            }
            
            .call-options-buttons {
                display: flex;
                flex-direction: column;
                gap: 1rem;
            }
            
            .call-option-btn {
                padding: 12px 20px;
                border: none;
                border-radius: 8px;
                font-size: 1rem;
                font-weight: 500;
                cursor: pointer;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 10px;
            }
            
            .call-btn {
                background: var(--accent);
                color: var(--primary-dark);
            }
            
            .call-btn:hover {
                background: #52e0c4;
                transform: translateY(-2px);
            }
            
            .message-btn {
                background: rgba(100, 255, 218, 0.1);
                color: var(--accent);
                border: 1px solid var(--accent);
            }
            
            .message-btn:hover {
                background: rgba(100, 255, 218, 0.2);
                transform: translateY(-2px);
            }
            
            .cancel-btn {
                background: rgba(136, 146, 176, 0.1);
                color: var(--text-secondary);
                border: 1px solid rgba(136, 146, 176, 0.3);
            }
            
            .cancel-btn:hover {
                background: rgba(136, 146, 176, 0.2);
                transform: translateY(-2px);
            }
            
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            @keyframes slideInUp {
                from { 
                    opacity: 0;
                    transform: translateY(30px);
                }
                to { 
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
    document.head.appendChild(style);
  }
}

function initiateCall() {
  // Direct call initiation
  window.location.href = "tel:+918058058721";
  closeCallOptions();
}

function initiateMessage() {
  // Direct message initiation (WhatsApp/Default SMS)
  const message = "Hello! I'm interested in your services.";
  window.location.href = `https://wa.me/918058058721?text=${encodeURIComponent(
    message
  )}`;
  closeCallOptions();
}

function closeCallOptions() {
  const callOptions = document.querySelector(".call-options");
  if (callOptions) {
    callOptions.style.animation = "fadeOut 0.3s ease";
    setTimeout(() => {
      callOptions.remove();
    }, 300);
  }
}

// Add fadeOut animation
if (!document.querySelector("#call-options-animations")) {
  const style = document.createElement("style");
  style.id = "call-options-animations";
  style.innerHTML = `
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
    `;
  document.head.appendChild(style);
}
// Form submission function
function simulateFormSubmission(name, email, phone, subject, message) {
  const submitBtn = document.querySelector(".submit-btn");
  const originalText = submitBtn.innerHTML;

  // Show loading state
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  submitBtn.disabled = true;

  // Simulate API call
  setTimeout(() => {
    // Show success message
    showNotification(
      "Message sent successfully! I'll get back to you soon.",
      "success"
    );

    // Reset form
    document.querySelector(".contact-form").reset();

    // Reset button
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;

    // Log form data
    console.log("Form submitted:", { name, email, phone, subject, message });
  }, 2000);
}

// Enhanced form submission with validation
document
  .querySelector(".contact-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    // Basic validation
    if (!name || !email || !message) {
      showNotification("Please fill in all required fields", "error");
      return;
    }

    if (!isValidEmail(email)) {
      showNotification("Please enter a valid email address", "error");
      return;
    }

    if (phone && !isValidPhone(phone)) {
      showNotification("Please enter a valid phone number", "error");
      return;
    }

    // Simulate form submission
    simulateFormSubmission(name, email, phone, subject, message);
  });

// Form submission handler
document
  .querySelector(".contact-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Thank you for your message! I will get back to you soon.");
    this.reset();
  });
