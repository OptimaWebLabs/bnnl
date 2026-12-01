/**
 * Contact Form Validation & Transparent Static Email Dispatch
 * Validates inputs honestly without simulating a fake backend submission.
 */
(() => {
  'use strict';

  const BNNL = (window.BNNL = window.BNNL || {});
  const COMPANY_EMAIL = 'bnniaganusalestari@gmail.com';

  BNNL.initContact = () => {
    const form = document.getElementById('contact-form');
    const statusPanel = document.getElementById('form-status');
    const mailtoLink = document.getElementById('mailto-dispatch');
    const copyBtn = document.getElementById('copy-inquiry');

    if (!form) return;

    const fields = {
      name: {
        input: document.getElementById('cf-name'),
        err: document.getElementById('err-name'),
        validate: (val) => (val.trim().length >= 2 ? '' : 'Mohon masukkan nama lengkap Anda (minimal 2 karakter).')
      },
      email: {
        input: document.getElementById('cf-email'),
        err: document.getElementById('err-email'),
        validate: (val) => {
          const trimmed = val.trim();
          if (!trimmed) return 'Alamat email wajib diisi.';
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
          return emailRegex.test(trimmed) ? '' : 'Format alamat email tidak valid.';
        }
      },
      phone: {
        input: document.getElementById('cf-phone'),
        err: document.getElementById('err-phone'),
        validate: (val) => {
          const trimmed = val.trim();
          if (!trimmed) return '';
          const phoneRegex = /^[0-9+\-() \t]{7,20}$/;
          return phoneRegex.test(trimmed) ? '' : 'Format nomor telepon tidak valid.';
        }
      },
      service: {
        input: document.getElementById('cf-service'),
        err: document.getElementById('err-service'),
        validate: (val) => (val.trim() ? '' : 'Mohon pilih bidang layanan yang dibutuhkan.')
      },
      message: {
        input: document.getElementById('cf-message'),
        err: document.getElementById('err-message'),
        validate: (val) => (val.trim().length >= 10 ? '' : 'Mohon uraikan kebutuhan proyek minimal 10 karakter.')
      }
    };

    let lastFormattedSummary = '';

    const setFieldError = (fieldObj, errorMsg) => {
      if (!fieldObj || !fieldObj.input) return;
      const wrapper = fieldObj.input.closest('.form-field');
      if (wrapper) {
        wrapper.classList.toggle('has-error', Boolean(errorMsg));
      }
      if (fieldObj.err) {
        fieldObj.err.textContent = errorMsg;
      }
      fieldObj.input.setAttribute('aria-invalid', errorMsg ? 'true' : 'false');
    };

    // Live error clearing on input/change
    Object.values(fields).forEach((fieldObj) => {
      if (!fieldObj.input) return;
      const evtName = fieldObj.input.tagName === 'SELECT' ? 'change' : 'input';
      fieldObj.input.addEventListener(evtName, () => {
        if (fieldObj.input.getAttribute('aria-invalid') === 'true') {
          setFieldError(fieldObj, fieldObj.validate(fieldObj.input.value));
        }
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      let firstInvalid = null;
      let hasError = false;

      Object.values(fields).forEach((fieldObj) => {
        if (!fieldObj.input) return;
        const errMsg = fieldObj.validate(fieldObj.input.value);
        setFieldError(fieldObj, errMsg);
        if (errMsg) {
          hasError = true;
          if (!firstInvalid) firstInvalid = fieldObj.input;
        }
      });

      if (hasError) {
        if (statusPanel) statusPanel.hidden = true;
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const name = fields.name.input.value.trim();
      const companyInput = document.getElementById('cf-company');
      const company = companyInput ? companyInput.value.trim() : '';
      const email = fields.email.input.value.trim();
      const phone = fields.phone.input.value.trim();
      const service = fields.service.input.value.trim();
      const message = fields.message.input.value.trim();

      const subject = `Permintaan Informasi Layanan: ${service} — ${company || name}`;
      const bodyLines = [
        'Yth. Tim PT. Bhinneka Niaga Nusa Lestari,',
        '',
        'Berikut detail permintaan diskusi proyek / penawaran:',
        `Nama Lengkap    : ${name}`,
        company ? `Perusahaan      : ${company}` : null,
        `Email           : ${email}`,
        phone ? `Nomor Telepon   : ${phone}` : null,
        `Bidang Layanan  : ${service}`,
        '',
        'Detail Kebutuhan:',
        message,
        '',
        'Terima kasih.'
      ].filter((line) => line !== null);

      lastFormattedSummary = `Kepada: ${COMPANY_EMAIL}\nSubjek: ${subject}\n\n${bodyLines.join('\n')}`;

      if (mailtoLink) {
        mailtoLink.href = `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
      }

      if (statusPanel) {
        statusPanel.hidden = false;
        statusPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        if (!lastFormattedSummary) return;
        const originalText = 'Salin Ringkasan Pesan';
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(lastFormattedSummary);
          } else {
            const temp = document.createElement('textarea');
            temp.value = lastFormattedSummary;
            temp.setAttribute('readonly', '');
            temp.style.position = 'fixed';
            temp.style.left = '-9999px';
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            document.body.removeChild(temp);
          }
          copyBtn.textContent = 'Ringkasan Disalin';
          window.setTimeout(() => {
            copyBtn.textContent = originalText;
          }, 2400);
        } catch {
          copyBtn.textContent = 'Gagal Menyalin';
          window.setTimeout(() => {
            copyBtn.textContent = originalText;
          }, 2400);
        }
      });
    }
  };
})();
