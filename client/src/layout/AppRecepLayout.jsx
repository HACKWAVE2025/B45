// import React from 'react'
import { Outlet } from "react-router-dom";
import RecepHeader from "../components/RecepFooter";
import RecepFooter from "../components/RecepHeader";

const AppRecepLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <RecepHeader />
      <main className="flex-grow">
        <Outlet />
      </main>
      <RecepFooter />
    </div>
  );
};

export default AppRecepLayout;
