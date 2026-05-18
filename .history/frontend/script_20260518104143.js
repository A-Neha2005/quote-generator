async function getQuote() {
    const res = await fetch("http://localhost:5000/quote");
    const data = await res.json();

    document.getElementById("quote").innerText = data.quote;
    document.getElementById("author").innerText = "- " + data.author;

    loadHistory();
}

async function loadHistory() {
    const res = await fetch("http://localhost:5000/history");
    const data = await res.json();

    const container = document.getElementById("history");
    container.innerHTML = "";

    data.forEach(q => {
        container.innerHTML += `
            <p>"${q.quote}" - ${q.author}</p>
        `;
    });
}

loadHistory();