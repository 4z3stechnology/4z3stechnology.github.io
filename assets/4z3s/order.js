/* No third-party SDK, network request, persistence or automatic submission. */
(function () {
  'use strict';
  const form = document.getElementById('order-form');
  if (!form) return;
  const feedback = document.getElementById('order-feedback');
  const phone = form.elements.namedItem('phone');
  const name = form.elements.namedItem('name');
  const description = form.elements.namedItem('description');
  const value = (key) => String(form.elements.namedItem(key).value || '').trim();
  function validate() {
    name.setCustomValidity(value('name') ? '' : 'Masukkan nama lengkap.');
    const digits = value('phone').replace(/\D/g, '');
    phone.setCustomValidity(/^[+0-9\s().-]+$/.test(value('phone')) && digits.length >= 8 && digits.length <= 15 ? '' : 'Masukkan nomor telepon yang valid (8-15 digit).');
    description.setCustomValidity(value('description').length >= 10 ? '' : 'Deskripsikan kebutuhan minimal 10 karakter.');
    return form.reportValidity();
  }
  [phone, name, description].forEach(field => field.addEventListener('input', () => field.setCustomValidity('')));
  function openMessage(channel) {
    if (!validate()) return;
    const body = [
      'Halo, saya ingin berkonsultasi dengan 4Z3S TECHNOLOGY.', '',
      'Nama: ' + value('name'), 'Instansi: ' + (value('organization') || '-'),
      'WhatsApp: ' + value('phone'), 'Email: ' + (value('email') || '-'),
      'Jenis pelanggan: ' + value('customer'), 'Layanan: ' + value('service'),
      'Anggaran: ' + value('budget'), 'Target: ' + (value('deadline') || '-'), '',
      'Kebutuhan aplikasi:', value('description'), '', 'Terima kasih.'
    ].join('\n');
    if (channel === 'wa') {
      feedback.textContent = 'WhatsApp dibuka dengan draft pesan. Periksa isi dan tekan Kirim. Belum ada konfirmasi pengiriman.';
      window.location.assign('https://wa.me/6282396808509?text=' + encodeURIComponent(body));
    } else if (channel === 'email') {
      feedback.textContent = 'Draft email disiapkan. Periksa isi dan tekan Kirim di aplikasi email. Belum ada konfirmasi pengiriman.';
      window.location.assign('mailto:4z3stechnology76@gmail.com?subject=' + encodeURIComponent('Permintaan konsultasi 4Z3S TECHNOLOGY') + '&body=' + encodeURIComponent(body));
    }
  }
  form.addEventListener('submit', event => { event.preventDefault(); });
  form.querySelectorAll('[data-order-channel]').forEach(button => {
    button.disabled = false;
    button.addEventListener('click', () => openMessage(button.dataset.orderChannel));
  });
}());
