import { courseIds } from '../../../utils/staticParams';

export function generateStaticParams() {
  return courseIds.map(id => ({ id }));
}

export const dynamicParams = false; // 仅生成在构建时定义的路径