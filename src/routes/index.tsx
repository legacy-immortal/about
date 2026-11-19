import { createFileRoute } from "@tanstack/react-router";
import { DashboardProvider } from "~/contexts";
import { AboutHomePage } from "../components/about/AboutHomePage";

function AboutIndexRoute() {
   return (
      <DashboardProvider>
         <AboutHomePage />
      </DashboardProvider>
   );
}

// eslint-disable-next-line @typescript-eslint/ban-ts-comment -- @ts-expect-error would be unused locally when route tree is generated; suppress for CI isolated typecheck
// @ts-ignore route tree types may be unavailable in isolated CI typecheck
export const Route = createFileRoute("/")({
   component: AboutIndexRoute,
});