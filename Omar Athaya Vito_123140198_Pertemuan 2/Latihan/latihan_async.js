const API_BASE = "https://jsonplaceholder.typicode.com";

// 4. Error Boundary untuk operasi async
async function withErrorBoundary(asyncFn, containerEl) {
  try {
    return await asyncFn();
  } catch (err) {
    if (containerEl) {
      containerEl.innerHTML = `<div class="error-box"><strong>Error Boundary:</strong> ${err.message}</div>`;
    }
    console.error("Async Error Boundary caught:", err);
    return null;
  }
}

// 2. Mekanisme Retry dengan Exponential Backoff
async function fetchWithRetry(fn, maxRetries = 3, baseDelayMs = 300) {
  let attempt = 0;
  while (attempt <= maxRetries) {
    try {
      return await fn(attempt);
    } catch (err) {
      if (attempt === maxRetries) throw err;
      const delay = baseDelayMs * Math.pow(2, attempt);
      await new Promise((resolve) => setTimeout(resolve, delay));
      attempt++;
    }
  }
}

// 1 & 3. Fetch beberapa endpoint dan gabungkan hasilnya + Loading State
async function fetchMultiEndpoints() {
  const statusEl = document.getElementById("multi-status");
  const outputEl = document.getElementById("multi-output");
  const btn = document.getElementById("btn-multi");

  btn.disabled = true;
  statusEl.textContent = "Loading data dari beberapa endpoint...";

  await withErrorBoundary(async () => {
    const [usersRes, postsRes] = await Promise.all([
      fetch(`${API_BASE}/users?_limit=3`),
      fetch(`${API_BASE}/posts?_limit=3`),
    ]);
    if (!usersRes.ok || !postsRes.ok) {
      throw new Error("Gagal mengambil data dari salah satu endpoint.");
    }
    const [users, posts] = await Promise.all([usersRes.json(), postsRes.json()]);
    const merged = users.map((user, idx) => ({
      id: user.id,
      name: user.name,
      samplePostTitle: posts[idx]?.title ?? "-",
    }));
    outputEl.textContent = JSON.stringify(merged, null, 2);
    statusEl.textContent = "Selesai!";
  }, outputEl);

  btn.disabled = false;
}

// 2 & 4. Demo Retry & Error Boundary
document.getElementById("btn-multi").addEventListener("click", fetchMultiEndpoints);

document.getElementById("btn-retry-ok").addEventListener("click", async () => {
  const out = document.getElementById("retry-output");
  out.textContent = "Menjalankan retry...";
  await withErrorBoundary(async () => {
    const result = await fetchWithRetry(async (attempt) => {
      if (attempt < 2) throw new Error(`Percobaan ke-${attempt + 1} gagal sementara`);
      return `Berhasil pada percobaan ke-${attempt + 1}!`;
    });
    out.textContent = result;
  }, out);
});

document.getElementById("btn-retry-fail").addEventListener("click", async () => {
  const out = document.getElementById("retry-output");
  out.textContent = "Menjalankan retry...";
  await withErrorBoundary(async () => {
    await fetchWithRetry(async () => {
      throw new Error("Server tidak merespons setelah beberapa kali retry.");
    }, 2, 200);
  }, out);
});

// 5. Pagination dengan async/await
let currentPage = 1;
const PAGE_LIMIT = 3;

async function loadPage(page) {
  const pageInfo = document.getElementById("page-info");
  const pageOut = document.getElementById("page-output");
  pageInfo.textContent = `Halaman ${page} (Loading...)`;

  await withErrorBoundary(async () => {
    const res = await fetch(`${API_BASE}/posts?_page=${page}&_limit=${PAGE_LIMIT}`);
    if (!res.ok) throw new Error("Gagal memuat halaman.");
    const data = await res.json();
    pageOut.textContent = JSON.stringify(
      data.map((item) => ({ id: item.id, title: item.title })),
      null,
      2
    );
    pageInfo.textContent = `Halaman ${page}`;
  }, pageOut);
}

document.getElementById("btn-prev").addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    loadPage(currentPage);
  }
});

document.getElementById("btn-next").addEventListener("click", () => {
  currentPage++;
  loadPage(currentPage);
});

// 6. Debounced Search dengan Async API
function debounce(fn, delayMs = 400) {
  let timerId;
  return (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delayMs);
  };
}

const searchInput = document.getElementById("search-input");
const searchStatus = document.getElementById("search-status");
const searchOut = document.getElementById("search-output");

const handleSearch = debounce(async (query) => {
  if (!query.trim()) {
    searchStatus.textContent = "Ketik untuk mencari...";
    searchOut.textContent = "-";
    return;
  }

  searchStatus.textContent = `Mencari "${query}"...`;
  await withErrorBoundary(async () => {
    const res = await fetch(`${API_BASE}/posts?q=${encodeURIComponent(query)}&_limit=5`);
    if (!res.ok) throw new Error("Pencarian gagal.");
    const results = await res.json();
    searchOut.textContent = JSON.stringify(
      results.map((r) => ({ id: r.id, title: r.title })),
      null,
      2
    );
    searchStatus.textContent = `Ditemukan ${results.length} hasil.`;
  }, searchOut);
}, 400);

searchInput.addEventListener("input", (e) => handleSearch(e.target.value));
