const radios = document.querySelectorAll('input[name="theme"]');

function send(theme) {
  chrome.tabs.query({}, (tabs) => {
    for (const t of tabs) {
      if (t.id != null) {
        chrome.tabs
          .sendMessage(t.id, { type: "theme", theme })
          .catch(() => {}); // tab without our content script
      }
    }
  });
}

// Show the theme of the tab the popup was opened from.
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  if (!tabs[0] || tabs[0].id == null) return;
  chrome.tabs
    .sendMessage(tabs[0].id, { type: "getTheme" })
    .then((d) => {
      const el = document.querySelector(`input[value="${d && d.theme}"]`);
      if (el) el.checked = true;
    })
    .catch(() => {});
});

for (const r of radios) {
  r.onchange = () => send(r.value);
}