// Knowledge check: renders a short multiple-choice quiz into #quiz based on data-topic.
(function () {
  'use strict';
  var BANK = {
    fullstack: [
      { q: 'Which layer is responsible for storing and retrieving application data?', o: ['Front end', 'Database', 'CSS'], a: 1, why: 'The database persists data; the back end reads and writes it on behalf of the front end.' },
      { q: 'Why must input be validated on the server as well as in the browser?', o: ['Browsers cannot validate anything', 'Users can bypass client-side checks', 'Servers run faster than browsers'], a: 1, why: 'Client-side checks improve usability, but anyone can bypass them, so the server must enforce the rules.' },
      { q: 'What format do front ends and back ends commonly use to exchange data over an API?', o: ['JSON', 'PNG', 'CSS'], a: 0, why: 'JSON is lightweight, readable and understood by almost every language.' }
    ],
    html: [
      { q: 'Which element should wrap the primary content of a page?', o: ['<main>', '<span>', '<aside>'], a: 0, why: '<main> marks the central content and helps assistive technology skip repeated navigation.' },
      { q: 'How is a form label linked to its input?', o: ['Using matching class names', 'Using for on the label and id on the input', 'Placing them in the same div'], a: 1, why: 'The for and id match lets users click the label and lets screen readers announce it.' },
      { q: 'What should alt be on a purely decorative image?', o: ['The file name', 'A long description', 'Empty (alt="")'], a: 2, why: 'An empty alt tells assistive technology to skip the image.' }
    ],
    css: [
      { q: 'Which layout system is designed for two dimensions (rows and columns together)?', o: ['Flexbox', 'CSS Grid', 'Floats'], a: 1, why: 'Grid controls rows and columns at once; Flexbox works along one axis.' },
      { q: 'What does a mobile-first approach mean?', o: ['Write small-screen styles first, then add media queries for larger screens', 'Only support phones', 'Hide content on desktop'], a: 0, why: 'Mobile-first starts simple and progressively enhances for wider viewports.' },
      { q: 'Which part of the box model sits between the content and the border?', o: ['Margin', 'Padding', 'Outline'], a: 1, why: 'Padding is the space inside the border; margin is the space outside it.' }
    ],
    js: [
      { q: 'Which comparison avoids unexpected type conversion?', o: ['==', '===', '='], a: 1, why: '=== compares value and type, so 5 === "5" is false.' },
      { q: 'Which is the safest way to display text a user typed?', o: ['innerHTML', 'document.write', 'textContent'], a: 2, why: 'textContent treats the value as plain text, which prevents script injection.' },
      { q: 'What does addEventListener do?', o: ['Runs a function when an event such as a click occurs', 'Creates a new HTML element', 'Saves data to a database'], a: 0, why: 'It registers a handler that the browser calls when the event happens.' }
    ],
    bs: [
      { q: 'How many columns does the Bootstrap grid have per row?', o: ['6', '12', '16'], a: 1, why: 'Bootstrap divides each row into 12 columns, which breakpoint classes then combine.' },
      { q: 'What do you need for components like modals and dropdowns to work?', o: ['Only the CSS file', 'The CSS file and the JavaScript bundle', 'A back end server'], a: 1, why: 'The CSS styles components, while the JS bundle powers their behaviour.' },
      { q: 'What does the class col-md-6 do?', o: ['Makes the column half width from medium screens up', 'Hides the column on medium screens', 'Adds 6px of margin'], a: 0, why: 'Below the md breakpoint the column stacks at full width; from md up it takes 6 of 12 columns.' }
    ]
  };

  var host = document.getElementById('quiz');
  if (!host) return;
  var items = BANK[host.getAttribute('data-topic')];
  if (!items) return;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;   // textContent keeps content as plain text
    return n;
  }

  var form = el('form', 'quiz-form');
  form.noValidate = true;
  items.forEach(function (it, i) {
    var fs = el('fieldset', 'quiz-q');
    fs.appendChild(el('legend', null, (i + 1) + '. ' + it.q));
    it.o.forEach(function (opt, j) {
      var id = 'q' + i + '-' + j;
      var row = el('div', 'quiz-opt');
      var input = el('input');
      input.type = 'radio'; input.name = 'q' + i; input.id = id; input.value = j;
      var label = el('label', null, opt);
      label.htmlFor = id;
      row.appendChild(input); row.appendChild(label);
      fs.appendChild(row);
    });
    fs.appendChild(el('p', 'quiz-why'));
    form.appendChild(fs);
  });

  var bar = el('div', 'quiz-bar');
  var check = el('button', 'btn btn-plum', 'Check answers'); check.type = 'submit';
  var reset = el('button', 'btn btn-outline-secondary', 'Try again'); reset.type = 'button';
  var result = el('p', 'quiz-result'); result.setAttribute('role', 'status');
  bar.appendChild(check); bar.appendChild(reset); bar.appendChild(result);
  form.appendChild(bar);
  host.appendChild(form);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var score = 0, unanswered = 0;
    items.forEach(function (it, i) {
      var fs = form.querySelectorAll('.quiz-q')[i];
      var picked = form.querySelector('input[name="q' + i + '"]:checked');
      var why = fs.querySelector('.quiz-why');
      fs.classList.remove('right', 'wrong');
      if (!picked) { unanswered++; why.textContent = ''; return; }
      var ok = Number(picked.value) === it.a;
      if (ok) score++;
      fs.classList.add(ok ? 'right' : 'wrong');
      why.textContent = (ok ? 'Correct. ' : 'Not quite. ') + it.why;
    });
    result.textContent = unanswered
      ? 'Please answer every question (' + unanswered + ' left).'
      : 'You scored ' + score + ' out of ' + items.length + '.';
  });
  reset.addEventListener('click', function () {
    form.reset();
    form.querySelectorAll('.quiz-q').forEach(function (f) { f.classList.remove('right', 'wrong'); f.querySelector('.quiz-why').textContent = ''; });
    result.textContent = '';
  });
})();
