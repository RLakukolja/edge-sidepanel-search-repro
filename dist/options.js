document.getElementById("searchBtn").addEventListener("click", async () => {
  const status = document.getElementById("status");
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
