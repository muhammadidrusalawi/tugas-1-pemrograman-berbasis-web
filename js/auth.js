export function login(email, password) {
  if (!email || !password) {
    alert("Email atau password tidak boleh kosong");
    return false;
  }

  const user = dataPengguna.find(
    (u) => u.email === email && u.password === password,
  );

  if (!user) {
    alert("Email atau password salah");
    return false;
  }

  localStorage.setItem("userLogin", JSON.stringify(user));

  window.location.href = "dashboard.html";
  return true;
}

export function logout() {
  localStorage.removeItem("userLogin");
  window.location.href = "index.html";
}

export function getUser() {
  return JSON.parse(localStorage.getItem("userLogin"));
}
