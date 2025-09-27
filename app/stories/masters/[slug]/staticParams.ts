import { masterSlugs } from '../../../utils/staticParams';

export function generateStaticParams() {
  return masterSlugs.map(slug => ({ slug }));
}

export const dynamicParams = false; // 仅生成在构建时定义的路径