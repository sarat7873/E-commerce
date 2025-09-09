// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx';
// import ShopContextProvider from './Context/ShopContext.jsx';


// createRoot(document.getElementById('root')).render(
//  // <StrictMode>
//   <ShopContextProvider>
//   <App />
//   </ShopContextProvider>

// //</StrictMode>,
// )



import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import ShopContextProvider from './Context/ShopContext.jsx';
import { AuthProvider } from "./Context/AuthContext.jsx";

createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <ShopContextProvider>
      <App />
    </ShopContextProvider>
  </AuthProvider>
);
