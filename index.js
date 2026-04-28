const billInput = document.getElementById('bill');
const peopleInput = document.getElementById('people');
const tipButtons = document.querySelectorAll('.amount');
const customTipInput = document.getElementById('custom-tip');
const tipAmountStrong = document.querySelector('.tip__amount .amount__text strong');
const totalAmountStrong = document.querySelector('.total__amount .amount__text strong');
const resetButton = document.querySelector('.reset__button');
const peopleField = document.getElementById('people-field');
const peopleError = document.getElementById('people-error');

billInput.addEventListener('input', calculateTip);
peopleInput.addEventListener('input', calculateTip);

customTipInput.addEventListener('input', function () {
  tipButtons.forEach((btn) => btn.classList.remove('selected'));
  calculateTip();
});

tipButtons.forEach((button) => {
  button.addEventListener('click', function () {
    tipButtons.forEach((btn) => btn.classList.remove('selected'));
    this.classList.add('selected');
    customTipInput.value = '';
    calculateTip();
  });
});

resetButton.addEventListener('click', function () {
  billInput.value = '';
  peopleInput.value = '';
  customTipInput.value = '';
  tipButtons.forEach((btn) => btn.classList.remove('selected'));
  if (tipAmountStrong) tipAmountStrong.textContent = '$0.00';
  if (totalAmountStrong) totalAmountStrong.textContent = '$0.00';
  setPeopleError(false);
});

function setPeopleError(show) {
  if (!peopleField || !peopleError || !peopleInput) return;
  peopleField.classList.toggle('has-error', show);
  peopleError.hidden = !show;
  peopleInput.setAttribute('aria-invalid', show ? 'true' : 'false');
  if (show) {
    peopleInput.setAttribute('aria-describedby', 'people-error');
  } else {
    peopleInput.removeAttribute('aria-describedby');
  }
}

function calculateTip() {
  const bill = parseFloat(billInput.value) || 0;
  const peopleRaw = peopleInput.value.trim();
  const people = parseInt(peopleInput.value, 10);
  const peopleIsZero =
    peopleRaw !== '' && !Number.isNaN(people) && people === 0;

  setPeopleError(peopleIsZero);

  const peopleCount = Number.isFinite(people) && people > 0 ? people : 0;

  let tipPercent = 0;

  tipButtons.forEach((button) => {
    if (button.classList.contains('selected')) {
      tipPercent = parseFloat(button.textContent) / 100;
    }
  });

  if (customTipInput.value !== '') {
    const custom = parseFloat(customTipInput.value);
    if (Number.isFinite(custom)) {
      tipPercent = custom / 100;
    }
  }

  const tipTotal = bill * tipPercent;
  const tipPerPerson = peopleCount > 0 ? tipTotal / peopleCount : 0;
  const totalPerPerson = peopleCount > 0 ? (bill + tipTotal) / peopleCount : 0;

  if (tipAmountStrong) tipAmountStrong.textContent = `$${tipPerPerson.toFixed(2)}`;
  if (totalAmountStrong) totalAmountStrong.textContent = `$${totalPerPerson.toFixed(2)}`;
}
