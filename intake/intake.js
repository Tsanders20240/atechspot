(()=>{
  const form=document.getElementById('universalIntake');
  if(!form)return;

  const panels=[...form.querySelectorAll('.intake-panel')];
  const steps=[...document.querySelectorAll('#intakeSteps li')];
  const back=document.getElementById('intakeBack');
  const next=document.getElementById('intakeNext');
  const submit=document.getElementById('intakeSubmit');
  const progress=document.getElementById('intakeProgress');
  const status=form.querySelector('[data-status]');
  const started=form.querySelector('input[name="form_started_at"]');
  let current=0;
  let sending=false;

  const query=new URLSearchParams(location.search);
  const attribution = Object.fromEntries([
    ['Lead Source', 'utm_source'],
    ['Lead Medium', 'utm_medium'],
    ['Campaign', 'utm_campaign'],
    ['Campaign Content', 'utm_content'],
    ['Campaign Term', 'utm_term']
  ].flatMap(([field, parameter]) => {
    const value = query.get(parameter)?.trim().slice(0, 120);
    return value ? [[field, value]] : [];
  }));
  const computerQuoteTopic = 'Business Computer Sales and Setup';
  const goal = form.elements.namedItem('Topic');
  const setupFields = document.getElementById('computerSetupFields');
  const teamSizeField = form.elements.namedItem('Computer Team Size');
  const requestedTeamSize = query.get('team_size');
  const selectedSizeOption = [...teamSizeField.options].find(option => option.value && option.value === requestedTeamSize);
  const selectedTopic = query.get('topic') || (selectedSizeOption ? computerQuoteTopic : null);

  if (selectedSizeOption) teamSizeField.value = selectedSizeOption.value;

  function isComputerQuote() {
    return goal.value === computerQuoteTopic;
  }

  function updateSetupFields() {
    const active = isComputerQuote();
    setupFields.hidden = !active;
    for (const control of setupFields.querySelectorAll('input, select')) control.disabled = !active;
    document.getElementById('projectDetailsLabel').textContent = active
      ? 'What equipment and setup do you need?'
      : 'What are you trying to build, fix or grow?';
    form.elements.namedItem('Message').placeholder = active
      ? 'Tell us what the computers will be used for and any software, monitors, data transfer, or installation you need.'
      : 'Describe the situation, what you have already tried and what is currently getting in the way.';
    submit.textContent = active ? 'Send Computer Quote Request →' : 'Send My Request →';
  }

  const supportPath=form.querySelector('input[name="Ecosystem Path"][value="Technical Support and Troubleshooting"]');
  if(selectedTopic==='Remote Technical Support'&&supportPath)supportPath.checked=true;
  if(selectedTopic){
    const option=[...goal.options].find(item=>item.value.toLowerCase()===selectedTopic.toLowerCase());
    if(option)goal.value=option.value;
    if(isComputerQuote() || option?.value.startsWith('Launch a new business')){
      const start=form.querySelector('input[name="Ecosystem Path"][value="Business and Professional Services"]');
      if(start)start.checked=true;
    }
  }
  if(query.get('client')==='b2b'){
    const segment=document.createElement('input');
    segment.type='hidden';
    segment.name='Lead Segment';
    segment.value='Qualified B2B Inquiry';
    form.appendChild(segment);
    const heroKicker=document.querySelector('.intake-hero .sys-kicker');
    const heroTitle=document.querySelector('.intake-hero h1');
    const heroCopy=document.querySelector('.intake-hero p');
    if(heroKicker)heroKicker.textContent='ATechSpot Qualified B2B Intake';
    if(heroTitle)heroTitle.innerHTML='Tell us the business goal. <em>We’ll evaluate the fit.</em>';
    if(heroCopy)heroCopy.textContent='Designed for established businesses and funded projects considering a $997 strategy review, $2,500+ implementation or ongoing GrowthCare engagement.';
  }else if(query.get('client')==='b2c'){
    const segment=document.createElement('input');
    segment.type='hidden';
    segment.name='Lead Segment';
    segment.value='Individual or New Founder';
    form.appendChild(segment);
    const heroCopy=document.querySelector('.intake-hero p');
    if(heroCopy)heroCopy.textContent='Tell us about your tech issue or new business idea. We will review it and recommend a practical next step before any paid work begins.';
  }

  if (isComputerQuote()) {
    form.elements.namedItem('Primary Business Outcome').value = 'Equip staff with business computers';
    const heroTitle = document.querySelector('.intake-hero h1');
    const heroCopy = document.querySelector('.intake-hero p');
    if (heroTitle) heroTitle.textContent = 'Request an itemized computer setup quote.';
    if (heroCopy) heroCopy.textContent = 'Tell us what your team needs and when. We’ll review equipment, installation, and accessories before preparing your quote.';
  }
  goal.addEventListener('change', updateSetupFields);
  updateSetupFields();

  // Always use the production same-origin API. Never hand the lead off to a mail client.
  form.dataset.endpoint='/api/intake';
  if(started)started.value=String(Date.now());

  const field=name=>form.elements.namedItem(name);
  const value=name=>{const item=field(name);if(!item)return'';if(typeof item.value==='string')return item.value.trim();return[...item].find(input=>input.checked)?.value||''};
  const safe=text=>String(text||'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

  function validate(){
    const error=panels[current]?.querySelector('[data-panel-error]');
    for(const input of panels[current].querySelectorAll('[required]')){
      if(!input.checkValidity()){
        if(error)error.textContent=current===0?'Choose a starting point to continue.':'Complete the required fields to continue.';
        input.reportValidity();
        return false;
      }
    }
    if(error)error.textContent='';
    return true;
  }

  function recommendation(){
    const goal=value('Topic'),budget=value('Budget Range');
    if(goal==='Business Computer Sales and Setup')return['Business Computer Quote','We’ll review your team size, equipment needs and installation timeline for an itemized quote.'];
    if(goal==='Remote Technical Support'||value('Ecosystem Path')==='Technical Support and Troubleshooting')return['Technical Support Review','We’ll review the issue, confirm whether remote help is appropriate and explain the scope and fee before work begins.'];
    if(budget.includes('low-cost')||goal.includes('Learn AI'))return['AI Readiness & Learning Plan','A guided skills assessment will identify the right coaching, class or self-paced learning path.'];
    if(goal.includes('Executive')||budget.includes('$5,000')||budget.includes('$15,000'))return['Executive Growth Review','A deeper strategy review will prioritize the revenue, technology and operating systems to address first.'];
    if(/Website|App|Automation|Software|Launch/.test(goal))return['Project Discovery Assessment','We’ll clarify requirements, recommend a build path and prepare the right scope before development begins.'];
    return['ATechSpot Discovery Assessment','We’ll review your goals, identify the best ecosystem path and reply with the next practical step.'];
  }

  function buildReview(){
    const rec=recommendation();
    document.getElementById('recommendationTitle').textContent=rec[0];
    document.getElementById('recommendationCopy').textContent=rec[1];
    const rows=[['Ecosystem path',value('Ecosystem Path')],['Primary goal',value('Topic')],['Main outcome',value('Primary Business Outcome')],['Current stage',value('Current Stage')],['Timeline',value('Preferred Timeframe')],['Investment',value('Budget Range')],['Support preference',value('Preferred Support')],['Client',value('Full Name')],['Business',value('Business or Organization')||'Not provided'],['Email',value('Email')],['Phone',value('Phone')]];
    if (isComputerQuote()) {
      rows.splice(2, 0,
        ['Team size', teamSizeField.value ? teamSizeField.selectedOptions[0].textContent : 'Not provided'],
        ['Number of devices', value('Device Count')],
        ['Setup location', value('Setup Location')],
        ['Equipment and setup needs', value('Message')]
      );
    }
    document.getElementById('intakeReview').innerHTML=rows.map(row=>'<div><small>'+row[0]+'</small><b>'+safe(row[1])+'</b></div>').join('');
  }

  function show(index){
    current=index;
    panels.forEach((panel,i)=>panel.classList.toggle('active',i===current));
    steps.forEach((step,i)=>{step.classList.toggle('active',i===current);step.classList.toggle('done',i<current)});
    back.hidden=current===0;
    next.hidden=current===panels.length-1;
    submit.hidden=current!==panels.length-1;
    progress.style.width=((current+1)/panels.length*100)+'%';
    if(current===panels.length-1)buildReview();
    document.getElementById('client-onboarding').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
  }

  async function submitSecurely(event){
    event.preventDefault();
    event.stopImmediatePropagation();
    if(sending)return;
    if(!form.reportValidity())return;
    sending=true;
    const original=submit.textContent;
    submit.disabled=true;
    submit.setAttribute('aria-busy','true');
    submit.textContent='Sending securely…';
    if(status){status.textContent=isComputerQuote()?'Sending your computer setup quote request…':'Sending your assessment securely to ATechSpot…';status.removeAttribute('data-error')}

    const payload = { ...Object.fromEntries(new FormData(form).entries()), ...attribution };
    if (isComputerQuote() && teamSizeField.value) {
      payload['Computer Team Size'] = teamSizeField.selectedOptions[0].textContent.trim();
    }
    payload['Form Type']='ATechSpot Universal Client Onboarding';

    try{
      const response=await fetch('/api/intake',{
        method:'POST',
        headers:{'content-type':'application/json','accept':'application/json'},
        credentials:'same-origin',
        body:JSON.stringify(payload)
      });
      let result={};
      try{result=await response.json()}catch{}
      if(!response.ok)throw new Error(result.message||`Secure submission failed (${response.status}).`);
      if(typeof window.gtag==='function'){
        window.gtag('event','form_submit_success',{form_type:'ATechSpot Universal Client Onboarding',page_location:location.href});
        window.gtag('event','generate_lead',{form_type:'ATechSpot Universal Client Onboarding',page_location:location.href});
      }
      if(status)status.textContent=result.message||'Your assessment was received successfully.';
      location.assign(result.confirmationSent === false ? '/intake/thank-you/?receipt=unavailable' : '/intake/thank-you/');
    }catch(error){
      console.error('ATechSpot secure intake delivery error',error);
      if(status){status.textContent=error.message||'We could not send your assessment right now. Please try again shortly or call (713) 396-2993.';status.setAttribute('data-error','true')}
      sending=false;
      submit.disabled=false;
      submit.removeAttribute('aria-busy');
      submit.textContent=original;
    }
  }

  next.addEventListener('click',()=>{if(validate())show(current+1)});
  back.addEventListener('click',()=>show(current-1));
  // Capture phase guarantees this secure handler wins over any cached generic/mail-client fallback.
  form.addEventListener('submit',submitSecurely,true);
  show(0);
})();
