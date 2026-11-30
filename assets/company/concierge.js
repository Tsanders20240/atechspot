const requestType = document.querySelector('#request-type');
const routeDescription = document.querySelector('#route-description');
const primaryAction = document.querySelector('#route-primary');
const secondaryAction = document.querySelector('#route-secondary');
const intakeUrl = '/intake/#project-intake';
const hostingUrl = 'https://start.atechspot.com/';
const routes = {
  computers: {
    description: 'Have your device count, business location, timeline, and setup needs ready for an itemized quote.',
    label: 'Request an Itemized Quote',
    url: intakeUrl,
  },
  hosting: {
    description: 'Explore Builderall hosting plans and signup on the A+ Techucation hosting page.',
    label: 'Explore Hosting Options',
    url: hostingUrl,
  },
  setup: {
    description: 'Explore hosting through Builderall and request a separate A+ Techucation quote for setup, migration, or maintenance.',
    label: 'Explore Hosting Options',
    url: hostingUrl,
    includesSetup: true,
  },
  training: {
    description: 'Have your team size, training goals, and preferred timing ready for your consultation request.',
    label: 'Book an AI Consultation',
    url: intakeUrl,
  },
};

function updateRoute() {
  const route = routes[requestType.value];
  routeDescription.textContent = route.description;
  primaryAction.textContent = route.label;
  primaryAction.href = route.url;
  secondaryAction.hidden = !route.includesSetup;
}

requestType.addEventListener('change', updateRoute);
updateRoute();
