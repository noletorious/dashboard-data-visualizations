import { createBrowserRouter } from 'react-router-dom'
import { industries } from '@/industries/registry'
import { NotFound, RouteError } from './ErrorPages'
import { Home } from './Home'
import { Layout } from './Layout'
import { SampleDashboard } from './SampleDashboard'

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        errorElement: <RouteError />,
        children: [
          { index: true, element: <Home /> },
          ...industries.map((industry) => ({
            path: industry.id,
            element: industry.Dashboard ? <industry.Dashboard /> : <SampleDashboard key={industry.id} industry={industry} />,
          })),
          { path: '*', element: <NotFound /> },
        ],
      },
    ],
  },
])
