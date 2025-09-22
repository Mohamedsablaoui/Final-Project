import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import NavItem from './SideBarItems';
import { HiHome, HiTruck, HiShoppingBag, HiCalendar, HiUserGroup, HiCog, HiInformationCircle, HiMenuAlt2, HiX } from 'react-icons/hi';

type SidebarProps = {
  isMobile?: boolean;
};

export function Sidebar({ isMobile = false }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(isMobile);
  const location = useLocation();
  const currentPath = location.pathname;

  const toggleSidebar = () => {
    setCollapsed(!collapsed);
  };
  // Add animation effect when toggling
  useEffect(() => {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
      sidebar.classList.add('sidebar-transition');
      setTimeout(() => {
        sidebar.classList.remove('sidebar-transition');
      }, 500);
    }
  }, [collapsed]);

  return (
    <div 
      id="sidebar"
      className={`bg-blue-50 text-blue-900 h-screen transition-all duration-500 ease-in-out ${collapsed ? 'w-16' : 'w-64'} flex flex-col shadow-lg`}
    >
      <div className="flex items-center justify-between p-4 border-b border-blue-200 bg-blue-100">
        {!collapsed && (
          <div className="flex items-center">
            <span className="font-bold text-xl text-blue-800">DeliveryPro</span>
          </div>
        )}
        <button 
          onClick={toggleSidebar} 
          className="p-2 rounded-full hover:bg-blue-200 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-300"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <HiMenuAlt2 size={20} className="text-blue-700" /> : <HiX size={20} className="text-blue-700" />}
        </button>
      </div>

      <div className="flex-1 py-4">
        <nav>
          <ul className="space-y-2 px-2">
            <NavItem 
              icon={<HiHome size={20} />} 
              label="Dashboard" 
              active={currentPath === '/' || currentPath === '/dashboard'} 
              collapsed={collapsed} 
              to="/dashboard" 
            />
            <NavItem 
              icon={<HiTruck size={20} />} 
              label="Tracking" 
              active={currentPath === '/tracking'} 
              collapsed={collapsed} 
              to="/tracking" 
            />
            <NavItem 
              icon={<HiShoppingBag size={20} />} 
              label="Orders" 
              active={currentPath === '/orders'} 
              collapsed={collapsed} 
              to="/orders" 
            />
            <NavItem 
              icon={<HiUserGroup size={20} />} 
              label="Deliveries" 
              active={currentPath === '/deliveries'} 
              collapsed={collapsed} 
              to="/deliveries" 
            />
            <NavItem 
              icon={<HiCalendar size={20} />} 
              label="Calendar" 
              active={currentPath === '/calendar'} 
              collapsed={collapsed} 
              to="/calendar" 
            />
            <NavItem 
              icon={<HiInformationCircle size={20} />} 
              label="About Us" 
              active={currentPath === '/about-us'} 
              collapsed={collapsed} 
              to="/about-us" 
            />
          </ul>
        </nav>
      </div>

      <div className="p-4 border-t border-blue-200">
        <NavItem 
          icon={<HiCog size={20} />} 
          label="Settings" 
          active={currentPath === '/settings'} 
          collapsed={collapsed} 
          to="/settings" 
        />
      </div>
    </div>
  );
};

export default Sidebar;