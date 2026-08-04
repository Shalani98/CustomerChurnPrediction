import { BrowserRouter, Routes, Route } from "react-router-dom";

import CustomerForm from "./components/CustomerForm";
import Analytics from "./components/Analytics.jsx";
import LandingPage  from "./components/LandingPage.jsx";


function App() {


  return (

    <BrowserRouter>


      <Routes>


        <Route
          path="/"
          element={<CustomerForm />}
        />


        <Route
          path="/analytics"
          element={<Analytics />}
        />

          <Route
          path="/landing"
          element={<LandingPage />}
        />


      </Routes>


    </BrowserRouter>

  );

}


export default App;