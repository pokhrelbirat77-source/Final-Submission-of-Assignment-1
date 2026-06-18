// main js file for the site


// 1. typing animation
var typingWords  = ['Web Developer', 'HTML Student', 'CSS Learner', 'JS Coder', 'Bootstrap User'];
var wordIdx      = 0;
var charIdx      = 0;
var isDeleting   = false;

function runTyping() {
    var el   = document.getElementById('typingWord');
    if (!el) return;

    var word = typingWords[wordIdx];

    if (!isDeleting) {
        el.textContent = word.slice(0, charIdx + 1);
        charIdx++;
        if (charIdx === word.length) {
            isDeleting = true;
            setTimeout(runTyping, 1400);
            return;
        }
    } else {
        el.textContent = word.slice(0, charIdx - 1);
        charIdx--;
        if (charIdx === 0) {
            isDeleting = false;
            wordIdx    = (wordIdx + 1) % typingWords.length;
        }
    }

    setTimeout(runTyping, isDeleting ? 55 : 105);
}

runTyping();


// 2. navbar active link on scroll
window.addEventListener('scroll', function () {
    // highlight the active link
    var sections = document.querySelectorAll('section[id]');
    var links    = document.querySelectorAll('#navLinks .nav-link');
    var offset   = 100;

    sections.forEach(function (sec) {
        var top    = sec.offsetTop - offset;
        var bottom = top + sec.offsetHeight;
        if (window.scrollY >= top && window.scrollY < bottom) {
            links.forEach(function (l) { l.classList.remove('active-link'); });
            var match = document.querySelector('#navLinks a[href="#' + sec.id + '"]');
            if (match) match.classList.add('active-link');
        }
    });
});


// 3. flexbox demo buttons
function setFlex(value) {
    var demo  = document.getElementById('flexDemo');
    var label = document.getElementById('flexLabel');
    if (demo)  demo.style.justifyContent = value;
    if (label) label.textContent = value;
}


// 4. calculator
var calcCurrent   = '0'; // current display value
var calcPrevious  = ''; // number before the operator
var calcOperator  = null; // which operator was pressed
var calcFresh     = false; // true if next digit starts fresh

// updates the display
function calcUpdateDisplay(val) {
    var el = document.getElementById('calcDisplay');
    if (el) el.textContent = val;
}

// number button pressed
function calcNum(digit) {
    if (calcFresh) {
        calcCurrent = digit;
        calcFresh   = false;
    } else {
        // no double leading zero
        if (calcCurrent === '0' && digit !== '.') {
            calcCurrent = digit;
        } else {
            // max 12 digits
            if (calcCurrent.length < 12) {
                calcCurrent += digit;
            }
        }
    }
    calcUpdateDisplay(calcCurrent);
}

// decimal point pressed
function calcDot() {
    if (calcFresh) {
        calcCurrent = '0.';
        calcFresh   = false;
    } else if (!calcCurrent.includes('.')) {
        calcCurrent += '.';
    }
    calcUpdateDisplay(calcCurrent);
}

// operator button pressed
function calcOp(op) {
    // calculate previous operation first
    if (calcOperator && !calcFresh) {
        calcEquals();
    }
    calcPrevious = calcCurrent;
    calcOperator = op;
    calcFresh    = true;
}

// equals button pressed
function calcEquals() {
    if (!calcOperator || calcPrevious === '') return;

    var a      = parseFloat(calcPrevious);
    var b      = parseFloat(calcCurrent);
    var result = 0;

    if (calcOperator === '+') result = a + b;
    if (calcOperator === '-') result = a - b;
    if (calcOperator === '*') result = a * b;
    if (calcOperator === '/') {
        if (b === 0) {
            calcUpdateDisplay('Error');
            calcClear();
            return;
        }
        result = a / b;
    }

    // fix floating point rounding
    result = Math.round(result * 1e10) / 1e10;

    calcCurrent  = String(result);
    calcPrevious = '';
    calcOperator = null;
    calcFresh    = true;
    calcUpdateDisplay(calcCurrent);
}

// clear button pressed
function calcClear() {
    calcCurrent  = '0';
    calcPrevious = '';
    calcOperator = null;
    calcFresh    = false;
    calcUpdateDisplay('0');
}

// plus minus button
function calcSign() {
    calcCurrent = String(parseFloat(calcCurrent) * -1);
    calcUpdateDisplay(calcCurrent);
}

// percent button
function calcPercent() {
    calcCurrent = String(parseFloat(calcCurrent) / 100);
    calcUpdateDisplay(calcCurrent);
}


// 5. character counter
function updateCharCount() {
    var area    = document.getElementById('charArea');
    var numEl   = document.getElementById('charNum');
    var fillEl  = document.getElementById('charBarFill');
    var msgEl   = document.getElementById('charMsg');
    var pctEl   = document.getElementById('charPct');

    if (!area) return;

    var max     = 200;
    var current = area.value.length;
    var pct     = (current / max) * 100;

    // update number and percent
    if (numEl) numEl.textContent = current;
    if (pctEl) pctEl.textContent = Math.round(pct) + '%';

    // update the bar width
    if (fillEl) {
        fillEl.style.width = pct + '%';

        // change bar colour
        if (pct < 60)       fillEl.style.background = '#2f6fb0'; // blue
        else if (pct < 85)  fillEl.style.background = '#f39c12'; // orange
        else                fillEl.style.background = '#c94545'; // red
    }

    // update the message
    if (msgEl) {
        var left = max - current;
        if (current === 0)        msgEl.textContent = 'Start typing above...';
        else if (left > 50)       msgEl.textContent = 'Looking good! ' + left + ' characters remaining.';
        else if (left > 20)       msgEl.textContent = 'Getting close - ' + left + ' characters left.';
        else if (left > 0)        msgEl.textContent = ' Almost at the limit! Only ' + left + ' left.';
        else                      msgEl.textContent = ' Character limit reached!';

        // change text colour
        msgEl.style.color = pct >= 85 ? '#e74c3c' : pct >= 60 ? '#f39c12' : '#636e72';
    }
}


