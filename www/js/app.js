// Password Generator

const passwordTool = document.getElementById("passwordTool");
const passwordPanel = document.getElementById("passwordPanel");

const passwordLength = document.getElementById("passwordLength");
const lengthValue = document.getElementById("lengthValue");
const passwordOutput = document.getElementById("passwordOutput");

const generateButton = document.getElementById("generateButton");
const copyButton = document.getElementById("copyButton");
const passwordMessage = document.getElementById("passwordMessage");

const togglePassword = document.getElementById("togglePassword");
const strengthMeter = document.getElementById("strengthMeter");
const strengthLabel = document.getElementById("strengthLabel");
const strengthDetails = document.getElementById("strengthDetails");

const appearanceTool = document.getElementById("appearanceTool");
const appearancePanel = document.getElementById("appearancePanel");

const range = 0x100000000;
const randomValues = new Uint32Array(1);

const sha256Tool = document.getElementById("sha256Tool");
const sha256Panel = document.getElementById("sha256Panel");

const hashInput = document.getElementById("hashInput");
const hashOutput = document.getElementById("hashOutput");

const hashButton = document.getElementById("hashButton");
const copyHashButton = document.getElementById("copyHashButton");
const clearHashButton = document.getElementById("clearHashButton");

const hashMessage = document.getElementById("hashMessage");

const urlTool = document.getElementById("urlTool");
const urlPanel = document.getElementById("urlPanel");

const urlInput = document.getElementById("urlInput");
const urlOutput = document.getElementById("urlOutput");

const urlEncodeButton = document.getElementById("urlEncodeButton");
const urlDecodeButton = document.getElementById("urlDecodeButton");
const copyUrlButton = document.getElementById("copyUrlButton");
const clearUrlButton = document.getElementById("clearUrlButton");

const urlMessage = document.getElementById("urlMessage");

const aboutPanel = document.getElementById("aboutPanel");
const aboutTool = document.getElementById("aboutTool");

// Update displayed password length
passwordLength.addEventListener("input", () => {
  lengthValue.textContent = passwordLength.value;
});

// Generate an unbiased secure random integer
function secureRandomInt(max) {
  const limit = range - (range % max);
  let value;

  do {
    crypto.getRandomValues(randomValues);
    value = randomValues[0];
  } while (value >= limit);

  return value % max;
}

// Securely shuffle an array
function secureShuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);

    [array[i], array[j]] = [array[j], array[i]];
  }

  return array;
}

