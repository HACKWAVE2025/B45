// import React from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import AppLayout from "./layout/AppLayout";
import AppRecepLayout from "./layout/AppRecepLayout";
import ProtectedRoute from "./components/ProtectedRoute";


// Landing/Auth Pages
import MainPage from "./Pages/MainPage";
import AssistantSignin from "./pages/assistant/AssistantSignin";
import AssistantSignup from "./pages/assistant/AssistantSignup";
import ReceptionistSignup from "./Pages/receptionist/ReceptionistSignup";
import ReceptionistSignin from "./Pages/receptionist/ReceptionistSignin";

// assistant Pages
import AssistantListPage from "./pages/assistant/AssistantListPage";
import AssistantPage from "./pages/assistant/AssistantPage";

// receptionist Pages
// import Logout from "./Pages/Logout";
import ReceptionistList from "./pages/receptionist/ReceptionistList";

const routes = createBrowserRouter(
  createRoutesFromElements(
    <Route>
      {/* Public Routes */}
      <Route path="/" element={<MainPage />} />
      <Route path="/assistantsignup" element={<AssistantSignup />} />
      <Route path="/assistantsignin" element={<AssistantSignin />} />
      <Route path="/receptionistsignin" element={<ReceptionistSignup />} />
      <Route path="/receptionistsignup" element={<ReceptionistSignin />} />

      {/* Admin Protected Routes */}
      <Route
        path="/assistant"
        element={
          <ProtectedRoute allowedRole="assistant">
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AssistantPage />} />
        <Route path="/assistantlistpage" element={<AssistantListPage />} />
      </Route>

      {/* User Protected Routes */}
      <Route
        path="/receptionist"
        element={
          <ProtectedRoute allowedRole="user">
            <AppRecepLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<ReceptionistList />} />
      </Route>

      {/* Logout Route */}
      {/* <Route path="/logout" element={<Logout />} /> */}
    </Route>
  )
);

const App = () => {
  return (
      <RouterProvider router={routes} />

  );
};

export default App;
