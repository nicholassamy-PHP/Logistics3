import { useState } from 'react';
import { Card } from '../components/shared/Card';
import { trucks, drivers, trips, complianceItems } from '../data/logisticsData';
import { clients } from '../data/crmData';
import {
  Bell, AlertTriangle, Shield, Truck, Clock, Users, DollarSign,
  CheckCircle, ChevronRight,
} from 'lucide-react';

type NotificationType = 'critical' | 'warning' | 'info' | 'success';
type NotificationCategory = 'compliance' | 'fleet' | 'driver' | 'finance' | 'crm' | 'maintenance';

interface Notification {
  id: string;
  type: NotificationType;
  category: NotificationCategory;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionLabel?: string;
  relatedEntity?: string;
}

// Generate notifications from real data
function generateNotifications(): Notification[] {
  const notifications: Notification[] = [];

  // Compliance alerts
  const expiringCompliance = complianceItems.filter(c => c.status === 'expiring-soon' || c.status === 'expired');
  expiringCompliance.slice(0, 5).forEach((item, i) => {
    notifications.push({
      id: `notif-comp-${i}`,
      type: item.status === 'expired' ? 'critical' : 'warning',
      category: 'compliance',
      title: item.status === 'expired' ? `EXPIRED: ${item.name}` : `Expiring Soon: ${item.name}`,
      message: `${item.name} for ${item.entity} (${item.entityId}) ${item.status === 'expired' ? 'has expired' : `expires in ${item.daysUntilExpiry} days`}. ${item.renewalCost ? `Renewal cost: $${item.renewalCost}` : ''}`,
      timestamp: '2026-02-27T10:00:00Z',
      read: false,
      actionLabel: 'Review',
      relatedEntity: item.entityId,
    });
  });

  // Fleet alerts
  const lowFuelTrucks = trucks.filter(t => t.fuelLevel < 20);
  lowFuelTrucks.forEach((truck, i) => {
    notifications.push({
      id: `notif-fuel-${i}`,
      type: 'critical',
      category: 'fleet',
      title: `Low Fuel: ${truck.unitNumber}`,
      message: `${truck.unitNumber} (${truck.type}) is at ${truck.fuelLevel}% fuel near ${truck.currentCity}. Nearest fuel stop recommended.`,
      timestamp: '2026-02-27T14:30:00Z',
      read: false,
      actionLabel: 'Locate Fuel',
      relatedEntity: truck.id,
    });
  });

  const borderTrucks = trucks.filter(t => t.status === 'at-border');
  borderTrucks.forEach((truck, i) => {
    notifications.push({
      id: `notif-border-${i}`,
      type: 'warning',
      category: 'fleet',
      title: `At Border: ${truck.unitNumber}`,
      message: `${truck.unitNumber} is waiting at border crossing near ${truck.currentCity}. Monitor for extended delays.`,
      timestamp: '2026-02-27T13:15:00Z',
      read: true,
      actionLabel: 'View Details',
      relatedEntity: truck.id,
    });
  });

  // Driver alerts
  const breakRequired = drivers.filter(d => d.hoursOfService.breakRequired);
  breakRequired.forEach((driver, i) => {
    notifications.push({
      id: `notif-hos-${i}`,
      type: 'critical',
      category: 'driver',
      title: `HOS Break Required: ${driver.firstName} ${driver.lastName}`,
      message: `${driver.firstName} ${driver.lastName} requires a 30-minute break. Driving hours remaining: ${driver.hoursOfService.drivingHoursRemaining}h.`,
      timestamp: '2026-02-27T14:00:00Z',
      read: false,
      actionLabel: 'Contact Driver',
      relatedEntity: driver.id,
    });
  });

  const lowHOS = drivers.filter(d => d.hoursOfService.drivingHoursRemaining < 3 && !d.hoursOfService.breakRequired);
  lowHOS.forEach((driver, i) => {
    notifications.push({
      id: `notif-hos-low-${i}`,
      type: 'warning',
      category: 'driver',
      title: `Low Driving Hours: ${driver.firstName} ${driver.lastName}`,
      message: `${driver.firstName} ${driver.lastName} has only ${driver.hoursOfService.drivingHoursRemaining}h of driving time remaining today.`,
      timestamp: '2026-02-27T12:30:00Z',
      read: true,
      relatedEntity: driver.id,
    });
  });

  // Trip alerts
  const delayedTrips = trips.filter(t => t.status === 'at-border' || t.status === 'delayed');
  delayedTrips.forEach((trip, i) => {
    notifications.push({
      id: `notif-trip-${i}`,
      type: trip.status === 'delayed' ? 'critical' : 'warning',
      category: 'fleet',
      title: `Trip ${trip.status === 'delayed' ? 'Delayed' : 'At Border'}: ${trip.tripNumber}`,
      message: `${trip.tripNumber} (${trip.route}) is ${trip.status === 'delayed' ? 'experiencing delays' : 'at border crossing'}. ${trip.cargo.hazmatClass ? 'Hazmat inspection may be required.' : ''}`,
      timestamp: '2026-02-27T11:45:00Z',
      read: false,
      actionLabel: 'Track Trip',
      relatedEntity: trip.id,
    });
  });

  // Maintenance alerts
  const maintenanceDue = trucks.filter(t => {
    const nextDate = new Date(t.nextMaintenanceDate);
    const diffDays = Math.ceil((nextDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    return diffDays < 14;
  });
  maintenanceDue.forEach((truck, i) => {
    notifications.push({
      id: `notif-maint-${i}`,
      type: 'info',
      category: 'maintenance',
      title: `Maintenance Due: ${truck.unitNumber}`,
      message: `${truck.unitNumber} (${truck.make} ${truck.model}) has scheduled maintenance on ${truck.nextMaintenanceDate}. Current mileage: ${truck.mileage.toLocaleString()}.`,
      timestamp: '2026-02-27T09:00:00Z',
      read: true,
      actionLabel: 'Schedule',
      relatedEntity: truck.id,
    });
  });

  // Finance alerts
  const highValueClients = clients.filter(c => c.status === 'active' && c.healthScore < 85);
  highValueClients.forEach((client, i) => {
    notifications.push({
      id: `notif-crm-${i}`,
      type: 'warning',
      category: 'crm',
      title: `Client Health Alert: ${client.companyName}`,
      message: `${client.companyName} health score is ${client.healthScore}. Review account activity and engagement.`,
      timestamp: '2026-02-27T08:00:00Z',
      read: true,
      actionLabel: 'View Client',
      relatedEntity: client.id,
    });
  });

  // Revenue milestones
  notifications.push({
    id: 'notif-revenue-1',
    type: 'success',
    category: 'finance',
    title: 'Revenue Milestone: $285K MTD',
    message: 'Monthly revenue has exceeded budget target of $280K. Current MTD: $285,400 (+$5,400 favorable).',
    timestamp: '2026-02-27T07:00:00Z',
    read: true,
  });

  notifications.push({
    id: 'notif-safety-1',
    type: 'success',
    category: 'driver',
    title: 'Fleet Safety Score: 94',
    message: 'Fleet-wide safety score has improved to 94 this month, up from 91 last month. Zero incidents this period.',
    timestamp: '2026-02-26T16:00:00Z',
    read: true,
  });

  // Sort by timestamp descending, unread first
  return notifications.sort((a, b) => {
    if (a.read !== b.read) return a.read ? 1 : -1;
    return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
  });
}

const typeConfig: Record<NotificationType, { icon: React.ReactNode; bg: string; text: string; border: string }> = {
  critical: { icon: <AlertTriangle size={16} />, bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/30' },
  warning: { icon: <AlertTriangle size={16} />, bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/30' },
  info: { icon: <Bell size={16} />, bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/30' },
  success: { icon: <CheckCircle size={16} />, bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/30' },
};

const categoryIcons: Record<NotificationCategory, React.ReactNode> = {
  compliance: <Shield size={14} />,
  fleet: <Truck size={14} />,
  driver: <Users size={14} />,
  finance: <DollarSign size={14} />,
  crm: <Users size={14} />,
  maintenance: <Clock size={14} />,
};

export function NotificationsCenter() {
  const [notifications, setNotifications] = useState(generateNotifications);
  const [typeFilter, setTypeFilter] = useState<NotificationType | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<NotificationCategory | 'all'>('all');

  const filtered = notifications.filter(n => {
    if (typeFilter !== 'all' && n.type !== typeFilter) return false;
    if (categoryFilter !== 'all' && n.category !== categoryFilter) return false;
    return true;
  });

  const unreadCount = notifications.filter(n => !n.read).length;
  const criticalCount = notifications.filter(n => n.type === 'critical' && !n.read).length;
  const warningCount = notifications.filter(n => n.type === 'warning' && !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const categoryCounts = {
    compliance: notifications.filter(n => n.category === 'compliance').length,
    fleet: notifications.filter(n => n.category === 'fleet').length,
    driver: notifications.filter(n => n.category === 'driver').length,
    finance: notifications.filter(n => n.category === 'finance').length,
    crm: notifications.filter(n => n.category === 'crm').length,
    maintenance: notifications.filter(n => n.category === 'maintenance').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Notifications Center</h1>
          <p className="text-sm text-gray-400 mt-1">System-wide alerts, compliance warnings, and operational updates</p>
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllAsRead} className="px-4 py-2 bg-[#1a2235] border border-[#2a3654] text-gray-300 rounded-lg text-[12px] font-medium hover:bg-[#1f2a42] transition-colors">
            Mark All as Read ({unreadCount})
          </button>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-red-500/10"><AlertTriangle size={18} className="text-red-400" /></div>
            <div>
              <p className="text-xl font-bold text-white">{criticalCount}</p>
              <p className="text-[10px] text-gray-400">Critical Alerts</p>
            </div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-amber-500/10"><AlertTriangle size={18} className="text-amber-400" /></div>
            <div>
              <p className="text-xl font-bold text-white">{warningCount}</p>
              <p className="text-[10px] text-gray-400">Warnings</p>
            </div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-500/10"><Bell size={18} className="text-blue-400" /></div>
            <div>
              <p className="text-xl font-bold text-white">{unreadCount}</p>
              <p className="text-[10px] text-gray-400">Unread</p>
            </div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-500/10"><CheckCircle size={18} className="text-emerald-400" /></div>
            <div>
              <p className="text-xl font-bold text-white">{notifications.length}</p>
              <p className="text-[10px] text-gray-400">Total Notifications</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Category Sidebar */}
        <div className="space-y-4">
          <Card title="Categories">
            <div className="space-y-1">
              <button
                onClick={() => setCategoryFilter('all')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-[12px] transition-colors ${
                  categoryFilter === 'all' ? 'bg-blue-500/15 text-blue-400' : 'text-gray-400 hover:bg-[#111827] hover:text-white'
                }`}
              >
                <span>All Categories</span>
                <span className="text-gray-500">{notifications.length}</span>
              </button>
              {(Object.entries(categoryCounts) as [NotificationCategory, number][]).map(([cat, count]) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-[12px] transition-colors ${
                    categoryFilter === cat ? 'bg-blue-500/15 text-blue-400' : 'text-gray-400 hover:bg-[#111827] hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {categoryIcons[cat]}
                    <span className="capitalize">{cat}</span>
                  </div>
                  <span className="text-gray-500">{count}</span>
                </button>
              ))}
            </div>
          </Card>

          <Card title="Filter by Type">
            <div className="space-y-1">
              {(['all', 'critical', 'warning', 'info', 'success'] as const).map(type => (
                <button
                  key={type}
                  onClick={() => setTypeFilter(type)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-[12px] transition-colors ${
                    typeFilter === type ? 'bg-blue-500/15 text-blue-400' : 'text-gray-400 hover:bg-[#111827] hover:text-white'
                  }`}
                >
                  <span className="capitalize">{type}</span>
                  <span className="text-gray-500">
                    {type === 'all' ? notifications.length : notifications.filter(n => n.type === type).length}
                  </span>
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* Notification List */}
        <div className="lg:col-span-3 space-y-2">
          {filtered.length === 0 ? (
            <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-8 text-center">
              <Bell size={32} className="text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400 text-[13px]">No notifications match your filters</p>
            </div>
          ) : (
            filtered.map(notification => {
              const config = typeConfig[notification.type];
              return (
                <div
                  key={notification.id}
                  onClick={() => markAsRead(notification.id)}
                  className={`bg-[#1a2235] border rounded-xl p-4 cursor-pointer transition-all hover:bg-[#1f2a42] ${
                    !notification.read ? `${config.border} border-l-2` : 'border-[#2a3654]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg shrink-0 ${config.bg} ${config.text}`}>
                      {config.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className={`text-[13px] font-semibold ${!notification.read ? 'text-white' : 'text-gray-300'}`}>
                          {notification.title}
                        </h4>
                        {!notification.read && (
                          <span className="w-2 h-2 rounded-full bg-blue-400 shrink-0" />
                        )}
                      </div>
                      <p className="text-[11px] text-gray-400 mb-2">{notification.message}</p>
                      <div className="flex items-center gap-3 text-[10px]">
                        <span className="text-gray-500">
                          {new Date(notification.timestamp).toLocaleString()}
                        </span>
                        <span className={`px-2 py-0.5 rounded-full capitalize ${config.bg} ${config.text}`}>
                          {notification.category}
                        </span>
                      </div>
                    </div>
                    {notification.actionLabel && (
                      <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#111827] border border-[#2a3654] text-[11px] text-gray-300 hover:text-white hover:bg-[#2a3654] transition-colors shrink-0">
                        {notification.actionLabel} <ChevronRight size={12} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
