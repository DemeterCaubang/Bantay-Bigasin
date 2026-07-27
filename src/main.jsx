import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider} from "react-router-dom";
import App from './App.jsx'
import Business from './frontend/pages/Business.jsx'
import Consumer from './frontend/pages/Consumer.jsx'
import TimeSeries from './frontend/pages/TimeSeries.jsx';
import Factors from './frontend/pages/Factors.jsx';
import Optimized from './frontend/pages/Optimized.jsx';
import NoPage from './frontend/pages/NoPage.jsx';

const router = createBrowserRouter([
  {path:"/", element: <App /> },
  {path:"/Business", element: <Business /> },
  {path:"/Consumer", element: <Consumer /> },
  {path:"/TimeSeries", element: <TimeSeries /> },
  {path:"/Factors", element: <Factors /> },
  {path:"/Optimized", element: <Optimized /> },
  {path:"*", element: <NoPage /> },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
