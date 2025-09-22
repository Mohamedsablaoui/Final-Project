import { StatCard } from './StatCard';
import { DeliveryItem } from './DeliveryItems';
import { TopDrivers } from './TopDriverss';
import { Chart } from './chart';
import { Map } from './Map';
import { HiShoppingBag, HiTruck, HiCheckCircle, HiClock} from 'react-icons/hi';

export function DashboardContent() {
  return (
    <div className="p-6 space-y-8 bg-blue-50/30">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard 
          title="Total Orders" 
          value="1,234" 
          icon={<HiShoppingBag className="text-blue-600" size={24} />} 
          change="+12% from last month"
          changePositive={true}
        />
        <StatCard 
          title="In Transit" 
          value="89" 
          icon={<HiTruck className="text-amber-500" size={24} />} 
          subtitle="Active deliveries"
        />
        <StatCard 
          title="Delivered" 
          value="1,145" 
          icon={<HiCheckCircle className="text-green-500" size={24} />} 
          subtitle="98.2% success rate"
        />
        <StatCard 
          title="Pending" 
          value="23" 
          icon={<HiClock className="text-amber-500" size={24} />} 
          subtitle="Awaiting pickup"
        />
      </div>
      
      {/* Map and Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Map Placeholder */}
        <Map/>
        {/* Chart Placeholder */}
        <Chart/>
      </div>
      
      {/* Upcoming Deliveries and Top Drivers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Deliveries */}
        <div className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition-shadow duration-300">
          <h2 className="text-lg font-semibold text-blue-800 mb-3">Upcoming Deliveries</h2>
          <p className="text-sm text-blue-600 mb-4">Deliveries scheduled for today</p>
          
          <div className="space-y-3">
            <DeliveryItem 
              orderId="DEL004" 
              address="789 Elm St" 
              time="1:00 PM - 2:00 PM" 
            />
            <DeliveryItem 
              orderId="DEL005" 
              address="101 Maple Ave" 
              time="3:00 PM - 4:00 PM" 
            />
          </div>
        </div>
        
        {/* Top Drivers */}
        <TopDrivers/>
      </div>
    </div>
  );
};
export default DashboardContent;