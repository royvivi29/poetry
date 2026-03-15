import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from '../components/layout/Layout'
import LoadingSpinner from '../components/common/LoadingSpinner'

const Home = lazy(() => import('../pages/Home'))
const Explore = lazy(() => import('../pages/Explore'))
const PostDetails = lazy(() => import('../pages/PostDetails'))
const CreatePost = lazy(() => import('../pages/CreatePost'))
const EditPost = lazy(() => import('../pages/EditPost'))
const Profile = lazy(() => import('../pages/Profile'))
const Login = lazy(() => import('../pages/Login'))
const Register = lazy(() => import('../pages/Register'))
const NotFound = lazy(() => import('../pages/NotFound'))
const EditProfile = lazy(() => import('../pages/EditProfile'))

export default function AppRoutes() {
  return (
    <Suspense fallback={<LoadingSpinner message="Loading..." />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/post/:id" element={<PostDetails />} />
          <Route path="/post/:id/edit" element={<EditPost />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/profile/:username" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile/:username/edit" element={<EditProfile />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}