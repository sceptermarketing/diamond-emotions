import CollectionView, { collectionMetadata } from '@/components/collection/CollectionView';
import { NEW_BRIDAL } from '@/lib/catalog';

export const metadata = collectionMetadata(NEW_BRIDAL);

export default function Page() {
  return <CollectionView collection={NEW_BRIDAL} newest />;
}
