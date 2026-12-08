export async function loadPartials() {
  const header = document.querySelector("#site-header");
  const footer = document.querySelector("#site-footer");
  const base = document.querySelector('script[type="module"]')?.src || location.href;
  const root = new URL("../../", base);

  if (header) {
    header.innerHTML = `
      <nav class="navbar navbar-expand-lg bg-white border-bottom">
        <div class="container">
          <a class="navbar-brand" href="${root.href}index.html">DineCentral</a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#dcNav">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="dcNav">
            <div class="navbar-nav ms-auto">
              <a class="nav-link" href="${root.href}customer/restaurants.html">Restaurants</a>
              <a class="nav-link" href="${root.href}customer/my-bookings.html">My bookings</a>
              <a class="nav-link" href="${root.href}auth/login.html">Sign in</a>
            </div>
          </div>
        </div>
      </nav>`;
  }
  if (footer) {
    footer.innerHTML = `<footer class="container py-4 small text-secondary">© ${new Date().getFullYear()} DineCentral</footer>`;
  }
}
