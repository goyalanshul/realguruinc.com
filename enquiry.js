(() => {
  const sources = new Map([
    ['google_business_profile', 'Google Business Profile'],
    ['magicbricks', 'Magicbricks'],
    ['justdial', 'Justdial'],
    ['99acres', '99acres'],
    ['housing', 'Housing.com'],
    ['instagram', 'Instagram'],
    ['facebook', 'Facebook'],
    ['referral', 'a referral']
  ]);
  const params = new URLSearchParams(location.search);
  const channel = params.get('utm_source');
  const source = sources.get(channel);
  const phone = 'https://wa.me/918683800021';
  const draft = message => phone + '?text=' + encodeURIComponent(
    message + (source ? ' I found Real Guru through ' + source + '.' : '')
  );

  // Keep the source on project and return links without copying arbitrary query parameters.
  if (source) {
    document.querySelectorAll('a[href^="/"]').forEach(link => {
      const url = new URL(link.href);
      if (url.origin !== location.origin) return;
      url.searchParams.set('utm_source', channel);
      link.href = url.href;
    });
  }
  const general = 'Hello, can you help me compare property options?';
  document.querySelectorAll('a[href^="https://wa.me/918683800021"]').forEach(link => {
    const message = new URL(link.href).searchParams.get('text');
    link.href = draft(message || general);
  });

  const project = document.querySelector('#cf-project');
  if (!project) return;
  const goal = document.querySelector('#cf-goal');
  const action = document.querySelector('#enquiry-whatsapp');
  function update() {
    const selected = project.selectedOptions[0];
    const topic = selected.dataset.projectCode === 'general'
      ? 'I have a property enquiry for Real Guru.'
      : 'I’m interested in ' + selected.textContent.trim() + '.';
    action.href = draft('Hello, ' + topic + ' ' + goal.value);
  }
  function choose(code) {
    const option = Array.from(project.options).find(item => item.dataset.projectCode === code);
    if (option) project.value = option.value;
    update();
  }
  document.querySelectorAll('[data-enquiry-project]').forEach(link => {
    link.addEventListener('click', () => choose(link.dataset.enquiryProject));
  });
  project.addEventListener('change', update);
  goal.addEventListener('change', update);
  choose(params.get('project'));
})();
