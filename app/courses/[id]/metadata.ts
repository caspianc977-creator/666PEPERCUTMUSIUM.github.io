import { Metadata } from 'next';
import { courseIds } from '../../../utils/staticParams';

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  return {
    title: `课程 ${params.id} - 传承计划`,
    description: '探索传统文化课程，开启你的学习之旅',
  };
}