export function buildCreditPayload(formData) {
  return {
    Age: Number(formData.age),
    Sex: formData.sex,
    Job: Number(formData.job),
    Housing: formData.housing,
    "Saving accounts": formData.savingAccounts,
    "Checking account": formData.checkingAccount,
    "Credit amount": Number(formData.creditAmount),
    Duration: Number(formData.duration),
    Purpose: formData.purpose,
  };
}

export function validateFormData(formData) {
  const errors = {};

  if (!formData.age || Number(formData.age) <= 0) {
    errors.age = "La edad debe ser mayor que 0.";
  }

  if (!formData.creditAmount || Number(formData.creditAmount) <= 0) {
    errors.creditAmount = "El monto del crédito debe ser mayor que 0.";
  }

  if (!formData.duration || Number(formData.duration) <= 0) {
    errors.duration = "La duración debe ser mayor que 0.";
  }

  return errors;
}