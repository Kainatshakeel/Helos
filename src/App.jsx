
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";


// import AppLayout from "./layout/Layout";

import router from "./routes/routes";

import { RouterProvider } from "react-router-dom";
function App() {
  return (
    <>
      {/* <AppLayout> */}
      <RouterProvider router={router} />
      {/* </AppLayout> */}
    </>
  );
}

export default App;
