// Small fetch wrapper: all server and network errors are handled in one place.
async function api(method, url, body) {
  const options = { method, headers: {} };
  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }
  try {
    const response = await fetch(url, options);
    const data = await response.json().catch(() => null);
    return { ok: response.ok, status: response.status, data };
  } catch {
    return { ok: false, status: 0, data: { error: "Cannot reach the server. Check that the app is running and try again." } };
  }
}
const form = document.getElementById("profile-form");
const fields = ["name", "bio", "image_url"];
const cardArea = document.getElementById("card-area");
const message = document.getElementById("message");
const bio = document.getElementById("bio");
const bioCount = document.getElementById("bio-count");
const createButton = document.getElementById("create");
const buttonLabel = createButton.querySelector(".button-label");
const avatarChoices = [...document.querySelectorAll(".avatar-choice")];
function updateCounter() {
  bioCount.firstChild.textContent = bio.value.length + " ";
  bioCount.style.color = bio.value.length >= 260 ? "#d97855" : "";
}
function clearErrors() {
  for (const field of fields) {
    const input = document.getElementById(field);
    input.classList.remove("invalid");
    input.removeAttribute("aria-invalid");
    document.getElementById(`${field}-error`).textContent = "";
  }
  message.textContent = "";
  message.className = "form-status";
}
function showErrors(errors) {
  for (const [field, text] of Object.entries(errors || {})) {
    const target = document.getElementById(`${field}-error`);
    if (target) {
      target.textContent = text;
      const input = document.getElementById(field);
      input.classList.add("invalid");
      input.setAttribute("aria-invalid", "true");
    } else {
      message.textContent = text;
      message.className = "form-status error";
    }
  }
  const firstInvalid = fields.find(field => document.getElementById(field).classList.contains("invalid"));
  if (firstInvalid) document.getElementById(firstInvalid).focus();
}
function errorText(data) {
  if (data && typeof data.error === "string") return data.error;
  if (data && data.errors && typeof data.errors === "object") return Object.values(data.errors).join(" ");
  return "Something went wrong. Please try again.";
}
function makeText(tag, className, value) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = value;
  return element;
}
function buildCard(profile) {
  // User-provided text is always assigned with textContent, never parsed as HTML.
  const card = document.createElement("article");
  card.className = "profile-card";
  const avatarWrap = document.createElement("div");
  avatarWrap.className = "avatar-wrap";
  const image = document.createElement("img");
  image.className = "profile-avatar";
  image.alt = profile.name;
  image.referrerPolicy = "no-referrer";
  const placeholder = makeText("div", "avatar-placeholder", "✳");
  image.addEventListener("error", () => image.replaceWith(placeholder), { once: true });
  if (typeof profile.image_url === "string" && profile.image_url.startsWith("https://")) avatarWrap.append(image);
  else avatarWrap.append(placeholder);
  avatarWrap.append(makeText("span", "online-indicator", ""));
  card.append(avatarWrap, makeText("span", "card-kicker", "A LITTLE INTRODUCTION"));
  card.append(makeText("h3", "", profile.name), makeText("p", "", profile.bio));
  const footer = document.createElement("div");
  footer.className = "card-footer";
  footer.append(makeText("span", "", "MADE WITH PERSONALITY"), makeText("span", "", "✦"));
  card.append(footer);
  return card;
}
function updatePreview() {
  const name = document.getElementById("name").value.trim();
  const description = bio.value.trim();
  const previewName = document.getElementById("preview-name");
  const previewBio = document.getElementById("preview-bio");
  if (previewName) previewName.textContent = name || "Your name goes here";
  if (previewBio) previewBio.textContent = description || "Your story will show up here. Add a few details on the left to get started.";
}
bio.addEventListener("input", () => { updateCounter(); updatePreview(); });
document.getElementById("name").addEventListener("input", updatePreview);
avatarChoices.forEach(choice => {
  choice.addEventListener("click", () => {
    const avatarNumber = choice.dataset.avatar;
    document.getElementById("image_url").value = `https://virtualwork.in/project-files/full-stack-development/avatars/avatar-${avatarNumber}.png`;
    avatarChoices.forEach(item => {
      const selected = item === choice;
      item.classList.toggle("selected", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    document.getElementById("image_url").dispatchEvent(new Event("input", { bubbles: true }));
  });
});
fields.forEach(field => {
  document.getElementById(field).addEventListener("input", () => {
    const input = document.getElementById(field);
    input.classList.remove("invalid");
    input.removeAttribute("aria-invalid");
    document.getElementById(`${field}-error`).textContent = "";
    message.textContent = "";
    message.className = "form-status";
    if (field === "image_url") {
      const selected = avatarChoices.find(choice => input.value.endsWith(`/avatar-${choice.dataset.avatar}.png`));
      avatarChoices.forEach(choice => {
        const active = choice === selected;
        choice.classList.toggle("selected", active);
        choice.setAttribute("aria-pressed", String(active));
      });
    }
  });
});
form.addEventListener("submit", async event => {
  event.preventDefault();
  clearErrors();
  const body = Object.fromEntries(fields.map(field => [field, document.getElementById(field).value]));
  createButton.disabled = true;
  buttonLabel.textContent = "Creating your card…";
  message.textContent = "Sending your details securely to the server…";
  message.className = "form-status";
  const result = await api("POST", "/profile", body);
  createButton.disabled = false;
  buttonLabel.textContent = "Create my card";
  if (result.ok && result.data && typeof result.data === "object") {
    cardArea.replaceChildren(buildCard(result.data));
    message.textContent = "Your profile card is ready. Looking good!";
    message.className = "form-status";
  } else if (result.status === 400 && result.data && result.data.errors) {
    showErrors(result.data.errors);
    message.textContent = "A couple of details need your attention.";
    message.className = "form-status error";
  } else {
    message.textContent = errorText(result.data);
    message.className = "form-status error";
  }
});