// 6. quote generator
var quotes = [
    { text: 'Every expert was once a beginner.',                       author: 'Helen Hayes'    },
    { text: 'The best way to learn to code is by coding.',             author: 'Unknown'        },
    { text: 'First, solve the problem. Then, write the code.',         author: 'John Johnson'   },
    { text: 'Make it work, make it right, make it fast.',              author: 'Kent Beck'      },
    { text: 'Code is like humour. When you have to explain it, it\'s bad.', author: 'Cory House' },
    { text: 'The only way to do great work is to love what you do.',   author: 'Steve Jobs'     },
    { text: 'Simplicity is the soul of efficiency.',                   author: 'Austin Freeman' },
    { text: 'Learning to code is the closest thing to a superpower.',  author: 'Drew Houston'   },
];

function generateQuote() {
    var idx    = Math.floor(Math.random() * quotes.length);
    var q      = quotes[idx];

    var textEl   = document.getElementById('quoteText');
    var authorEl = document.getElementById('quoteAuthor');
    var card     = document.getElementById('quoteCard');

    if (textEl)   textEl.textContent   = q.text;
    if (authorEl) authorEl.textContent = '- ' + q.author;

    // fade animation
    if (card) {
        card.style.opacity = '0';
        setTimeout(function () { card.style.opacity = '1'; }, 100);
        card.style.transition = 'opacity 0.3s';
    }
}


// 7. form validation demo
function runValidation() {
    // clear old errors
    document.getElementById('valNameErr').textContent  = '';
    document.getElementById('valEmailErr').textContent = '';
    document.getElementById('valAgeErr').textContent   = '';
    document.getElementById('valSuccess').textContent  = '';

    var name  = document.getElementById('valName').value.trim();
    var email = document.getElementById('valEmail').value.trim();
    var age   = document.getElementById('valAge').value.trim();
    var ok    = true;

    // check name
    if (name === '') {
        document.getElementById('valNameErr').textContent = ' Name is required.';
        ok = false;
    } else if (name.length < 2) {
        document.getElementById('valNameErr').textContent = ' Name must be at least 2 characters.';
        ok = false;
    }

    // check email with regex
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '') {
        document.getElementById('valEmailErr').textContent = ' Email is required.';
        ok = false;
    } else if (!emailPattern.test(email)) {
        document.getElementById('valEmailErr').textContent = ' Please enter a valid email (e.g. alex@email.com).';
        ok = false;
    }

    // check age, must be 16+
    if (age === '') {
        document.getElementById('valAgeErr').textContent = ' Age is required.';
        ok = false;
    } else if (isNaN(age) || Number(age) < 16) {
        document.getElementById('valAgeErr').textContent = ' You must be at least 16 to register.';
        ok = false;
    }

    if (ok) {
        document.getElementById('valSuccess').textContent = ' All fields valid! Form would now submit.';
        document.getElementById('valForm').reset();
    }

    return false; // stop it from actually submitting
}


// 8. contact form validation
function submitContact() {
    // clear old errors
    ['cNameErr','cEmailErr','cSubjectErr','cMessageErr'].forEach(function(id) {
        document.getElementById(id).textContent = '';
    });
    document.getElementById('cSuccess').innerHTML = '';

    var name    = document.getElementById('cName').value.trim();
    var email   = document.getElementById('cEmail').value.trim();
    var subject = document.getElementById('cSubject').value.trim();
    var message = document.getElementById('cMessage').value.trim();
    var ep      = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var ok      = true;

    if (!name)                   { document.getElementById('cNameErr').textContent    = ' Name is required.';          ok = false; }
    if (!ep.test(email))         { document.getElementById('cEmailErr').textContent   = ' Valid email is required.';   ok = false; }
    if (!subject)                { document.getElementById('cSubjectErr').textContent = ' Subject is required.';       ok = false; }
    if (message.length < 10)     { document.getElementById('cMessageErr').textContent = ' Message is too short.';      ok = false; }

    if (ok) {
        document.getElementById('cSuccess').innerHTML =
            '<div class="alert alert-success py-2 small mt-1">' +
            ' Thanks, <strong>' + name + '</strong>! Your message has been sent.</div>';
        document.getElementById('contactForm').reset();
    }

    return false;
}



// 9. active page and mobile nav

// highlight current page in navbar
document.addEventListener('DOMContentLoaded', function () {
    var currentPage = document.body.getAttribute('data-page');
    if (!currentPage) return;

    var links = document.querySelectorAll('#navLinks .nav-link');
    links.forEach(function (link) {
        var href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active-link');
        }
    });
});
// mobile nav toggle
document.addEventListener('DOMContentLoaded', function () {
    var toggler = document.querySelector('.navbar-toggler');
    var nav = document.getElementById('navLinks');
    if (!toggler || !nav) return;
    toggler.addEventListener('click', function () { nav.classList.toggle('show'); });
});