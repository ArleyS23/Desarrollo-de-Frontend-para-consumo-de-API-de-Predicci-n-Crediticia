import { useState } from "react";
import FormField from "./components/FormField";
import PredictionResult from "./components/PredictionResult";
import { FIELD_OPTIONS, FORM_DEFAULT_VALUES } from "./constants/options";
import { requestCreditPrediction } from "./services/creditApi";
import { buildCreditPayload, validateFormData } from "./utils/creditPayload";

export default function App() {
  const [formData, setFormData] = useState(FORM_DEFAULT_VALUES);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [apiError, setApiError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));

    if (errors[name]) {
      setErrors((previous) => ({ ...previous, [name]: undefined }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setApiError("");

    const validationErrors = validateFormData(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setResult(null);
      return;
    }

    setErrors({});
    setIsLoading(true);

    try {
      const payload = buildCreditPayload(formData);
      const predictionResponse = await requestCreditPrediction(payload);
      setResult(predictionResponse);
    } catch (error) {
      setResult(null);
      setApiError(error.message || "No se pudo conectar con la API.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setFormData(FORM_DEFAULT_VALUES);
    setErrors({});
    setApiError("");
    setResult(null);
  };

  return (
    <main className="app-shell">
      <section className="app-card">
        <header>
          <p className="kicker">Deep Learning Services</p>
          <h1>Predicción Crediticia con MLP</h1>
          <p>
            Ingresa la información del solicitante para obtener una predicción de riesgo crediticio desde la API
            FastAPI.
          </p>
        </header>

        <form className="credit-form" onSubmit={handleSubmit}>
          <div className="grid-two-columns">
            <FormField
              id="age"
              label="Edad"
              type="number"
              min="1"
              step="1"
              value={formData.age}
              onChange={handleChange}
              error={errors.age}
            />

            <FormField
              id="sex"
              label="Sexo"
              options={FIELD_OPTIONS.sex}
              value={formData.sex}
              onChange={handleChange}
            />

            <FormField
              id="job"
              label="Nivel laboral"
              options={FIELD_OPTIONS.job}
              value={formData.job}
              onChange={handleChange}
            />

            <FormField
              id="housing"
              label="Tipo de vivienda"
              options={FIELD_OPTIONS.housing}
              value={formData.housing}
              onChange={handleChange}
            />

            <FormField
              id="savingAccounts"
              label="Cuenta de ahorros"
              options={FIELD_OPTIONS.savingAccounts}
              value={formData.savingAccounts}
              onChange={handleChange}
            />

            <FormField
              id="checkingAccount"
              label="Cuenta corriente"
              options={FIELD_OPTIONS.checkingAccount}
              value={formData.checkingAccount}
              onChange={handleChange}
            />

            <FormField
              id="creditAmount"
              label="Monto del crédito"
              type="number"
              min="1"
              step="0.01"
              value={formData.creditAmount}
              onChange={handleChange}
              error={errors.creditAmount}
            />

            <FormField
              id="duration"
              label="Duración (meses)"
              type="number"
              min="1"
              step="1"
              value={formData.duration}
              onChange={handleChange}
              error={errors.duration}
            />

            <FormField
              id="purpose"
              label="Propósito"
              options={FIELD_OPTIONS.purpose}
              value={formData.purpose}
              onChange={handleChange}
            />
          </div>

          <div className="actions">
            <button type="submit" className="primary" disabled={isLoading}>
              {isLoading ? "Consultando API..." : "Predecir riesgo"}
            </button>
            <button type="button" className="secondary" onClick={handleReset} disabled={isLoading}>
              Limpiar
            </button>
          </div>
        </form>

        {apiError ? (
          <div className="api-error" role="alert">
            <strong>No fue posible obtener la predicción.</strong>
            <p>{apiError}</p>
          </div>
        ) : null}

        <PredictionResult result={result} />
      </section>
    </main>
  );
}