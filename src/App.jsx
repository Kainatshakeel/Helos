import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Button, ConfigProvider } from "antd";
// import AppLayout from "./layout/Layout";
import router from "./routes/routes";
import { RouterProvider } from "react-router-dom";

function App() {
  return (
    <>
      <ConfigProvider
        theme={{
          token: {
           
            // Seed Token
            colorPrimary: '#00b96b',
            borderRadius: 20,
            // Alias Token
            colorBgContainer: '#f6ffed',
          },
          components: {
            Card: {
              colorPrimary: 'red',
              colorBgContainer: 'linear-gradient(to bottom, rgba(6, 11, 38, 0.74), rgba(26, 31, 55, 0.5));',
            
            
              cardHead: {
                borderBottom: 0, // Remove bottom border of card header
              },
              colorSplit: 'transparent', // Ensure no border color
            },
            Input: {
              colorPrimary: '#eb2f96',
              
            },
          },
        }}
      >  </ConfigProvider>
        {/* <AppLayout> */}
        <RouterProvider router={router} />
        {/* </AppLayout> */}
       
    </>
  );
}

export default App;
