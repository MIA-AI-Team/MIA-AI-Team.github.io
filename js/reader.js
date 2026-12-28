(() => {
  const reader = document.querySelector('.reader');
  const bar = document.getElementById('progress');
  function progress() {
    bar.value = Math.min(1, scrollY / Math.max(1, reader.offsetTop + reader.offsetHeight - innerHeight));
  }
  addEventListener('scroll',progress,{passive:true});
  new ResizeObserver(progress).observe(reader);
  document.querySelectorAll('.quiz-card').forEach(card => {
    const options = [...card.querySelectorAll('button')];
    const answer = +card.dataset.answer;
    options.forEach((button,i) => button.onclick = () => {
      options.forEach(b => b.disabled = true);
      options[answer].classList.add('correct');
      if (i !== answer) button.classList.add('wrong');
      card.querySelector('p').textContent = i === answer ? 'Correct!' : 'Correct answer — '+options[answer].textContent;
    });
  });
  window.renderMathInElement?.(reader, {
    delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],
    throwOnError:false
  });
})();
