const toggle = document.getElementById("modeToggle");
const statusBadge = document.getElementById("statusBadge");

// Extension එක ඕපන් කරද්දි දැනට තියෙන තත්ත්වය බැලීම
chrome.storage.local.get(["focusMode"], (result) => {
  const isOn = result.focusMode || false;
  toggle.checked = isOn;
  updateUI(isOn);
});

// ස්විච් එක එබුවම වෙනස් වීම
toggle.addEventListener("change", () => {
  const newState = toggle.checked;
  chrome.storage.local.set({ focusMode: newState }, () => {
    updateUI(newState);
  });
});

// UI එක Update කරන Function එක
function updateUI(isOn) {
  if (isOn) {
    statusBadge.textContent = "Status: ON";
    statusBadge.className = "status-badge status-on";
  } else {
    statusBadge.textContent = "Status: OFF";
    statusBadge.className = "status-badge status-off";
  }
}