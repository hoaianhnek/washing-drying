import { Routes, Route } from 'react-router-dom'
import NotFound from './pages/NotFound'
import Dashboard from './pages/Dashboard'
import Customers from './pages/Customer/Customers'
import CustomerForm from './pages/Customer/CustomerForm'
import Services from './pages/Service/Services'
import Orders from './pages/Orders/Orders'

export default function Router() {
    return (
        <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/customers/:id" element={<CustomerForm />} />
            <Route path="/services" element={<Services />} />

            {/* 👇 route 404 */}
            <Route path="*" element={<NotFound />} />
        </Routes>
    )
}