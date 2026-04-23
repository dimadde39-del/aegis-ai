const typewriterElement = document.querySelector("[data-typewriter]");

if (typewriterElement) {
  const words = (typewriterElement.dataset.words || "")
    .split("|")
    .map((word) => word.trim())
    .filter(Boolean);

  let wordIndex = 0;
  let charIndex = 1;
  let isDeleting = false;

  const stepTypewriter = () => {
    const currentWord = words[wordIndex] || "";
    const visibleText = isDeleting
      ? currentWord.slice(0, charIndex--)
      : currentWord.slice(0, charIndex++);

    typewriterElement.textContent = visibleText;

    let delay = isDeleting ? 48 : 88;

    if (!isDeleting && visibleText === currentWord) {
      delay = 1500;
      isDeleting = true;
    } else if (isDeleting && visibleText === "") {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      charIndex = 0;
      delay = 320;
    }

    window.setTimeout(stepTypewriter, delay);
  };

  stepTypewriter();
}

const simulationForm = document.querySelector("#simulation-form");
const simulationInput = document.querySelector("#ai-input");
const simulationOutput = document.querySelector("#simulation-output");
const simulationStatus = document.querySelector("#simulation-status");

const simulatedResponse = [
  "Workflow blueprint generated.",
  "",
  "1. Capture inbound lead data from the web form and CRM.",
  "2. Run LLM classification to detect segment, urgency, and buying intent.",
  "3. Enrich the record with company context and contact validation.",
  "4. Route hot leads to Slack + HubSpot, and queue the rest for nurture.",
  "5. Write a clean summary back to the team with traceable next actions.",
  "",
  "Expected outcome: faster response times, cleaner pipeline hygiene, and fewer manual handoffs."
].join("\n");

if (simulationForm && simulationInput && simulationOutput && simulationStatus) {
  let simulationBusy = false;

  simulationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (simulationBusy) {
      return;
    }

    simulationBusy = true;
    simulationStatus.textContent = "Analyzing automation request...";
    simulationOutput.textContent = "";

    const submitButton = simulationForm.querySelector("button");

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.style.opacity = "0.72";
    }

    const prompt = simulationInput.value.trim();
    const responseText = prompt
      ? `Prompt received: "${prompt}"\n\n${simulatedResponse}`
      : simulatedResponse;

    let index = 0;

    const streamResponse = () => {
      simulationOutput.textContent = responseText.slice(0, index);
      index += 1;

      if (index <= responseText.length) {
        window.setTimeout(streamResponse, 16);
        return;
      }

      simulationStatus.textContent = "Simulation complete.";
      simulationBusy = false;

      if (submitButton) {
        submitButton.disabled = false;
        submitButton.style.opacity = "1";
      }
    };

    window.setTimeout(streamResponse, 520);
  });
}

const demoForm = document.querySelector("#demo-form");
const demoNote = document.querySelector("#demo-note");

if (demoForm && demoNote) {
  demoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    demoNote.textContent = "Demo request captured in the UI. Connect your backend endpoint when ready.";
  });
}
