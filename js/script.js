const studio = document.querySelector('#studio');
const controls = studio.querySelector('.scene-controls');
const caption = studio.querySelector('#scene-caption');
const captions = {
  all: caption.textContent,
  paper: 'الدفتر: أرتّب الصورة والعنوان ومسار القراءة قبل كتابة الشيفرة.',
  web: 'الويب: تأخذ الخطوط الأولى شكل صفحة كاملة للقراءة والاستكشاف.',
  phone: 'الهاتف: أعيد ترتيب الواجهة نفسها لتلائم راحة اليد.',
};

controls.hidden = false;
controls.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-view]');
  if (!button) return;
  studio.dataset.view = button.dataset.view;
  caption.textContent = captions[button.dataset.view];
  for (const option of controls.querySelectorAll('button')) {
    option.setAttribute('aria-pressed', String(option === button));
  }
});
