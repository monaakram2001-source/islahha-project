// الوصول إلى الفورم
const form = document.getElementById("contactForm");

// عند إرسال الفورم
form.addEventListener("submit", function(event) {
  event.preventDefault(); // منع إعادة تحميل الصفحة
  
  // قراءة القيم
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;
  
  // رسالة تأكيد
  alert("شكراً " + name + " ، تم إرسال رسالتك بنجاح ✅");
  
  // تفريغ الحقول بعد الإرسال
  form.reset();
});
