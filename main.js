// === Auto Bengali Input Helper Script ===
// Version: 1.0
// Author: Sadman Hafiz Shohan

(function () {
  'use strict';

  // =============================
  // ১️⃣ দং / পিং রিমুভ + মন্তব্য যোগ
  // =============================
  function cleanInputsAndAddComment() {
    const inputs = document.querySelectorAll('input[type="text"], input:not([type])');
    let corrected = false;

    inputs.forEach(input => {
      if (!input.value) return;

      let newValue = input.value
        .replace(/^\s*(দং|পিং)\s*/g, '')
        .replace(/\s*(দং|পিং)\s*$/g, '');

      if (newValue !== input.value) {
        console.log(`✅ সংশোধন: "${input.value}" → "${newValue}"`);
        input.value = newValue;
        corrected = true;

        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });

    if (corrected) {
      const textarea = document.querySelector('textarea.comments, textarea[name="comments"]');
      if (textarea) {
        textarea.value = '১। নাম সংশোধন করা হল';
        textarea.dispatchEvent(new Event('input', { bubbles: true }));
        textarea.dispatchEvent(new Event('change', { bubbles: true }));
        console.log('📝 মন্তব্য যোগ করা হয়েছে।');
      } else {
        console.warn('⚠️ মন্তব্য বক্স পাওয়া যায়নি।');
      }
    }
  }

  window.addEventListener('load', () => setTimeout(cleanInputsAndAddComment, 1000));
  new MutationObserver(() => cleanInputsAndAddComment())
    .observe(document.body, { childList: true, subtree: true });


  // =============================
  // ২️⃣ স্বয়ংক্রিয় dropdown select
  // =============================
  function autoSelectDropdowns() {
    const surveyDropdown = Array.from(document.querySelectorAll('select')).find(sel =>
      sel.labels && sel.labels[0] && sel.labels[0].textContent.includes('ভূমি জরিপের ধরন')
    );

    if (surveyDropdown) {
      const rsOption = Array.from(surveyDropdown.options).find(opt => opt.text.trim() === 'আর এস');
      if (rsOption) {
        surveyDropdown.value = rsOption.value;
        surveyDropdown.dispatchEvent(new Event('change', { bubbles: true }));
        console.log('✅ ভূমি জরিপের ধরন → আর এস');
      }
    }

    const sourceDropdown = Array.from(document.querySelectorAll('select')).find(sel =>
      sel.labels && sel.labels[0] && sel.labels[0].textContent.includes('মালিকানা সূত্র')
    );

    if (sourceDropdown) {
      const lastSurveyOption = Array.from(sourceDropdown.options).find(opt => opt.text.trim() === 'সর্বশেষ জরিপ অনুযায়ী');
      if (lastSurveyOption) {
        sourceDropdown.value = lastSurveyOption.value;
        sourceDropdown.dispatchEvent(new Event('change', { bubbles: true }));
        console.log('✅ মালিকানা সূত্র → সর্বশেষ জরিপ অনুযায়ী');
      }
    }
  }

  window.addEventListener('load', () => setTimeout(autoSelectDropdowns, 1000));
  new MutationObserver(() => autoSelectDropdowns())
    .observe(document.body, { childList: true, subtree: true });


  // =============================
  // ৩️⃣ Enter দিলে ক্রম অনুযায়ী বাংলা নম্বর
  // =============================
  function setupAutoBanglaNumbering() {
    function toBanglaNumber(num) {
      const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
      return String(num).split('').map(d => banglaDigits[d] || d).join('');
    }

    const textarea = document.querySelector('textarea');
    if (!textarea) return;

    textarea.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const lines = textarea.value.split('\n');
        const lastLine = lines[lines.length - 1].trim();
        const match = lastLine.match(/^([০-৯]+)।/);
        let nextNum = 1;

        if (match) {
          const map = {'০':0,'১':1,'২':2,'৩':3,'৪':4,'৫':5,'৬':6,'৭':7,'৮':8,'৯':9};
          const num = parseInt(match[1].split('').map(ch => map[ch]).join('')) + 1;
          nextNum = num;
        } else if (lines.length > 1) {
          nextNum = lines.length;
        }

        textarea.value += `\n${toBanglaNumber(nextNum)}। `;
        textarea.dispatchEvent(new Event('input', { bubbles: true }));
      }
    });

    console.log("✅ বাংলা নম্বরিং সক্রিয় আছে");
  }

  window.addEventListener('load', () => setTimeout(setupAutoBanglaNumbering, 1200));
})();
