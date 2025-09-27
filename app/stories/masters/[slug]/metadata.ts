import { Metadata } from 'next';
import { masterSlugs } from '../../../utils/staticParams';

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  return {
    title: `大师故事 - ${params.slug}`,
    description: '探索非遗传承人的精彩故事',
  };
}