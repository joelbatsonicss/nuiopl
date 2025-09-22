
function copyContract() {
    const address = document.getElementById('contractAddress').innerText;
    navigator.clipboard.writeText(address).then(() => {
        alert('Contract address copied!');
    });
}