// Generate password
function generatePassword() {
  const categories = [];

  if (document.getElementById("uppercase").checked) {
    categories.push("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
  }

  if (document.getElementById("lowercase").checked) {
    categories.push("abcdefghijklmnopqrstuvwxyz");
  }

  if (document.getElementById("numbers").checked) {
    categories.push("0123456789");
  }

  if (document.getElementById("symbols").checked) {
    categories.push("!@#$%^&*()-_=+[]{}");
  }

  const length = Number(passwordLength.value);

  if (categories.length === 0) {
    passwordMessage.textContent = "Select at least one character category.";
    passwordOutput.value = "";
    return;
  }

  if (length < categories.length) {
    passwordMessage.textContent =
      "Password length is too short for the selected categories.";
    return;
  }

  // Include at least one character from every selected category
  const passwordCharacters = categories.map((category) => {
    return category[secureRandomInt(category.length)];
  });

  const allCharacters = categories.join("");

  // Fill the remaining password positions
  while (passwordCharacters.length < length) {
    passwordCharacters.push(
      allCharacters[secureRandomInt(allCharacters.length)],
    );
  }

  // Randomize character positions
  secureShuffle(passwordCharacters);

  passwordOutput.value = passwordCharacters.join("");
  passwordMessage.textContent = "Password generated successfully.";
}

// Generate button
generateButton.addEventListener("click", generatePassword);

// Copy button
copyButton.addEventListener("click", async () => {
  const password = passwordOutput.value;

  if (!password) {
    passwordMessage.textContent = "Generate a password first.";
    return;
  }

  try {
    await navigator.clipboard.writeText(password);
    passwordMessage.textContent = "Password copied to clipboard.";
  } catch {
    passwordOutput.focus();
    passwordOutput.select();

    passwordMessage.textContent =
      "Automatic copying unavailable. Select and copy the password manually.";
  }
});

// Show or hide the generated password
togglePassword.addEventListener("click", () => {
  const isHidden = passwordOutput.type === "password";

  passwordOutput.type = isHidden ? "text" : "password";
  togglePassword.textContent = isHidden ? "Hide" : "Show";
  togglePassword.setAttribute("aria-pressed", String(isHidden));
});

// Estimate password strength from the selected settings
function updatePasswordStrength() {
  const length = Number(passwordLength.value);

  let poolSize = 0;

  if (document.getElementById("uppercase").checked) {
    poolSize += 26;
  }

  if (document.getElementById("lowercase").checked) {
    poolSize += 26;
  }

  if (document.getElementById("numbers").checked) {
    poolSize += 10;
  }

  if (document.getElementById("symbols").checked) {
    poolSize += 18;
  }

  if (poolSize === 0) {
    strengthMeter.value = 0;
    strengthLabel.textContent = "Unavailable";
    strengthDetails.textContent = "Select a character category.";
    return;
  }

  // This is a rough estimate, not a formal security measurement.
  const estimatedBits = length * Math.log2(poolSize);

  let score;
  let label;

  if (estimatedBits < 40) {
    score = 1;
    label = "Weak";
  } else if (estimatedBits < 60) {
    score = 2;
    label = "Fair";
  } else if (estimatedBits < 80) {
    score = 3;
    label = "Good";
  } else {
    score = 4;
    label = "Strong";
  }

  strengthMeter.value = score;
  strengthLabel.textContent = label;

  strengthDetails.textContent = `Approximately ${Math.floor(
    estimatedBits,
  )} bits based on your settings.`;
}

// Update estimate when settings change
passwordLength.addEventListener("input", updatePasswordStrength);

["uppercase", "lowercase", "numbers", "symbols"].forEach((id) => {
  document
    .getElementById(id)
    .addEventListener("change", updatePasswordStrength);
});

// Show initial estimate
updatePasswordStrength();

// Calculate SHA-256
async function calculateSHA256() {
  const text = hashInput.value;

  if (!text) {
    hashMessage.textContent = "Please enter some text.";
    hashOutput.value = "";
    return;
  }

  if (!crypto.subtle) {
    hashMessage.textContent =
      "Web Crypto API is unavailable in this environment.";
    return;
  }

  try {
    const encodedText = new TextEncoder().encode(text);
    const hashBuffer = await crypto.subtle.digest("SHA-256", encodedText);
    const hashArray = Array.from(new Uint8Array(hashBuffer));

    const hashHex = hashArray
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");

    hashOutput.value = hashHex;
    hashMessage.textContent = "SHA-256 calculated successfully.";
  } catch (error) {
    hashMessage.textContent = "Unable to calculate the hash.";
    console.error(error);
  }
}

// Calculate button
hashButton.addEventListener("click", calculateSHA256);

// Copy hash
copyHashButton.addEventListener("click", async () => {
  if (!hashOutput.value) {
    hashMessage.textContent = "Calculate a hash first.";
    return;
  }

  try {
    await navigator.clipboard.writeText(hashOutput.value);

    hashMessage.textContent = "Hash copied to clipboard.";
  } catch {
    hashOutput.focus();
    hashOutput.select();

    hashMessage.textContent =
      "Automatic copying unavailable. Copy the selected hash manually.";
  }
});

// Clear fields
clearHashButton.addEventListener("click", () => {
  hashInput.value = "";
  hashOutput.value = "";
  hashMessage.textContent = "";
});

// Base64
// Base64 Encoder / Decoder

const base64Tool = document.getElementById("base64Tool");
const base64Panel = document.getElementById("base64Panel");

const base64Input = document.getElementById("base64Input");
const base64Output = document.getElementById("base64Output");

const encodeButton = document.getElementById("encodeButton");
const decodeButton = document.getElementById("decodeButton");
const copyBase64Button = document.getElementById("copyBase64Button");
const clearBase64Button = document.getElementById("clearBase64Button");

const base64Message = document.getElementById("base64Message");

// Open Base64 tool

// Encode text to Base64 (supports Unicode)
function encodeBase64() {
  const text = base64Input.value;

  try {
    const bytes = new TextEncoder().encode(text);

    let binary = "";

    bytes.forEach((byte) => {
      binary += String.fromCharCode(byte);
    });

    base64Output.value = btoa(binary);

    base64Message.textContent = "Text encoded successfully.";
  } catch (error) {
    base64Message.textContent = "Unable to encode the text.";
    console.error(error);
  }
}

// Decode Base64 to text (supports Unicode)
function decodeBase64() {
  const encodedText = base64Input.value.trim();

  if (!encodedText) {
    base64Message.textContent = "Please enter some Base64 text.";
    base64Output.value = "";
    return;
  }

  try {
    const binary = atob(encodedText);

    const bytes = Uint8Array.from(binary, (character) =>
      character.charCodeAt(0),
    );

    const decodedText = new TextDecoder("utf-8", {
      fatal: true,
    }).decode(bytes);

    base64Output.value = decodedText;

    base64Message.textContent = "Base64 decoded successfully.";
  } catch {
    base64Output.value = "";
    base64Message.textContent = "Invalid Base64 or invalid UTF-8 text.";
  }
}

encodeButton.addEventListener("click", encodeBase64);
decodeButton.addEventListener("click", decodeBase64);

// Copy result
copyBase64Button.addEventListener("click", async () => {
  if (!base64Output.value) {
    base64Message.textContent = "There is no result to copy.";
    return;
  }

  try {
    await navigator.clipboard.writeText(base64Output.value);
    base64Message.textContent = "Result copied to clipboard.";
  } catch {
    base64Output.focus();
    base64Output.select();

    base64Message.textContent =
      "Automatic copying unavailable. Copy the selected result manually.";
  }
});

// Clear fields
clearBase64Button.addEventListener("click", () => {
  base64Input.value = "";
  base64Output.value = "";
  base64Message.textContent = "";
});

// URL Encoder / Decoder

// Encode URL component
function encodeUrl() {
  const text = urlInput.value;

  if (!text) {
    urlMessage.textContent = "Please enter some text.";
    urlOutput.value = "";
    return;
  }

  try {
    urlOutput.value = encodeURIComponent(text);
    urlMessage.textContent = "URL component encoded successfully.";
  } catch (error) {
    urlMessage.textContent = "Unable to encode the input.";
    console.error(error);
  }
}

// Decode URL component
function decodeUrl() {
  const text = urlInput.value;

  if (!text) {
    urlMessage.textContent = "Please enter some encoded text.";
    urlOutput.value = "";
    return;
  }

  try {
    urlOutput.value = decodeURIComponent(text);
    urlMessage.textContent = "URL component decoded successfully.";
  } catch {
    urlOutput.value = "";
    urlMessage.textContent = "Invalid URL encoding. Please check your input.";
  }
}

urlEncodeButton.addEventListener("click", encodeUrl);
urlDecodeButton.addEventListener("click", decodeUrl);

// Copy result
copyUrlButton.addEventListener("click", async () => {
  if (!urlOutput.value) {
    urlMessage.textContent = "There is no result to copy.";
    return;
  }

  try {
    await navigator.clipboard.writeText(urlOutput.value);
    urlMessage.textContent = "Result copied to clipboard.";
  } catch {
    urlOutput.focus();
    urlOutput.select();

    urlMessage.textContent =
      "Automatic copying unavailable. Copy the selected result manually.";
  }
});

// Clear fields
clearUrlButton.addEventListener("click", () => {
  urlInput.value = "";
  urlOutput.value = "";
  urlMessage.textContent = "";
});

// Check for Privacy Pocket updates
const CURRENT_VERSION = "1.1";
const RELEASES_API =
  "https://api.github.com/repos/habitant5830/Privacy-Pocket/releases/latest";

const updateButton = document.getElementById("check-updates-btn");
const updateStatus = document.getElementById("update-status");

function compareVersions(current, latest) {
  const a = current.replace(/^v/i, "").split(".").map(Number);
  const b = latest.replace(/^v/i, "").split(".").map(Number);

  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const difference = (b[i] || 0) - (a[i] || 0);
    if (difference !== 0) return difference;
  }

  return 0;
}

