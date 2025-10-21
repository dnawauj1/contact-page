const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = '送信中…';
    }

    try {
      const data = new FormData(form);
      const response = await fetch(form.action, {
        method: form.method,
        body: data,
        headers: { 'Accept': 'application/json' },
        referrerPolicy: 'no-referrer'
      });
      if (response.ok) {
        window.location.href = "thanks.html"; // サンクスページへ移動
      } else {
        alert("送信に失敗しました。もう一度お試しください。");
      }
    } catch (err) {
      alert("ネットワークエラーが発生しました。接続状況をご確認のうえ、再度お試しください。");
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = '送信する';
      }
    }
  });
}
