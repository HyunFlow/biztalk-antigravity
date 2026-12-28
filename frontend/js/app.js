const API_BASE =
  window.location.protocol === "file:" ||
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1"
    ? "http://localhost:8000"
    : "";

const inputTextEl = document.getElementById("inputText");
const outputTextEl = document.getElementById("outputText");
const targetButtons = document.querySelectorAll(".target-btn");
const convertBtn = document.getElementById("convertBtn");
const copyBtn = document.getElementById("copyBtn");
const loadingIndicator = document.getElementById("loadingIndicator");
const statusMessage = document.getElementById("statusMessage");

function setStatus(message, type = "info") {
  statusMessage.textContent = message;
  statusMessage.classList.remove("is-error", "is-success");
  if (type === "error") {
    statusMessage.classList.add("is-error");
  } else if (type === "success") {
    statusMessage.classList.add("is-success");
  }
}

function setLoading(isLoading) {
  convertBtn.disabled = isLoading;
  convertBtn.textContent = isLoading ? "변환 중..." : "변환하기";
  loadingIndicator.hidden = !isLoading;
}

function selectTarget(selectedButton) {
  targetButtons.forEach((button) => {
    const isSelected = button === selectedButton;
    button.classList.toggle("active", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
}

async function convertTone() {
  const text = inputTextEl.value;
  const activeButton = document.querySelector(".target-btn.active");
  const target = activeButton?.dataset.target;

  if (!text.trim()) {
    setStatus("변환할 원문을 입력해 주세요.", "error");
    inputTextEl.focus();
    return;
  }

  if (!target) {
    setStatus("수신 대상을 선택해 주세요.", "error");
    return;
  }

  setStatus("");
  setLoading(true);
  copyBtn.disabled = true;
  copyBtn.classList.remove("copied");
  copyBtn.textContent = "복사하기";

  try {
    const response = await fetch(`${API_BASE}/api/convert`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, target_audience: target }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data?.detail || "변환 요청 처리에 실패했습니다.");
    }

    outputTextEl.value = data.converted_text;
    copyBtn.disabled = !data.converted_text;
    setStatus("변환이 완료되었습니다.", "success");
  } catch (error) {
    const message =
      error instanceof Error && error.message
        ? error.message
        : "변환 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.";
    setStatus(message, "error");
  } finally {
    setLoading(false);
  }
}

async function copyResult() {
  const resultText = outputTextEl.value;
  if (!resultText) {
    return;
  }

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(resultText);
    } else {
      outputTextEl.select();
      document.execCommand("copy");
    }
    copyBtn.classList.add("copied");
    copyBtn.textContent = "복사됨";
    setStatus("변환 결과를 클립보드에 복사했습니다.", "success");
  } catch {
    setStatus("클립보드 복사에 실패했습니다. 직접 선택해 복사해 주세요.", "error");
  }
}

targetButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectTarget(button);
    if (statusMessage.classList.contains("is-error")) {
      setStatus("");
    }
  });
});

convertBtn.addEventListener("click", convertTone);
copyBtn.addEventListener("click", copyResult);
