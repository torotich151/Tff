import { createBrowserRouter, Navigate } from "react-router";
import { RootLayout } from "./layouts/RootLayout";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { Welcome } from "./pages/Welcome";
import { Home } from "./pages/Home";
import { Explore } from "./pages/Explore";
import { Notifications } from "./pages/Notifications";
import { Profile } from "./pages/Profile";
import { Messages } from "./pages/Messages";
import { Chat } from "./pages/Chat";
import { CreatePost } from "./pages/CreatePost";
import { PostDetail } from "./pages/PostDetail";
import { UserProfile } from "./pages/UserProfile";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import { ForgotPassword } from "./pages/ForgotPassword";
import { ProfileSetup } from "./pages/ProfileSetup";
import { SuggestedUsers } from "./pages/SuggestedUsers";
import { StoryViewer } from "./pages/StoryViewer";
import { CreateStory } from "./pages/CreateStory";
import { Reels } from "./pages/Reels";
import { EditProfile } from "./pages/EditProfile";
import { Settings } from "./pages/Settings";
import { ChangePassword } from "./pages/ChangePassword";
import { Terms } from "./pages/Terms";
import { PrivacyPolicy } from "./pages/PrivacyPolicy";
import { BlockedAccounts } from "./pages/BlockedAccounts";
import { WhoCanSee } from "./pages/WhoCanSee";
import { DownloadData } from "./pages/DownloadData";
import { ReportProblem } from "./pages/ReportProblem";
import { AppLanguage } from "./pages/AppLanguage";
import { InboxPrivacy } from "./pages/InboxPrivacy";
import { Pricing } from "./pages/Pricing";

export const router = createBrowserRouter([
  // ── Public / Auth routes ──────────────────────────────────────────────
  { path: "/welcome", Component: Welcome },
  { path: "/login", Component: Login },
  { path: "/signup", Component: Signup },
  { path: "/forgot-password", Component: ForgotPassword },
  { path: "/terms", Component: Terms },
  { path: "/privacy-policy", Component: PrivacyPolicy },
  { path: "/pricing", Component: Pricing },

  // ── Post-auth onboarding ──────────────────────────────────────────────
  { path: "/profile-setup", Component: ProfileSetup },
  { path: "/suggested", Component: SuggestedUsers },

  // ── Standalone protected routes ───────────────────────────────────────
  {
    path: "/story/:username",
    element: <ProtectedRoute><StoryViewer /></ProtectedRoute>,
  },
  {
    path: "/create-story",
    element: <ProtectedRoute><CreateStory /></ProtectedRoute>,
  },
  {
    path: "/reels",
    element: <ProtectedRoute><Reels /></ProtectedRoute>,
  },

  // ── Protected app shell ───────────────────────────────────────────────
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <RootLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, Component: Home },
      { path: "explore", Component: Explore },
      { path: "notifications", Component: Notifications },
      { path: "profile", Component: Profile },
      { path: "messages", Component: Messages },
      { path: "messages/:chatId", Component: Chat },
      { path: "create", Component: CreatePost },
      { path: "post/:postId", Component: PostDetail },
      { path: "user/:username", Component: UserProfile },
      { path: "edit-profile", Component: EditProfile },
      { path: "settings", Component: Settings },
      { path: "change-password", Component: ChangePassword },
      { path: "blocked-accounts", Component: BlockedAccounts },
      { path: "who-can-see", Component: WhoCanSee },
      { path: "download-data", Component: DownloadData },
      { path: "report-problem", Component: ReportProblem },
      { path: "app-language", Component: AppLanguage },
      { path: "inbox-privacy", Component: InboxPrivacy },
    ],
  },

  // ── Catch-all → welcome ───────────────────────────────────────────────
  { path: "*", element: <Navigate to="/welcome" replace /> },
]);
