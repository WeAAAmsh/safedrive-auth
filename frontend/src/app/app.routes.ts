import { Routes } from "@angular/router";
import { NotFound } from "./pages/not-found/not-found";
import { adminGuard, authGuard, roleGuard } from "./Core/guards/auth.guard";

export const routes: Routes = [
  {
    path: "",
    loadComponent: () =>
      import("./Layout/public-layout/public-layout").then(
        (m) => m.PublicLayout,
      ),
    children: [
      {
        path: "",
        loadComponent: () => import("./pages/home/home").then((m) => m.Home),
      },
      {
        path: "login",
        loadComponent: () => import("./pages/login/login").then((m) => m.Login),
      },
      {
        path: "register",
        loadComponent: () =>
          import("./pages/register/register").then((m) => m.RegisterComponent),
      },
      {
        path: "forgot-password",
        loadComponent: () =>
          import("./pages/forgot-password/forgot-password").then(
            (m) => m.ForgotPasswordComponent,
          ),
      },
      {
        path: "reset-password",
        loadComponent: () =>
          import("./pages/reset-password/reset-password").then(
            (m) => m.ResetPasswordComponent,
          ),
      },
    ],
  },
  {
    path: "admin",
    canActivate: [authGuard, roleGuard],
    data: { roles: ["Admin", "SafetyManager", "Driver"] },
    loadComponent: () =>
      import("./pages/admin/admin-layout/admin-layout").then(
        (m) => m.AdminLayout,
      ),
    loadChildren: () =>
      import("./pages/admin/admin.routes").then((m) => m.ADMIN_ROUTES),
  },

  // ===== Driver Routes (from PR #78) =====
  {
    path: "driver/trip",
    canActivate: [authGuard, roleGuard],
    data: { roles: ["Driver"] },
    loadComponent: () =>
      import("./features/trips/driver-trip/driver-trip").then(
        (m) => m.DriverTrip,
      ),
  },
  {
    path: "driver/trips/:tripId",
    canActivate: [authGuard, roleGuard],
    data: { roles: ["Driver"], canFilterDriver: false },
    loadComponent: () =>
      import("./features/trips/trip-details/trip-details").then(
        (m) => m.TripDetails,
      ),
  },
  {
    path: "driver/trips",
    canActivate: [authGuard, roleGuard],
    data: { roles: ["Driver"], canFilterDriver: false },
    loadComponent: () =>
      import("./features/trips/trip-history/trip-history").then(
        (m) => m.TripHistory,
      ),
  },

  {
    path: "my-home",
    canActivate: [authGuard],
    loadComponent: () =>
      import("./pages/my-home/my-home").then((m) => m.MyHome),
  },
  { path: "**", component: NotFound },
];
