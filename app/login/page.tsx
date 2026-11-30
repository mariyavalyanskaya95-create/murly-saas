import { redirect } from 'next/navigation';

// Старе посилання з повідомлень учням: тепер один вхід, одразу на вкладці «За номером»
export default function LoginPage() {
  redirect('/sign-in?by=phone');
}
