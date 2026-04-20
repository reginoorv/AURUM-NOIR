import { Metadata } from 'next';
import BespokeClient from './BespokeClient';

export const metadata: Metadata = {
  title: 'Bespoke Service — AURUM NOIR',
  description: 'Wujudkan perhiasan impian Anda. Layanan custom order dari pengrajin terbaik.',
};

export default function BespokePage() {
  return <BespokeClient />;
}
