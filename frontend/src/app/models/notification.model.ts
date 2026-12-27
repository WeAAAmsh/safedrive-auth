export interface Notification {
  id: number;
  title: string;
  message: string;
  link: string | null;
  isRead: boolean;
  createdAt: string;
}
// شكل الاشعار يلي بده يجي من backend
// يعني (ANGULAR)
// لازم يعرف شكل البيانات يلي لازم ترجع من
// (API)
