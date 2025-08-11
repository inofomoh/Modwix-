// Modwix Premium — minimal JS interactions (vanilla)
// Features: file upload preview, template selection, job queue mock, license-check hook placeholder

const fileInput = document.getElementById('file-input');
const dropzone = document.getElementById('dropzone');
const previewTable = document.getElementById('preview-table').querySelector('tbody');
const statRows = document.getElementById('stat-rows');
const statClasses = document.getElementById('stat-classes');
const statSize = document.getElementById('stat-size');
const jobList = document.getElementById('job-list');
const activeCount = document.getElementById('active-count');
const previewModelName = document.getElementById('preview-model-name');
const previewMeta = document.getElementById('preview-meta');
const activityList = document.getElementById('activity-list');
const testInput = document.getElementById('test-input');
const testOutput = document.getElementById('test-output');

let selectedTemplate = null;
let jobs = [];

// drag and drop support
dropzone.addEventListener('click', ()=> fileInput.click());
dropzone.addEventListener('dragover', (e)=> { e.preventDefault(); dropzone.classList.add('ring-2','ring-indigo-200'); });
dropzone.addEventListener('dragleave', ()=> { dropzone.classList.remove('ring-2','ring-indigo-200'); });
dropzone.addEventListener('drop', (e)=> {
  e.preventDefault(); dropzone.classList.remove('ring-2','ring-indigo-200');
  const f = e.dataTransfer.files[0];
  handleFile(f);
});

fileInput.addEventListener('change', (e)=> {
  const f = e.target.files[0];
  handleFile(f);
});

function handleFile(file) {
  if (!file) return;
  // simple CSV preview
  const name = file.name.toLowerCase();
  if (name.endsWith('.csv') || file.type === 'text/csv') {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target.result;
      const lines = text.split(/\r?\n/).slice(0,6);
      // replace table rows
      previewTable.innerHTML = '';
      lines.forEach((l, i) => {
        if (!l) return;
        const cols = l.split(',');
        const tr = document.createElement('tr');
        tr.className = i===0 ? '' : 'border-t';
        tr.innerHTML = `<td class="py-2">${cols[0] || ''}</td><td class="py-2">${cols[1] || ''}</td>`;
        previewTable.appendChild(tr);
      });
      statRows.textContent = '≈ ' + Math.max(1, text.split(/\r?\n/).length);
      statSize.textContent = (file.size / (1024*1024)).toFixed(1) + ' MB';
      statClasses.textContent = 'unknown';
      activityList.innerHTML = `<div class="flex items-center justify-between"><div>Uploaded ${file.name}</div><div class="text-xs text-slate-400">just now</div></div>`;
    };
    reader.readAsText(file);
  } else if (name.endsWith('.zip')) {
    activityList.innerHTML = `<div class="flex items-center justify-between"><div>Uploaded archive ${file.name}</div><div class="text-xs text-slate-400">just now</div></div>`;
    statSize.textContent = (file.size / (1024*1024)).toFixed(1) + ' MB';
  } else {
    activityList.innerHTML = `<div class="flex items-center justify-between"><div>Uploaded ${file.name}</div><div class="text-xs text-slate-400">just now</div></div>`;
    statSize.textContent = (file.size / (1024*1024)).toFixed(1) + ' MB';
  }
}

// template buttons
document.querySelectorAll('.template-btn').forEach(btn=>{
  btn.addEventListener('click', (e)=>{
    document.querySelectorAll('.template-btn').forEach(x=>x.classList.remove('ring-2','ring-indigo-300'));
    btn.classList.add('ring-2','ring-indigo-300');
    selectedTemplate = btn.dataset.template;
    previewModelName.textContent = selectedTemplate === 'custom' ? 'Custom' : selectedTemplate.replace('-', ' ');
    previewMeta.textContent = 'v1 • demo';
  });
});

// start training (mock)
document.getElementById('start-training').addEventListener('click', ()=>{
  if (!selectedTemplate) {
    alert('Choose a template first'); return;
  }
  // license-check placeholder (call /validate-license in real deployments)
  // fetch('/validate-license', { method: 'POST', body: JSON.stringify({ key: 'demo-key' }) })
  //  .then(...)
  const id = Math.random().toString(36).slice(2,10);
  const job = { job_id: id, title: selectedTemplate, status: 'queued', progress: 0 };
  jobs.unshift(job);
  renderJobs();
  activityList.innerHTML = `<div class="flex items-center justify-between"><div>Started ${selectedTemplate}</div><div class="text-xs text-slate-400">just now</div></div>` + activityList.innerHTML;
  // simulate progress
  simulateJobProgress(job);
});

function renderJobs(){
  jobList.innerHTML = '';
  jobs.forEach(j=>{
    const div = document.createElement('div');
    div.className = 'p-3 bg-white rounded-lg shadow-sm flex items-center justify-between job-card';
    div.innerHTML = `<div><div class="text-sm font-medium">${j.title}</div><div class="text-xs text-slate-400">${j.status}</div>
      <div class="mt-2 w-56 bg-slate-100 rounded-full h-2 overflow-hidden"><div class="h-2 bg-emerald-400" style="width:${Math.round(j.progress*100)}%"></div></div>
      </div><div class="text-sm text-slate-500">${Math.round(j.progress*100)}%</div>`;
    jobList.appendChild(div);
  });
  activeCount.textContent = jobs.filter(x=>x.status==='running' || x.status==='queued').length + ' running';
  document.getElementById('gpu-quota').textContent = `${Math.min(8,jobs.length)} / 32`;
}

function simulateJobProgress(job){
  job.status = 'running';
  let t = setInterval(()=>{
    job.progress = Math.min(1, job.progress + Math.random()*0.12);
    if (job.progress >= 1) {
      job.status = 'finished';
      job.progress = 1;
      clearInterval(t);
      activityList.innerHTML = `<div class="flex items-center justify-between"><div>Completed ${job.title}</div><div class="text-xs text-slate-400">just now</div></div>` + activityList.innerHTML;
    }
    renderJobs();
  }, 1200);
}

// test run
document.getElementById('run-test').addEventListener('click', ()=>{
  const q = testInput.value.trim();
  if (!q) return alert('Type a test prompt');
  testOutput.textContent = 'Processing...';
  // mock response
  setTimeout(()=> {
    testOutput.textContent = 'Positive — 92%';
  }, 700);
});

// export buttons (placeholder)
document.getElementById('export-onnx').addEventListener('click', ()=> alert('Exporting ONNX — backend needed'));
document.getElementById('export-tfjs').addEventListener('click', ()=> alert('Exporting TFJS — backend needed'));

// sign in click
document.getElementById('sign-in').addEventListener('click', ()=> alert('Demo mode — sign-in not configured.'));

