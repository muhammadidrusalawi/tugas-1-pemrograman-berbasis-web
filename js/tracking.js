export function getTrackingKeyword() {
  const params = new URLSearchParams(location.search);
  return params.get("do") || "";
}

export function setTrackingKeyword(keyword) {
  const url = new URL(window.location);

  if (keyword.trim() === "") {
    url.searchParams.delete("do");
  } else {
    url.searchParams.set("do", keyword.trim());
  }

  history.pushState({}, "", url);
}

export function searchTracking(keyword) {
  const key = keyword.toLowerCase().trim();

  if (key === "") {
    return [];
  }

  return Object.values(dataTracking).filter((item) =>
    item.nomorDO.toLowerCase().includes(key),
  );
}
