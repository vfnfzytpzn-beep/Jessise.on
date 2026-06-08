import EditActivityContent from '@/components/EditActivityContent';

export function generateStaticParams() {
  return [
    { id: 'demo1' },
    { id: 'demo2' },
    { id: 'demo3' },
    { id: 'demo4' },
    { id: 'demo5' },
  ];
}

export default function EditActivityPage() {
  return <EditActivityContent />;
}
