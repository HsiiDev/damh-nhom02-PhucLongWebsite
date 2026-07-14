import { homeRoute } from "./routes/home.route.js";

const routes = [homeRoute];

export function initRouter(rootEl) {
  function resolve() {
    const path = window.location.hash.replace("#", "") || "/";
    const matched = routes.find((route) => route.path === path);
    // Hash khong khop route nao (vi du "#menu", "#news") la anchor cuon
    // trong trang, khong phai dieu huong - de trinh duyet tu xu ly, khong render lai.
    if (matched) matched.render(rootEl);
  }

  window.addEventListener("hashchange", resolve);
  resolve();
}
