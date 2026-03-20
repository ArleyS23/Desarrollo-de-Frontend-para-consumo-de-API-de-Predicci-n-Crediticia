function getPredictionLabel(prediction) {
  if (prediction === "good") {
    return {
      icon: "✔",
      title: "Crédito aprobado",
      subtitle: "El solicitante presenta bajo riesgo crediticio.",
      tone: "success",
    };
  }

  return {
    icon: "✖",
    title: "Crédito rechazado",
    subtitle: "El solicitante presenta riesgo crediticio alto.",
    tone: "danger",
  };
}

export default function PredictionResult({ result }) {
  if (!result) {
    return null;
  }

  const status = getPredictionLabel(result.prediction);
  const probabilityText =
    typeof result.probability === "number" ? `${(result.probability * 100).toFixed(2)}%` : "No disponible";

  return (
    <section className={`prediction-card ${status.tone}`}>
      <p className="prediction-icon" aria-hidden="true">
        {status.icon}
      </p>
      <div>
        <h2>{status.title}</h2>
        <p>{status.subtitle}</p>
        <p>
          <strong>Probabilidad de aprobación:</strong> {probabilityText}
        </p>
      </div>
    </section>
  );
}