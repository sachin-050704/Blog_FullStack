import 'bootstrap/dist/css/bootstrap.min.css';
import { Route, Routes } from 'react-router-dom';
import Home from './components/Home/Home';
import AddBlog from './components/Add/AddBlog';
import BlogDetail from './components/Detail/BlogDetail';
import Review from './components/Review/Review';
import UpdateBlog from './components/Update/Update';
import Register from './components/SignUp/Register';
import Login from './components/SignUp/Login';
import PrivateRouting from './components/PrivateRouting/PrivateRouting';

function App() {

  return (
    <>
      <Routes>
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path='/' element={<PrivateRouting />}>
          <Route index element={<Home />} />
          <Route path='/home' element={<Home />} />
          <Route path='/add' element={<AddBlog />} />
          <Route path='/detail/:name' element={<BlogDetail />} />
          <Route path='/review/:id' element={<Review />} />
          <Route path='/update/:id' element={<UpdateBlog />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