updateButton.addEventListener("click", async () => {
  updateButton.disabled = true;
  updateStatus.textContent = "Checking for updates...";

  try {
    const response = await fetch(RELEASES_API, {
      headers: { Accept: "application/vnd.github+json" },
    });

    if (!response.ok) {
      throw new Error(
        response.status === 404
          ? "No published releases found."
          : "Unable to check for updates. Please try again later.",
      );
    }

    const release = await response.json();

    if (release.draft || release.prerelease) {
      throw new Error("No stable release information is available.");
    }

    const latestVersion = release.tag_name;

    updateStatus.textContent =
      compareVersions(CURRENT_VERSION, latestVersion) < 0
        ? `A newer version (${latestVersion}) is available. `
        : `You are using the latest version (${CURRENT_VERSION}).`;

    if (compareVersions(CURRENT_VERSION, latestVersion) < 0) {
      const link = document.createElement("a");
      link.href = release.html_url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "View release on GitHub";
      updateStatus.appendChild(link);
    }
  } catch (error) {
    updateStatus.textContent =
      error.message || "Something went wrong while checking for updates.";
  } finally {
    updateButton.disabled = false;
  }
});

// Appearance theme selector
const availableThemes = [
  "midnight-indigo",
  "ocean-breeze",
  "sage-garden",
  "terracotta",
  "rose-quartz",
  "arctic-sky",
  "amethyst-bloom",
  "champagne",
];

