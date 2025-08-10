import { ResumePage } from './facade/ResumePage';

new ResumePage()
  .init('/resume.json')
  .catch((e) => {
    const root = document.getElementById('resume-content');
    if (root) root.innerHTML = `<pre style="color:#c00">${String(e)}</pre>`;
    console.error(e);
  });