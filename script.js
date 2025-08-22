const interest_new = {
    "12": 1.2084,
    "24": 1.4235,
    "36": 1.65915,
    "48": 1.914,
    "60": 2.187
};

const interest_used = {
    "12": 1.21905,
    "24": 1.4457,
    "36": 1.69515,
    "48": 1.9656,
    "60": 2.25525
};

function setupCalc(interest) {
    function calc() {
        var price = parseFloat(document.getElementById('car-price').value);
        var d_payment = parseFloat(document.getElementById('down-payment').value);
        let month = document.querySelector('input[name="btnradio"]:checked').value;

        if (isFinite(price) && isFinite(d_payment)) {
            let result = ((price - d_payment) / month) * interest[month];
            document.getElementById('result').innerHTML = Math.ceil(result);
            document.getElementById('on-month').innerHTML = month + " Month";
        } else {
            document.getElementById('result').innerHTML = "00.00";
        }
    }

    let radios = document.getElementsByName("btnradio");
    for (let i = 0; i < radios.length; i++) {
        radios[i].onchange = calc;
    }
    document.getElementById('car-price').oninput = calc;
    document.getElementById('down-payment').oninput = calc;

    window.onload = () => {
        document.getElementById('car-price').value = "";
        document.getElementById('down-payment').value = "";
        document.getElementById('result').innerHTML = "00.00";
        document.getElementById('on-month').innerHTML = "12 Month";
    };
    calc();
}

if (document.getElementById('car-status').value == 'New') {
    setupCalc(interest_new);
} else {
    setupCalc(interest_used);
}
document.getElementById('car-status').onchange = function() {
    if (this.value == 'New') {
        setupCalc(interest_new);
    } else {
        setupCalc(interest_used);
    }
};
