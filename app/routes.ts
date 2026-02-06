import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
    layout("routes/dashboard-layout.tsx",[
        index("routes/home.tsx"),
        // route("planner", "routes/planner.tsx"),
    ]),
] satisfies RouteConfig;