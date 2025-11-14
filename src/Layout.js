import { Outlet, useLocation } from 'react-router-dom';
import Header from './components/Header';
import ScrollTop from './components/ScrollTop';
import Script from './components/Script';
import SideBar from './components/SideBar';

const Layout = () => {
    const location = useLocation();
    const isLoginPage = location.pathname.startsWith('/login');

    if (isLoginPage) {
        return (
            <>
                <Outlet />
                <ScrollTop />
                <Script />
            </>
        );
    }

    return (
        <>
            <div className="dashboard_page-box">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-xl-2 col-lg-3 col-md-4 sidebar-col" id="sidebar">
                            <SideBar />
                        </div>
                        <div className="col-xl-10 col-lg-9 col-md-8 page-col" id="page-content">
                            <div className="dashbord-right-box">
                                <Header />
                                <Outlet />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <ScrollTop />
            <Script />
        </>
    );
};

export default Layout;
