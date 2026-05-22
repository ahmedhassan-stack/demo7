const contactForm = document.getElementById("contactForm");

if (contactForm) {
  const { setStatus, setFieldError } = window.NaqlatyHelpers;
  const statusBox = document.getElementById("contactStatus");
  const fields = [...contactForm.querySelectorAll(".control")];

  function validateField(field) {
    const value = field.value.trim();

    if (field.hasAttribute("required") && !value) {
      setFieldError(field, "هذا الحقل مطلوب.");
      return false;
    }

    if (field.id === "contactPhone") {
      const clean = value.replace(/[^\d]/g, "");
      if (!/^(05\d{8}|9665\d{8})$/.test(clean)) {
        setFieldError(field, "أدخل رقم جوال سعودي صحيح.");
        return false;
      }
    }

    setFieldError(field, "");
    return true;
  }

  fields.forEach((field) => {
    field.addEventListener("input", () => validateField(field));
    field.addEventListener("change", () => validateField(field));
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    setStatus(statusBox, "", "");

    const valid = fields.map(validateField).every(Boolean);
    if (!valid) {
      setStatus(statusBox, "error", "يرجى مراجعة الحقول المطلوبة ثم إعادة الإرسال.");
      return;
    }

    const message = [
      "السلام عليكم، لدي استفسار عبر موقع نقلتي.",
      "",
      `الاسم: ${document.getElementById("contactName").value.trim()}`,
      `الجوال: ${document.getElementById("contactPhone").value.trim()}`,
      `نوع الخدمة: ${document.getElementById("contactService").value}`,
      `عنوان الرسالة: ${document.getElementById("contactSubject").value.trim()}`,
      `التفاصيل: ${document.getElementById("contactMessage").value.trim()}`
    ].join("\n");

    const url = `https://wa.me/966551234567?text=${encodeURIComponent(message)}`;
    const popup = window.open(url, "_blank", "noopener");
    if (!popup) {
      window.location.href = url;
    }

    setStatus(statusBox, "success", "تم تجهيز الرسالة وفتح واتساب بنجاح.");
    contactForm.reset();
  });
}

