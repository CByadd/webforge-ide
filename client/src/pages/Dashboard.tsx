import { FC } from 'react'
import DashboardNavbar from '../layouts/DashboardNavbar'
import { Socket } from 'socket.io-client'
// import styles from '@/styles/Dashboard.module.css'

interface DashboardProps {
    socket: Socket;
}
const Dashboard: FC<DashboardProps> = ({ socket }) => {
    return (
        <div>
            <DashboardNavbar />
        </div>
    )
}

export default Dashboard