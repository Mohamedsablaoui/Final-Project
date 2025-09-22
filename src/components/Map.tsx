export function Map() {
  return (
    <div className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition-shadow duration-300">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-blue-800">Live Delivery Map</h2>
      </div>
      <div className="bg-blue-50 h-64 rounded-lg flex items-center justify-center border border-blue-100">
        <p className="text-blue-500">Interactive map view</p>
      </div>
      <p className="text-sm text-blue-600 mt-3">Real-time overview of active deliveries</p>
    </div>
  );
}
export default Map;