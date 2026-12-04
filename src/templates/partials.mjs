export function feedback(lang) {
  const t =
    lang === "en"
      ? {
          title: "Was this page helpful?",
          note: "One click. No account, no form.",
          yes: "Yes",
          no: "No",
          thanks: "Thanks. Your answer stays in this browser.",
        }
      : {
          title: "هل كانت هذه الصفحة مفيدة؟",
          note: "نقرة واحدة. بلا حساب ولا نموذج.",
          yes: "نعم",
          no: "لا",
          thanks: "شكرًا. تبقى إجابتك في هذا المتصفح.",
        };
  return `<div class="feedback" data-feedback>
    <div class="feedback__copy"><strong>${t.title}</strong><span>${t.note}</span></div>
    <div class="feedback__actions" data-feedback-actions>
      <button class="feedback__btn" type="button" data-feedback-value="yes">${t.yes}</button>
      <button class="feedback__btn" type="button" data-feedback-value="no">${t.no}</button>
    </div>
    <p class="feedback__thanks" data-feedback-thanks hidden>${t.thanks}</p>
  </div>`;
}
