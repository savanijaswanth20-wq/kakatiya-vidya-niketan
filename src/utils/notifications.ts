export interface ParentNotification {
  id: string;
  studentAdmissionNo: string;
  type: 'Email' | 'WhatsApp' | 'SMS';
  title: string;
  content: string;
  date: string;
  timestamp: string;
  read: boolean;
}

export function pushRealtimeNotification(notification: {
  studentAdmissionNo: string;
  type: 'Email' | 'WhatsApp' | 'SMS';
  title: string;
  content: string;
}) {
  try {
    const current = localStorage.getItem('kvnRealtimeNotifications');
    const list: ParentNotification[] = current ? JSON.parse(current) : [];
    
    const newNotif: ParentNotification = {
      id: 'NOTIF-' + Math.floor(Math.random() * 90000 + 10000),
      studentAdmissionNo: notification.studentAdmissionNo,
      type: notification.type,
      title: notification.title,
      content: notification.content,
      date: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false,
    };
    
    localStorage.setItem('kvnRealtimeNotifications', JSON.stringify([newNotif, ...list]));
    window.dispatchEvent(new Event('kvnParentNotificationsUpdated'));
  } catch (err) {
    console.error('Failed to push realtime notification:', err);
  }
}
