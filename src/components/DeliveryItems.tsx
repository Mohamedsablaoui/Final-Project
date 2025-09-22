import { HiShoppingBag } from 'react-icons/hi';
type DeliveryItemProps = {
  orderId: string;
  address: string;
  time: string;
};

export function DeliveryItem({ orderId, address, time }: DeliveryItemProps) {
return (
    <div className="flex items-center p-4 border border-blue-100 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 bg-white">
    <div className="p-2 bg-blue-100 rounded-lg mr-3">
        <HiShoppingBag className="text-blue-600" size={20} />
    </div>
    <div className="flex-1">
        <p className="font-medium text-blue-800">Order {orderId} to {address}</p>
        <p className="text-sm text-blue-500">Scheduled: {time}</p>
    </div>
    </div>
);
};
export default DeliveryItem;