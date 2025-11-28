import { registerApplication, start } from "single-spa";
import {
  constructApplications,
  constructRoutes,
  constructLayoutEngine,
} from "single-spa-layout";
import microfrontendLayout from "./microfrontend-layout.html";
import "./styles.css";
import { setupNavigation } from "./navigation";

const routes = constructRoutes(microfrontendLayout);
const applications = constructApplications({
  routes,
  loadApp({ name }) {
    return import(/* webpackIgnore: true */ name);
  },
});
const layoutEngine = constructLayoutEngine({ routes, applications });

applications.forEach(registerApplication);
layoutEngine.activate();
start();

setupNavigation();

// Define activity functions for routing
// const isActive = (location: Location, path: string) => {
//   return location.pathname.startsWith(path);
// };
//
// Register each microfrontend application
//
// registerApplication({
//   name: "@TTC/dashboards",
//   app: () => import("@TTC/dashboards"),
//   activeWhen: (location) => isActive(location, "/dashboards"),
// });
//
// registerApplication({
//   name: "@TTC/alerts",
//   app: () => import("@TTC/alerts"),
//   activeWhen: (location) => isActive(location, "/alerts"),
// });
//
// registerApplication({
//   name: "@TTC/support",
//   app: () => import("@TTC/support"),
//   activeWhen: (location) => isActive(location, "/support"),
// });
//
// Start single-spa
// start();
