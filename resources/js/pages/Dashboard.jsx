import Metrics from '../components/Metrics/Metrics'
import Alerts from '../components/Alerts/Alerts'
import RecentOrders from '../components/Orders/RecentOrders'

export default function Dashboard() {
    return (
        <>
            <Metrics />
            <Alerts />
            <RecentOrders />
        </>   
    )
}