import { createBrowserRouter } from "react-router-dom";

import Auth from "../features/auth/Auth.tsx";
import PrivateLayout from "@/app/PrivateLayout.tsx";
import UserProfile from "@/features/user/pages/UserProfile.tsx";
import RLSituations from "@/features/progress/RLS.tsx";
import Words from "@/features/progress/Words.tsx";
import Grammar from "@/features/progress/Grammar.tsx";
import Plans from "@/features/plans/pages/Plans.tsx";
import DailyLearning from "@/features/learning/pages/DailyLearning.tsx";
import Mailbox from "@/features/social/pages/Mailbox.tsx";
import FreeReview from "@/features/learning/pages/Review.tsx";
import Config from "@/features/config/pages/Config.tsx";
import PublicLayout from "./PublicLayout.tsx";
import Contacts from "@/features/social/pages/Contacts.tsx";
import NotFound from "@/pages/NotFound.tsx";
import Home from "@/pages/Home.tsx";
import Feed from "@/features/social/pages/Feed.tsx";

export const router = createBrowserRouter([
  {
    element: <PrivateLayout />,
    children: [
      {
        /* Base */
      },
      { path: "/home", element: <Home /> },
      { path: "/user", element: <UserProfile /> },
      { path: "/plans", element: <Plans /> },
      { path: "/config", element: <Config /> },
      { path: "*", element: <NotFound /> },

      {
        /* Social Media */
      },
      { path: "/mailbox", element: <Mailbox /> },
      { path: "/contacts", element: <Contacts /> },

      {
        /* Learning */
      },
      { path: "/daily-learning", element: <DailyLearning /> },
      { path: "/free-review", element: <FreeReview /> },
      { path: "/real-life-situations", element: <RLSituations /> },
      { path: "/words", element: <Words /> },
      { path: "/grammar", element: <Grammar /> },
    ],
  },

  {
    // Pages without Layout.
    element: <PublicLayout />,
    children: [
      { path: "/", element: <Auth></Auth> },
      { path: "/feed", element: <Feed /> },

    ],
  },
]);
