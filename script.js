document.addEventListener('DOMContentLoaded', function () {
  const counters = document.querySelectorAll('.counter-value');
  const speed = 250;

  const animateCounters = () => {
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const count = +counter.innerText;
      const increment = target / speed;
      if (count < target) {
        counter.innerText = Math.ceil(count + increment);
        setTimeout(animateCounters, 20);
      } else {
        counter.innerText = target.toLocaleString();
      }
    });
  };

  const counterSection = document.querySelector('#statistics');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        observer.disconnect();
      }
    });
  }, { threshold: 0.4 });
  if (counterSection) observer.observe(counterSection);

  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  const searchableItems = document.querySelectorAll('[data-search]');

  const updateSearch = () => {
    const query = searchInput.value.trim().toLowerCase();
    let matches = 0;
    searchableItems.forEach(item => {
      const text = item.getAttribute('data-search').toLowerCase();
      if (query && !text.includes(query)) {
        item.classList.add('d-none');
      } else {
        item.classList.remove('d-none');
        matches += 1;
      }
    });
    searchResults.innerText = query ? `${matches} search result${matches !== 1 ? 's' : ''}` : 'Search topics, projects, and resources';
  };

  if (searchInput) {
    searchInput.addEventListener('input', updateSearch);
    updateSearch();
  }

  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const email = newsletterForm.querySelector('input[type="email"]').value;
      const message = document.getElementById('newsletterMessage');
      message.textContent = `Thanks! ${email} is now registered for public health updates.`;
      message.classList.remove('text-muted');
      message.classList.add('text-success');
      newsletterForm.reset();
    });
  }

  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const status = document.getElementById('contactStatus');
      status.textContent = 'Message sent successfully. We will contact you within 2 business days.';
      status.classList.remove('text-muted');
      status.classList.add('text-success');
      form.reset();
    });
  }

  const ctx1 = document.getElementById('incidenceChart');
  const ctx2 = document.getElementById('coverageChart');
  const ctx3 = document.getElementById('mortalityChart');

  if (ctx1) {
    new Chart(ctx1, {
      type: 'line',
      data: {
        labels: ['2018', '2019', '2020', '2021', '2022', '2023'],
        datasets: [{
          label: 'Incidence (per 100k)',
          data: [28, 31, 36, 29, 25, 21],
          borderColor: '#16A085',
          backgroundColor: 'rgba(22, 160, 133, 0.15)',
          tension: 0.4,
          fill: true,
          pointRadius: 4,
          pointBackgroundColor: '#0A3D62'
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, ticks: { callback: value => `${value}` } }
        }
      }
    });
  }

  if (ctx2) {
    new Chart(ctx2, {
      type: 'doughnut',
      data: {
        labels: ['Full Coverage', 'Partial Coverage', 'Not Covered'],
        datasets: [{
          data: [58, 27, 15],
          backgroundColor: ['#16A085', '#0A3D62', '#A3BEC8'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { position: 'bottom' } }
      }
    });
  }

  if (ctx3) {
    new Chart(ctx3, {
      type: 'bar',
      data: {
        labels: ['Maternal', 'Cardiovascular', 'Respiratory', 'Infectious', 'Injury'],
        datasets: [{
          label: 'Deaths per 100k',
          data: [16, 28, 14, 18, 9],
          backgroundColor: ['#0A3D62', '#16A085', '#2C3E50', '#4CA1A3', '#88B1C4']
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true }
        }
      }
    });
  }
});
