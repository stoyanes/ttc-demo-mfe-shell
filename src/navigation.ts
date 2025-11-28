import { navigateToUrl } from "single-spa";

// Function to update active state of sidebar menu items
export function updateActiveMenuItem() {
  const currentPath = window.location.pathname;
  const sidebarLinks = document.querySelectorAll(".sidebar nav a");

  sidebarLinks.forEach((link) => {
    const anchor = link as HTMLAnchorElement;
    const href = anchor.getAttribute("href");

    if (href) {
      // Normalize paths for comparison (remove trailing slashes)
      const normalizedCurrentPath = currentPath.replace(/\/$/, "") || "/";
      const normalizedHref = href.replace(/\/$/, "") || "/";

      // Check if current path matches or starts with the href
      if (
        normalizedCurrentPath === normalizedHref ||
        normalizedCurrentPath.startsWith(normalizedHref + "/")
      ) {
        anchor.classList.add("active");
      } else {
        anchor.classList.remove("active");
      }
    }
  });
}

// Setup navigation event listeners
export function setupNavigation() {
  // Intercept anchor clicks to prevent full page reloads
  document.addEventListener("click", (event) => {
    const target = event.target as HTMLElement;
    const anchor = target.closest("a");

    if (anchor && anchor.href) {
      const href = anchor.getAttribute("href");

      // Only intercept internal links (same origin)
      if (
        href &&
        (href.startsWith("/") ||
          new URL(anchor.href, window.location.origin).origin ===
            window.location.origin)
      ) {
        // Don't intercept if it's a different origin, has target="_blank", or has modifier keys
        if (
          anchor.target === "_blank" ||
          anchor.hasAttribute("download") ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey
        ) {
          return;
        }

        event.preventDefault();
        navigateToUrl(href);
        // Update active state after navigation
        setTimeout(updateActiveMenuItem, 0);
      }
    }
  });

  // Update active state on initial load (after DOM is ready)
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", updateActiveMenuItem);
  } else {
    // DOM is already ready, but wait a tick for single-spa-layout to render
    setTimeout(updateActiveMenuItem, 0);
  }

  // Update active state when browser back/forward buttons are used
  window.addEventListener("popstate", updateActiveMenuItem);

  // Also listen to single-spa routing events
  window.addEventListener("single-spa:routing-event", updateActiveMenuItem);
}
