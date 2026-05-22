const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
  const { setStatus, setFieldError } = window.NaqlatyHelpers;
  const submitBtn = document.getElementById("submitBtn");
  const statusBox = document.getElementById("statusBox");
  const btnLabel = submitBtn?.querySelector(".btn-label");
  const spinnerSlot = document.getElementById("spinnerSlot");
  const fields = [...bookingForm.querySelectorAll(".control")];
  const dateField = document.getElementById("moveDate");

  if (dateField) {
    const today = new Date();
    const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
      .toISOString()
      .split("T")[0];
    dateField.min = localDate;
  }

  function validateField(field) {
    const value = field.value.trim();

    if (field.hasAttribute("required") && !value) {
      setFieldError(field, "هذا الحقل مطلوب.");
      return false;
    }

    if (field.id === "phone") {
      const clean = value.replace(/[^\d]/g, "");
      if (!/^(05\d{8}|9665\d{8})$/.test(clean)) {
        setFieldError(field, "أدخل رقم جوال سعودي صحيح.");
        return false;
      }
    }

    if (field.id === "moveDate" && value) {
      const selected = new Date(value);
      const min = new Date(field.min);
      if (selected < min) {
        setFieldError(field, "اختر تاريخاً حالياً أو قادماً.");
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

  function buildWhatsappMessage(data) {
    return [
      "السلام عليكم، أرغب بحجز خدمة نقل أثاث لدى نقلتي.",
      "",
      "تفاصيل الطلب:",
      `الاسم الكامل: ${data.fullName}`,
      `رقم الجوال: ${data.phone}`,
      `مدينة النقل: ${data.moveCity}`,
      `الحي الحالي: ${data.currentDistrict}`,
      `الموقع الجديد: ${data.newLocation}`,
      `نوع العقار: ${data.propertyType}`,
      `عدد الغرف: ${data.roomsCount}`,
      `الدور: ${data.floorNumber}`,
      `هل يوجد مصعد؟: ${data.elevator}`,
      `هل يوجد أثاث ثقيل؟: ${data.heavyFurniture}`,
      `هل يحتاج تغليف؟: ${data.needsWrapping}`,
      `هل يحتاج فك وتركيب؟: ${data.needsAssembly}`,
      `التاريخ: ${data.moveDate}`,
      `الوقت: ${data.moveTime}`,
      `ملاحظات إضافية: ${data.notes || "لا يوجد"}`
    ].join("\n");
  }

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    setStatus(statusBox, "", "");

    const isValid = fields.map(validateField).every(Boolean);
    if (!isValid) {
      setStatus(statusBox, "error", "يرجى تصحيح الحقول المظللة ثم إعادة الإرسال.");
      return;
    }

    submitBtn.disabled = true;
    if (spinnerSlot) {
      spinnerSlot.innerHTML = '<span class="spinner" aria-hidden="true"></span>';
    }
    if (btnLabel) {
      btnLabel.textContent = "جاري فتح واتساب...";
    }

    const formData = {
      fullName: document.getElementById("fullName").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      moveCity: document.getElementById("moveCity").value.trim(),
      currentDistrict: document.getElementById("currentDistrict").value.trim(),
      newLocation: document.getElementById("newLocation").value.trim(),
      propertyType: document.getElementById("propertyType").value,
      roomsCount: document.getElementById("roomsCount").value,
      floorNumber: document.getElementById("floorNumber").value,
      elevator: document.getElementById("elevator").value,
      heavyFurniture: document.getElementById("heavyFurniture").value,
      needsWrapping: document.getElementById("needsWrapping").value,
      needsAssembly: document.getElementById("needsAssembly").value,
      moveDate: document.getElementById("moveDate").value,
      moveTime: document.getElementById("moveTime").value,
      notes: document.getElementById("notes").value.trim()
    };

    const url = `https://wa.me/966551234567?text=${encodeURIComponent(buildWhatsappMessage(formData))}`;
    const popup = window.open(url, "_blank", "noopener");
    if (!popup) {
      window.location.href = url;
    }

    setStatus(statusBox, "success", "تم تجهيز رسالة الحجز وفتح واتساب بنجاح.");
    bookingForm.reset();
    submitBtn.disabled = false;
    if (spinnerSlot) spinnerSlot.innerHTML = "";
    if (btnLabel) btnLabel.textContent = "إرسال الطلب عبر واتساب";
  });
}

