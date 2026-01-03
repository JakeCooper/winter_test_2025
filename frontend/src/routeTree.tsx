import { createRootRoute, createRoute, Outlet } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";

const rootRoute = createRootRoute({
  component: () => (
    <div style={{ fontFamily: "system-ui, sans-serif", padding: "2rem" }}>
      <Outlet />
    </div>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Index,
});

function Index() {
  const { data, isLoading } = useQuery({
    queryKey: ["health"],
    queryFn: async () => {
      const res = await fetch("/api/health");
      return res.json();
    },
  });

  return (
    <div>
      <h1>TanStack React + Elysia</h1>
      <p>Backend status: {isLoading ? "Loading..." : data?.status}</p>
      {data?.timestamp && <p>Server time: {data.timestamp}</p>}
    </div>
  );
}

export const routeTree = rootRoute.addChildren([indexRoute]);
