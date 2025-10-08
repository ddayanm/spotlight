import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import Layout from "./layout/Layout";
// import AuthContext from "./context/AuthContext.tsx";
createRoot(document.getElementById("root")!).render(
  // <AuthContext>
  <BrowserRouter>
    <Layout>
      <App />
    </Layout>
  </BrowserRouter>
  // </AuthContext>
);
