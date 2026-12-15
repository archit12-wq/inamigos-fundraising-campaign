import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildUpiUri,
  buildWhatsappConfirmationText,
  calculateImpact,
  filterLedger,
  formatCertificateId,
  formatCurrencyInr,
  generateOutreachMessage,
  summarizeLedger,
  validateDonationForm,
} from './fundraising';
import { INITIAL_DONATIONS } from '../data/campaign';

test('buildUpiUri encodes official InAmigos UPI ID and optional amount cleanly', () => {
  const withAmount = buildUpiUri({ amount: 500, note: 'Stray Animal Care' });
  assert.ok(withAmount.startsWith('upi://pay?'));
  assert.ok(withAmount.includes('pa=inamigosfoundation%40icici'));
  assert.ok(withAmount.includes('am=500'));
  assert.ok(withAmount.includes('cu=INR'));

  const withoutAmount = buildUpiUri({ amount: '' });
  assert.ok(!withoutAmount.includes('am='));
});

test('calculateImpact computes deterministic meal and school supply equivalents', () => {
  const animalImpact = calculateImpact(500, 'animals');
  assert.equal(animalImpact.primaryMetric, '20 nourishing meals');
  assert.equal(animalImpact.items.length, 3);

  const eduImpact = calculateImpact(500, 'education');
  assert.equal(eduImpact.primaryMetric, '5 learning supply packs');

  const bothImpact = calculateImpact(500, 'both');
  assert.equal(bothImpact.primaryMetric, '10 animal meals & 2 study packs');

  const singleUnitAnimal = calculateImpact(250, 'animals');
  assert.equal(singleUnitAnimal.items[1].quantity, '1 care unit');

  const zeroImpact = calculateImpact(0, 'animals');
  assert.equal(zeroImpact.primaryMetric, '0 nourishing meals');
});

test('validateDonationForm rejects empty or invalid inputs and accepts valid data', () => {
  const emptyResult = validateDonationForm({
    donorName: '',
    amount: '',
    cause: 'animals',
    utr: '',
    note: '',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.donorName);
  assert.ok(emptyResult.errors.amount);

  const badUtr = validateDonationForm({
    donorName: 'Aarav Patel',
    amount: '250',
    cause: 'education',
    utr: '12',
    note: '',
  });
  assert.equal(badUtr.valid, false);
  assert.ok(badUtr.errors.utr);

  const validResult = validateDonationForm({
    donorName: 'Ananya Sharma',
    amount: '500',
    cause: 'education',
    utr: '41928374',
    note: 'Happy to help',
  });
  assert.equal(validResult.valid, true);
  assert.equal(validResult.parsedAmount, 500);
});

test('summarizeLedger and filterLedger compute accurate fundraising totals', () => {
  const summary = summarizeLedger(INITIAL_DONATIONS, 10000);
  assert.equal(summary.totalRaised, 1500);
  assert.equal(summary.confirmedTotal, 1250);
  assert.equal(summary.totalDonors, 3);
  assert.equal(summary.confirmedCount, 2);
  assert.equal(summary.pendingCount, 1);
  assert.equal(summary.goalPercent, 15);

  const animalsOnly = filterLedger(INITIAL_DONATIONS, 'animals', 'all');
  assert.equal(animalsOnly.length, 1);
  assert.equal(animalsOnly[0].donorName, 'Meera Deshmukh');

  const pendingOnly = filterLedger(INITIAL_DONATIONS, 'all', 'pending_screenshot');
  assert.equal(pendingOnly.length, 1);
  assert.equal(pendingOnly[0].donorName, 'Kavita Kulkarni');
});

test('generateOutreachMessage includes official UPI, bank details, intern name, and certificate note', () => {
  const message = generateOutreachMessage({
    audience: 'family',
    cause: 'animals',
    internName: 'Rohan',
  });
  assert.ok(message.includes('Rohan'));
  assert.ok(message.includes('inamigosfoundation@icici'));
  assert.ok(message.includes('028205005839'));
  assert.ok(message.includes('Donor Certificate'));
});

test('formatCertificateId, formatCurrencyInr, and buildWhatsappConfirmationText format cleanly', () => {
  const certId = formatCertificateId(new Date('2026-12-14T00:00:00Z'), 7);
  assert.equal(certId, 'IAF-2026-0007');
  assert.equal(formatCurrencyInr(12500), '₹12,500');

  const summary = buildWhatsappConfirmationText(INITIAL_DONATIONS[0]);
  assert.ok(summary.includes('Meera Deshmukh'));
  assert.ok(summary.includes('₹500'));
  assert.ok(summary.includes('IAF-2026-1041'));
});
