import { Metadata } from 'next';
import { artworkIds } from '../../../utils/staticParams';

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  return {
    title: `作品展示 ${params.id}`,
    description: '欣赏精美的非遗作品展示',
  };
}