import { DriverItem } from "./DriverItems"
export function TopDrivers() {
  return (
    <div className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition-shadow duration-300">
      <h2 className="text-lg font-semibold text-blue-800 mb-3">Top Performing Drivers</h2>
      <p className="text-sm text-blue-600 mb-4">Drivers with most successful deliveries</p>
      
      <div className="space-y-3">
        <DriverItem 
          name="Mike Johnson" 
          deliveries={50} 
        />
        <DriverItem 
          name="Lisa Chen" 
          deliveries={45} 
        />
        <DriverItem 
          name="David Kim" 
          deliveries={40} 
        />
      </div>
    </div>
  );
}
export default TopDrivers;