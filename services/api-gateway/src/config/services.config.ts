export default () => ({
  services: {
    auth: process.env.AUTH_SERVICE_URL,
    employees: process.env.EMPLOYEE_SERVICE_URL,
    inventory: process.env.INVENTORY_SERVICE_URL,
    orders: process.env.ORDER_SERVICE_URL,
    pricing: process.env.PRICING_SERVICE_URL,
    realtime: process.env.REALTIME_SERVICE_URL,
    notifications: process.env.NOTIFICATION_SERVICE_URL,
  },
});
