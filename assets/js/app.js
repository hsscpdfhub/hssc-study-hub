let pdfsData = [];
let testsData = [];
let activeMode = "pdf";
let activeCat = "all";

async function loadData() {
  try {
    const [pdfRes, testRes] = await Promise.all([
      fetch("data/pdfs.json"),
      fetch("data/tests.json")
    ]);
    pdfsData = pdfRes.ok ? await pdfRes.json() : [];
    testsData = testRes.ok ? await testRes.json() : [];
  } catch (e) {
    pdfsData = [];
    testsData = [];
  }
  renderList();
}

function renderList() {
  const box = document.getElementById("results-list");
  const title = document.getElementById("results-title");

  if (activeMode === "pdf") {
    title.textContent = `PDF Library — ${activeCat}`;
    const items = activeCat === "all"
      ? pdfsData
      : pdfsData.filter(item => item.category === activeCat);

    if (!items.length) {
      box.innerHTML = "<p>इस कैटेगरी में अभी कोई PDF नहीं है।</p>";
      return;
    }
    box.innerHTML = items.map(item => `
      <div class="item">
        <span>${item.title}</span>
        <a href="${item.url}" target="_blank" rel="noopener">VIEW / DOWNLOAD</a>
      </div>
    `).join("");
  } else {
    title.textContent = `Online CBT Tests — ${activeCat}`;
    const items = activeCat === "all"
      ? testsData
      : testsData.filter(item => item.category === activeCat);

    if (!items.length) {
      box.innerHTML = "<p>इस सेक्शन में अभी कोई CBT टेस्ट नहीं है।</p>";
      return;
    }
    box.innerHTML = items.map(item => `
      <div class="item">
        <span>${item.title}</span>
        <a href="${item.url}" target="_blank" rel="noopener">START TEST</a>
      </div>
    `).join("");
  }
}

document.querySelectorAll(".cat-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeMode = btn.dataset.type;
    activeCat = btn.dataset.cat;
    renderList();
  });
});

loadData();
