const status = document.getElementById("status");

document.getElementById("searchBtn").addEventListener("click", async () => {
  status.textContent = "Calling chrome.search.query...";
  try {
    await chrome.search.query({
      disposition: chrome.search.Disposition.NEW_TAB,
      text: "i am searching"
    });
    status.textContent = "chrome.search.query returned successfully.";
  } catch (err) {
    status.textContent = "Error: " + err.message;
  }
});

document.getElementById("panelBtn").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  await chrome.sidePanel.open({ tabId: tab.id });
  window.close();
});

document.getElementById("optionsBtn").addEventListener("click", () => {
  chrome.runtime.openOptionsPage();
  window.close();
});
