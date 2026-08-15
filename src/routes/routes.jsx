/* eslint-disable react-refresh/only-export-components */
import { lazy, Suspense } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import MainLayout from '../components/layouts/MainLayout'
import Loader from '../components/common/Loader'

// استيراد الصفحات
const Home = lazy(() => import('../pages/Home/Home'))
const Kitchens = lazy(() => import('../pages/Kitchens/Kitchens'))  // ← استيراد صفحة المطابخ
const Menu = lazy(() => import('../pages/Menu/Menu'))
const Cart = lazy(() => import('../pages/Cart/Cart'))
const Checkout = lazy(() => import('../pages/Checkout/Checkout'))
const OrderTracking = lazy(() => import('../pages/OrderTracking/OrderTracking'))
const DashboardAdmin = lazy(() => import('../pages/DashboardAdmin/DashboardAdmin'))
const DashboardChef = lazy(() => import('../pages/DashboardChef/DashboardChef'))
const DashboardUser = lazy(() => import('../pages/DashboardUser/DashboardUser'))

const withSuspense = (Component) => (
  <Suspense fallback={<Loader />}>
    <Component />
  </Suspense>
)

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: withSuspense(Home) },
      { path: 'kitchens', element: withSuspense(Kitchens) },  // ← إضافة الرابط
      { path: 'menu', element: withSuspense(Menu) },
      { path: 'cart', element: withSuspense(Cart) },
      { path: 'checkout', element: withSuspense(Checkout) },
      { path: 'tracking/:orderId', element: withSuspense(OrderTracking) },
    ],
  },
  { path: '/admin', element: withSuspense(DashboardAdmin) },
  { path: '/chef', element: withSuspense(DashboardChef) },
  { path: '/user', element: withSuspense(DashboardUser) },
])

export default router