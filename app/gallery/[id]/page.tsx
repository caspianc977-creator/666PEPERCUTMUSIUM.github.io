
import ArtworkDetail from './ArtworkDetail';

// Static paths are now managed in /app/utils/staticParams.ts

export default function ArtworkPage({ params }: { params: { id: string } }) {
  return <ArtworkDetail artworkId={params.id} />;
}
