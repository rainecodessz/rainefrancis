function calculate() {
    let n1 = parseFloat(document.getElementById('num1').value);
    let n2 = parseFloat(document.getElementById('num2').value);
    const result = document.getElementById('sum');
    
    if (isNaN(n1) || isNaN(n2)) {
        result.innerHTML = '<p>⚠️ Please enter valid numbers</p>';
    } else {
        let answer = n1 + n2;
        result.innerHTML = '<p>🎯 Result: ' + answer + '</p>';
    }
    
    result.classList.add('show');
}

function clearFields() {
    document.getElementById('num1').value = '';
    document.getElementById('num2').value = '';
    const result = document.getElementById('sum');
    result.classList.remove('show');
    setTimeout(() => {
        result.innerHTML = '<p class="empty-state">Enter numbers and calculate...</p>';
    }, 300);
}
