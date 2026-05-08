import { redirect } from 'next/navigation';

export default function CustomerPage() {
  // This instantly redirects users to the real Home page
  redirect('/customer/home');
}