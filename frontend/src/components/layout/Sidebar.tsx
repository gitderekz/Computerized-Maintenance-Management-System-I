import { NavLink } from 'react-router-dom';
import { classNames } from '../../utils/helpers';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: '📊' },
  { name: 'Assets', href: '/assets', icon: '🏭' },
  { name: 'Work Orders', href: '/work-orders', icon: '🔧' },
  { name: 'Maintenance Requests', href: '/maintenance-requests', icon: '📋' },
  { name: 'Preventive Maintenance', href: '/preventive-schedules', icon: '📅' },
  { name: 'Inspections', href: '/inspections', icon: '🔍' },
  { name: 'Inventory', href: '/inventory', icon: '📦' },
  { name: 'Vendors', href: '/vendors', icon: '🏢' },
  { name: 'Purchase Orders', href: '/purchase-orders', icon: '🛒' },
  { name: 'Locations', href: '/locations', icon: '📍' },
  { name: 'People', href: '/people', icon: '👥' },
  { name: 'Reports', href: '/reports', icon: '📈' },
  { name: 'Notifications', href: '/notifications', icon: '🔔' },
  { name: 'Settings', href: '/settings', icon: '⚙️' },
];

export default function Sidebar() {
  return (
    <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-64 lg:flex-col">
      <div className="flex grow flex-col gap-y-5 overflow-y-auto border-r border-gray-200 bg-white px-6 pb-4">
        <div className="flex h-16 shrink-0 items-center">
          <h1 className="text-xl font-bold text-indigo-600">CMMS</h1>
        </div>
        <nav className="flex flex-1 flex-col">
          <ul role="list" className="flex flex-1 flex-col gap-y-2">
            {navigation.map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.href}
                  className={({ isActive }) =>
                    classNames(
                      isActive
                        ? 'bg-indigo-50 text-indigo-600'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-indigo-600',
                      'group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6'
                    )
                  }
                >
                  <span className="text-lg">{item.icon}</span>
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