const themeOptions = document.querySelectorAll("[data-theme-choice]");

function applyTheme(theme) {
  if (!availableThemes.includes(theme)) return;

  document.documentElement.dataset.theme = theme;
  localStorage.setItem("privacy-pocket-theme", theme);

  themeOptions.forEach((option) => {
    const selected = option.dataset.themeChoice === theme;
    option.setAttribute("aria-pressed", String(selected));
  });
}

// Restore saved theme, or use Midnight Indigo by default
const savedTheme = localStorage.getItem("privacy-pocket-theme");
applyTheme(
  availableThemes.includes(savedTheme) ? savedTheme : "midnight-indigo",
);

// Handle theme selection
themeOptions.forEach((option) => {
  option.addEventListener("click", () => {
    applyTheme(option.dataset.themeChoice);
  });
});

// App navigation

const toolPanels = [
  passwordPanel,
  sha256Panel,
  base64Panel,
  urlPanel,
  aboutPanel,
  appearancePanel,
];

function openTool(selectedPanel) {
  // Close every tool panel first
  toolPanels.forEach((panel) => {
    panel.hidden = true;
  });

  // Open the selected tool
  selectedPanel.hidden = false;

  // Hide the home screen
  document.body.classList.add("tool-open");

  selectedPanel.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

function goHome() {
  // Close all tool panels
  toolPanels.forEach((panel) => {
    panel.hidden = true;
  });

  // Restore the home screen
  document.body.classList.remove("tool-open");

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

// Connect tool cards
passwordTool.addEventListener("click", () => {
  openTool(passwordPanel);
});

sha256Tool.addEventListener("click", () => {
  openTool(sha256Panel);
});

base64Tool.addEventListener("click", () => {
  openTool(base64Panel);
});

urlTool.addEventListener("click", () => {
  openTool(urlPanel);
});

// Open About screen
aboutTool.addEventListener("click", () => {
  openTool(aboutPanel);
});

appearanceTool.addEventListener("click", () => {
  openTool(appearancePanel);
});

document.addEventListener("click", (event) => {
  if (event.target.closest(".back-button")) {
    goHome();
  }
});
