import ReactDOM from 'react-dom/client'
import Router from './router'
import { BrowserRouter } from 'react-router-dom'
import '../css/app.css'
import TopNav from './components/Nav/TopNav'
import SideNav from './components/Nav/SideNav'
import { useState } from 'react'
import FAB from './components/Button/FAB'


function App() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="bg-background font-body text-on-surface antialiased">
            <TopNav setIsOpen={setIsOpen} />
            <SideNav isOpen={isOpen} setIsOpen={setIsOpen} />

            <main className="lg:pl-64 pt-16 min-h-screen">
                <div className="p-8 md:p-12 mx-auto space-y-12 bg-[#f7f9fb] content-wrapper">
                    <BrowserRouter>
                        <Router />
                    </BrowserRouter>
                </div>
            </main>
            <FAB />
        </div>
        
    )
}

ReactDOM.createRoot(document.getElementById('app')).render(<App />)