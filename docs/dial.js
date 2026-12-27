// The sample dial. It uses the same forecast as the app: what you have used, carried on at the same speed until the reset.
{
  const $ = (id) => document.getElementById(id), WINDOW = 300; // minutes
  const span = (m) => { m = Math.round(m); return m < 60 ? `${m}m` : `${Math.floor(m / 60)}h ${m % 60}m`; };
  const draw = () => {
    const used = +$('used').value, time = +$('time').value;
    let say, todo = 'Room for a big task', over = false;
    if (time >= WINDOW) [say, todo] = ['The limit resets now', 'You start again at 0%'];
    else if (used >= 100) [say, todo, over] = ['Limit reached', `Wait ${span(WINDOW - time)} for the reset`, true];
    else if (time < WINDOW * 0.1 && used < 50) say = 'Window just started';
    else {
      const left = ((100 - used) * time) / Math.max(used, 0.01);
      if (left < WINDOW - time) [say, todo, over] = [`Runs out in ${span(left)}, ${span(WINDOW - time - left)} too early`, 'Small tasks only', true];
      else if (used >= 85) [say, todo, over] = ['Nearly used up', 'Small tasks only', true];
      else say = `Heading for ${Math.round((used * WINDOW) / time)}% at reset`;
    }
    $('used-out').textContent = $('big').textContent = `${used}%`;
    $('time-out').textContent = span(time);
    $('time').setAttribute('aria-valuetext', span(time));
    $('arc').style.strokeDasharray = `${used} 200`;
    $('arc').style.visibility = used ? 'visible' : 'hidden';
    $('mark').setAttribute('transform', `rotate(${-120 + (240 * time) / WINDOW} 200 200)`);
    $('dial-say').textContent = say; $('dial-do').textContent = todo;
    document.querySelector('.dial').classList.toggle('over', over);
  };
  $('used').oninput = $('time').oninput = draw;
  draw();
}
