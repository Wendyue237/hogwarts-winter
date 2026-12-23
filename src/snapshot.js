// Read the drawing buffer only on a requested frame. This keeps the WebGL
// canvas disposable and avoids copying full-resolution pixels during playback.
export function createSnapshot(canvas) {
  const button = document.querySelector('#snapshot-btn');
  const note = document.querySelector('#snapshot-note');
  let pending = false,
    timer,
    busy = false;
  function notify(message) {
    clearTimeout(timer);
    note.hidden = false;
    note.textContent = message;
    timer = setTimeout(() => {
      note.hidden = true;
    }, 2400);
  }
  button.addEventListener('click', () => {
    if (!busy) pending = true;
  });
  function exportFrame(blob) {
    busy = false;
    if (!blob) {
      notify('无法保存画面，请重试');
      return;
    }
    const link = document.createElement('a');
    const now = new Date(),
      time = [now.getHours(), now.getMinutes(), now.getSeconds()].map((n) => String(n).padStart(2, '0')).join('');
    const location = document.body.classList.contains('inside-room')
      ? '#room-name'
      : document.body.classList.contains('inside-hall')
        ? '.hall-heading h2'
        : document.body.classList.contains('reading-detail')
          ? '#detail-title'
          : '#view-title';
    link.download = '霍格沃茨·' + document.querySelector(location).textContent + '-' + time + '.png';
    link.href = URL.createObjectURL(blob);
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 20000);
    notify('已生成无界面 PNG 画面');
  }
  function save() {
    if (!pending) return;
    pending = false;
    busy = true;
    try {
      canvas.toBlob(exportFrame, 'image/png');
    } catch {
      exportFrame(null);
    }
  }
  return {
    get pending() {
      return pending;
    },
    save,
  };
}
