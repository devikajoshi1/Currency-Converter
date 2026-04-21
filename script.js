
async function convert() {
    const amount = parseFloat(document.getElementById('amount').value);
    const from = document.getElementById('from').value;
    const to = document.getElementById('to').value;

    if (isNaN(amount)) return;

    document.getElementById('result').textContent = 'Loading...';
    document.getElementById('error').textContent = '';

    try {
        const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
        const data = await res.json();
        const rate = data.rates[to];
        document.getElementById('result').textContent = (amount * rate).toFixed(2);
    } catch (e) {
        document.getElementById('result').textContent = '—';
        document.getElementById('error').textContent = 'Failed to fetch. Check internet.';
    }
}

function swap() {
    const f = document.getElementById('from');
    const t = document.getElementById('to');
    [f.value, t.value] = [t.value, f.value];
    convert();
}

convert();
