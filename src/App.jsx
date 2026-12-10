import { RouterProvider } from 'react-router-dom';
import route from './routes/route';
import { AuthProvider } from "./context/AuthContext";
import './index.css'
function App() {
  return (
      <AuthProvider>
        <RouterProvider router={route}/>
      </AuthProvider>
  );
}

export default App;