export function tambahBahanAjar(item) {
  if (typeof dataBahanAjar !== "undefined") {
    dataBahanAjar.push(item);
    return true;
  }
  return false;
}

export function getAllBahanAjar() {
  return typeof dataBahanAjar !== "undefined" ? dataBahanAjar : [];
}
