import { redirect } from 'next/navigation';

export default function RootPage() {
  // Middleware handles auth — this just redirects to the dashboard
  redirect('/dashboard');
}
