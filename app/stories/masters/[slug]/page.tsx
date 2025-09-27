
import Header from '../../../../components/Header';
import Footer from '../../../../components/Footer';
import MasterDetail from './MasterDetail';

// Static paths are now managed in /app/utils/staticParams.ts

export default function MasterPage({ params }: { params: { slug: string } }) {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <MasterDetail masterSlug={params.slug} />
      </main>
      <Footer />
    </div>
  );
}
