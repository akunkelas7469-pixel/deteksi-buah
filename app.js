async function autoLoadModel() {
  try {
    setStatus("Menghubungkan model YOLO...", "loading");

    const modelSource = new URL(
      CONFIG.defaultModelPath,
      import.meta.url
    ).href;

    const loadedModel = await YOLO.load(modelSource, {
      device: "auto"
    });

    state.model = loadedModel;

    elements.modelState.textContent = "MODEL READY";
    elements.deviceState.textContent =
      `DEVICE ${String(loadedModel.device || "auto").toUpperCase()}`;

    elements.startCamera.disabled = false;
    elements.chooseImage.disabled = false;

    setStatus("Model berhasil dimuat!", "ready");

    elements.previewHint.textContent =
      "Model siap. Silakan pilih kamera atau gambar buah.";

  } catch (error) {
    console.error(error);

    elements.modelState.textContent = "MODEL ERROR";
    setStatus("Model gagal dimuat. Periksa lokasi best.onnx.", "error");
  }
}
// Initialize the confidence readout and neutral empty state.
elements.confidence.value = String(CONFIG.defaultConfidence);
elements.confidenceValue.value = CONFIG.defaultConfidence.toFixed(2);
elements.confidenceValue.textContent = CONFIG.defaultConfidence.toFixed(2);
clearDetections();
// Initialize application
elements.confidence.value = String(CONFIG.defaultConfidence);
elements.confidenceValue.value = CONFIG.defaultConfidence.toFixed(2);
elements.confidenceValue.textContent = CONFIG.defaultConfidence.toFixed(2);

clearDetections();

// Automatically load YOLO model when website opens
autoLoadModel();
