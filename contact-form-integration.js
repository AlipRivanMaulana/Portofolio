/*
Tambahkan handler ini ke script.js portfolio.
Pastikan tidak ada handler submit lama yang masih memanggil mailto untuk form yang sama.
Field ID harus sesuai front.html: contact-form, sender-name, sender-email, sender-message.
*/
document.querySelector("#contact-form")?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const originalText = button?.textContent;

  if (button) {
    button.disabled = true;
    button.textContent = "Mengirim...";
  }

  try {
    const response = await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: document.querySelector("#sender-name").value.trim(),
        email: document.querySelector("#sender-email").value.trim(),
        message: document.querySelector("#sender-message").value.trim()
      })
    });

    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Pesan gagal dikirim.");

    form.reset();
    alert("Terima kasih! Pesan kamu berhasil dikirim.");
  } catch (error) {
    alert(error.message || "Tidak dapat mengirim pesan. Coba lagi.");
  } finally {
    if (button) {
      button.disabled = false;
      button.textContent = originalText || "Kirim pesan";
    }
  }
});