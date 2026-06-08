const TOTAL = 8;
    const ML = 250;
    const grid = document.getElementById('cupsGrid');
    const bigText = document.getElementById('bigText');
    const bigFill = document.getElementById('bigFill');
 
    const cups = [];
 
    for (let i = 0; i < TOTAL; i++) {
      const cup = document.createElement('div');
      cup.className = 'cup';
      cup.innerHTML = '<span class="ml">250</span><span class="label">МЛ</span>';
      cup.addEventListener('click', () => handleClick(i));
      grid.appendChild(cup);
      cups.push(cup);
    }
 
    function handleClick(index) {
      const currentFilled = cups.filter(c => c.classList.contains('filled')).length;
 
      const newFilled = currentFilled === index + 1 ? index : index + 1;
 
      cups.forEach((cup, i) => {
        cup.classList.toggle('filled', i < newFilled);
      });
 
      updateBigCup(newFilled);
    }
 
    function updateBigCup(filled) {
      const totalMl = filled * ML;
      const percent = (filled / TOTAL) * 100;
 
      bigText.textContent = totalMl >= 1000
        ? (totalMl / 1000).toFixed(1).replace('.0', '') + ' Л'
        : totalMl + ' мл';
 
      bigFill.style.height = percent + '%';
    }