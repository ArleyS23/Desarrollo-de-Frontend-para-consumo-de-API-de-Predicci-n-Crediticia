# Frontend de Predicción Crediticia (MLP)

Aplicación web desarrollada en React para consumir la API de predicción crediticia del proyecto `credit_scoring`.

## Descripción del proyecto

Este frontend permite:

- Capturar datos de un solicitante de crédito en un formulario.
- Consumir el endpoint `POST /mlp_demo` de la API FastAPI.
- Mostrar el resultado de predicción (`good` / `bad`) con mensaje visual amigable.
- Mostrar la probabilidad de aprobación retornada por la API.
- Manejar errores de validación y fallos de conexión.

## Tecnologías utilizadas

- React 18
- Vite 5
- JavaScript (ESM)
- CSS moderno (responsive)

## Estructura de carpetas

```text
frontend/
├── src/
│   ├── components/
│   ├── constants/
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── .env.example
├── index.html
├── package.json
└── vite.config.js
```

## Instalación del proyecto

1. Ir a la carpeta del frontend:

```bash
cd python/credit_scoring/frontend
```

2. Instalar dependencias:

```bash
npm install
```

3. Configurar URL de la API:

```bash
copy .env.example .env
```

Editar `.env` si necesitas otra URL:

```env
VITE_API_BASE_URL=http://localhost:8000
```

## Ejecución del proyecto

```bash
npm run dev
```

Abrir en navegador la URL que muestra Vite (normalmente `http://localhost:5173`).

## Ejecución end-to-end local (API + Frontend)

1. En una terminal, iniciar la API:

```bash
cd python/credit_scoring
"c:/Users/minic/OneDrive/Documentos/Universidad/Deep learning/deep_learning_services/deep_learning_services/.venv/Scripts/python.exe" -m uvicorn recovered_api.app:app --host 0.0.0.0 --port 8000
```

2. En otra terminal, iniciar el frontend:

```bash
cd python/credit_scoring/frontend
npm run dev -- --host 0.0.0.0 --port 5173
```

3. Abrir `http://localhost:5173` y enviar el formulario.

## Ejemplo de uso

1. Completar el formulario con los datos solicitados.
2. Presionar **Predecir riesgo**.
3. Revisar el resultado:
   - ✔ Crédito aprobado
   - ✖ Crédito rechazado
4. Verificar la probabilidad de aprobación.

## URL de la API utilizada

- Base URL por defecto: `http://localhost:8000`
- Endpoint: `POST /mlp_demo`
- URL completa: `http://localhost:8000/mlp_demo`

## Integrantes del grupo

- Cristian Camilo Alarcon Delgadillo   
- Jonathan David Lancheros Bello
- Brayan Arley Saenz Cortes

## Repositorio

Publicar este proyecto en GitHub, GitLab o Bitbucket con:

- Código fuente completo.
- Historial de commits.
- Este README actualizado con los integrantes reales.
