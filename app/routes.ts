import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("/countries", "routes/countries.tsx"),
  route("/subdivisions", "routes/subdivisions.tsx"),
] satisfies RouteConfig;
