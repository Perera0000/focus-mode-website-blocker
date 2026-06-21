// බ්ලොක් කරන්න ඕනේ සයිට් ලිස්ට් එක
const blockedSites = ["facebook.com", "instagram.com", "tiktok.com"];

// ටැබ් එකක් ලෝඩ් වෙද්දි හැමවෙලේම මේක වැඩ කරනවා
chrome.tabs.onUpdated.addListener(function(tabId, changeInfo, tab) {
  
  // සයිට් එක ලෝඩ් වෙන්න පටන් ගනිද්දිම අල්ලගන්නවා
  if (changeInfo.status === 'loading' && tab.url) {
    
    // හැමවෙලේම Storage එකෙන් අලුත් තත්ත්වය අරන් බලනවා (Inactive වුණත් අවුලක් නෑ එතකොට)
    chrome.storage.local.get(["focusMode"], function(result) {
      if (result.focusMode === true) {
        
        for (let i = 0; i < blockedSites.length; i++) {
          if (tab.url.includes(blockedSites[i])) {
            // බ්ලොක් ලිස්ට් එකේ තියෙනවා නම් New Tab එකට විසි කරනවා
            chrome.tabs.update(tabId, { url: "chrome://newtab/" });
          }
        }
        
      }
    });
  }
});