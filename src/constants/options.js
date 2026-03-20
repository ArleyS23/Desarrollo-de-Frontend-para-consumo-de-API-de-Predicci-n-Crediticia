export const FORM_DEFAULT_VALUES = {
  age: "35",
  sex: "male",
  job: "2",
  housing: "own",
  savingAccounts: "little",
  checkingAccount: "moderate",
  creditAmount: "2500",
  duration: "24",
  purpose: "car",
};

export const FIELD_OPTIONS = {
  sex: [
    { value: "male", label: "Masculino" },
    { value: "female", label: "Femenino" },
  ],
  job: [
    { value: "0", label: "0 - No calificado (no residente)" },
    { value: "1", label: "1 - No calificado (residente)" },
    { value: "2", label: "2 - Calificado" },
    { value: "3", label: "3 - Altamente calificado" },
  ],
  housing: [
    { value: "own", label: "Propia" },
    { value: "rent", label: "Alquilada" },
    { value: "free", label: "Libre" },
  ],
  savingAccounts: [
    { value: "NA", label: "No aplica" },
    { value: "little", label: "Baja" },
    { value: "moderate", label: "Moderada" },
    { value: "quite rich", label: "Alta" },
    { value: "rich", label: "Muy alta" },
  ],
  checkingAccount: [
    { value: "NA", label: "No aplica" },
    { value: "little", label: "Baja" },
    { value: "moderate", label: "Moderada" },
    { value: "rich", label: "Alta" },
  ],
  purpose: [
    { value: "car", label: "Carro" },
    { value: "furniture/equipment", label: "Muebles / Equipamiento" },
    { value: "radio/TV", label: "Radio / TV" },
    { value: "domestic appliances", label: "Electrodomésticos" },
    { value: "repairs", label: "Reparaciones" },
    { value: "education", label: "Educación" },
    { value: "business", label: "Negocio" },
    { value: "vacation/others", label: "Vacaciones / Otros" },
  ],
};