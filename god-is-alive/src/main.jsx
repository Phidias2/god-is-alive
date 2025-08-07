import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import router from './router.jsx';
import { QueryProvider } from './providers/QueryProvider.js'
import {
  RouterProvider,
} from "react-router-dom";
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryProvider>
    <RouterProvider router={router} />
    </QueryProvider>
  </StrictMode>,
)
