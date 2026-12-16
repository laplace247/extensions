(() => {
  const pageType = location.pathname.match(/\/(m3u8downloader|videodownloader)\/?$/)?.[1];
  if (location.hostname !== "fetchv.net" || !pageType) {
    return;
  }

  let scheduled = false;

  function removeAds() {
    scheduled = false;
    document.querySelectorAll(".gads").forEach((element) => element.remove());
  }

  function scheduleRemoval() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(removeAds);
  }

  scheduleRemoval();
  new MutationObserver(scheduleRemoval).observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
})();
