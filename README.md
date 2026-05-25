# Edge browser crash reproduction

The edge browser crashes to desktop (all windows) under these conditions:
1. An extension is installed which uses the `search` & `sidepanel` APIs
2. The user opens the side panel
3. From within the side panel the `search` api `query()` function is called
    1. Exact api call: `await chrome.search.query({disposition: chrome.search.Disposition.NEW_TAB, text: "i am searching"});`
4. All Edge windows crash

Affected versions:
- 148.0.3967.70
- 148.0.3967.83

The POC was tested and confirmed on:
- Windows 11 Enterprise
- Fedora Linux 44 (installed via flatpak)

How to use this poc:
1. Enable developer mode in Edge
    1. Locate the hamburger menu in the top right corner
    2. Open the extensions page by clicking `Extensions` -> `Manage extensions`
    3. On the extensions page click the developer mode toggle in the bottom left corner
2. On the extension page in the top right corner click the load unpacked button & select the `dist` directory in this repository
3. In the top right corner find the extensions (puzzle) button
4. Click on the POC extension
5. Click on `Open Side Panel` button
6. Click on `Trigger Search` button
7. The browser crashes

The `build.sh` can be used to package the extension into a .zip file for easier distribution.

