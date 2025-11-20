import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Login } from './pages/Login.jsx'
import { Signup } from './pages/Signup.jsx'
import Layout from './layouts/Layout.jsx'
import ListPage from './pages/ListPage.jsx'
import AuthValidation from './middleware/AuthValidation.jsx'
import PostForm from './pages/PostForm.jsx'

function App() {
  return (
    
      <BrowserRouter>
        <Routes>
          
          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />


          {/* Protected routes */}
          <Route 
            path="/" 
            element={
              <AuthValidation>
                <Layout />
              </AuthValidation>
            }
          >
            <Route index element={<ListPage />} /> 
            
          </Route>
          <Route path='/postform' element={<PostForm/>}/>

        </Routes>
      </BrowserRouter>
    
  )
}

export default App
