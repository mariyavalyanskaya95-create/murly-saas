import { permanentRedirect } from 'next/navigation';

// /shop без товару: усі матеріали для друку зібрані на сторінці тарифів
export default function ShopIndex() { permanentRedirect('/pricing#mini'); }
