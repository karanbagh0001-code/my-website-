const websiteName = "Aadharshila Classes";
document.title = `${websiteName} | Premium Coaching Institute`;
const logo = document.querySelector(".logo");
if (logo) logo.textContent = websiteName;

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("in-view");
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".fade-up").forEach((element) => observer.observe(element));

const form = document.getElementById("enrollmentForm");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const payload = [
      "*New Enrollment Inquiry*",
      `Student Name: ${formData.get("studentName")}`,
      `Mobile Number: ${formData.get("mobile")}`,
      `Class: ${formData.get("className")}`,
      `Address: ${formData.get("address")}`,
    ].join("\n");

    const url = `https://wa.me/918899480009?text=${encodeURIComponent(payload)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}
