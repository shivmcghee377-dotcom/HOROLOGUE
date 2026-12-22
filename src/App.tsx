import { useCallback, useEffect, useState } from 'react';
import {
  getTimepieceByRef,
  type CollectionCategory,
  type EnquiryRecord,
} from './data/timepieces';
import { Catalogue } from './components/Catalogue';
import { Homepage } from './components/Homepage';
import { Layout, type RouteView } from './components/Layout';
import { ProductDetail } from './components/ProductDetail';

const STORAGE_KEY = 'horologue_enquiries_v1';

type FilterOption = 'All' | CollectionCategory;

interface ParsedRoute {
  view: RouteView;
  category: FilterOption;
  ref: string;
  sectionId?: string;
}

function parseHash(): ParsedRoute {
  const rawHash = window.location.hash.replace(/^#/, '');
  if (!rawHash || rawHash === '/') {
    return { view: 'home', category: 'All', ref: 'HR-104' };
  }

  if (rawHash.startsWith('/collections')) {
    const queryIndex = rawHash.indexOf('?');
    let category: FilterOption = 'All';
    if (queryIndex !== -1) {
      const params = new URLSearchParams(rawHash.slice(queryIndex + 1));
      const cat = params.get('category');
      if (cat === 'Classic' || cat === 'Modern' || cat === 'Heritage') {
        category = cat;
      }
    }
    return { view: 'catalogue', category, ref: 'HR-104' };
  }

  if (rawHash.startsWith('/timepiece/')) {
    const refPart = rawHash.replace('/timepiece/', '').split('?')[0].trim();
    return { view: 'detail', category: 'All', ref: refPart || 'HR-104' };
  }

  if (['our-story', 'our-craft', 'contact', 'collections'].includes(rawHash)) {
    return { view: 'home', category: 'All', ref: 'HR-104', sectionId: rawHash };
  }

  return { view: 'home', category: 'All', ref: 'HR-104' };
}

function loadEnquiries(): EnquiryRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [route, setRoute] = useState<ParsedRoute>(() => parseHash());
  const [, setEnquiries] = useState<EnquiryRecord[]>(() => loadEnquiries());

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash();
      setRoute(next);
      if (!next.sectionId) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const activeWatch = getTimepieceByRef(route.ref);
    if (route.view === 'home') {
      document.title = 'HOROLOGUE — Time is your signature.';
    } else if (route.view === 'catalogue') {
      document.title = 'Collections — HOROLOGUE';
    } else {
      document.title = `${activeWatch.name} REF. ${activeWatch.ref} — HOROLOGUE`;
    }
  }, [route]);

  const navigateHome = useCallback((sectionId?: string) => {
    if (sectionId) {
      const isAlreadyHome = parseHash().view === 'home';
      setRoute({ view: 'home', category: 'All', ref: 'HR-104', sectionId });
      if (!isAlreadyHome) {
        window.location.hash = `#${sectionId}`;
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        window.history.replaceState(null, '', `#${sectionId}`);
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    window.location.hash = '#/';
    setRoute({ view: 'home', category: 'All', ref: 'HR-104' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateCatalogue = useCallback((category: FilterOption = 'All') => {
    const targetHash =
      category === 'All' ? '#/collections' : `#/collections?category=${category}`;
    window.location.hash = targetHash;
    setRoute({ view: 'catalogue', category, ref: 'HR-104' });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateDetail = useCallback((ref: string) => {
    window.location.hash = `#/timepiece/${ref}`;
    setRoute({ view: 'detail', category: 'All', ref });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSubmitEnquiry = useCallback(
    (payload: Omit<EnquiryRecord, 'id' | 'createdAt'>): EnquiryRecord => {
      const code = `HRQ-${Math.floor(10000 + Math.random() * 90000)}`;
      const record: EnquiryRecord = {
        ...payload,
        id: code,
        createdAt: new Date().toISOString(),
      };
      setEnquiries((prev) => {
        const updated = [record, ...prev];
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // Ignore storage quota errors
        }
        return updated;
      });
      return record;
    },
    []
  );

  const activeWatch = getTimepieceByRef(route.ref);

  return (
    <Layout
      activeView={route.view}
      onNavigateHome={navigateHome}
      onNavigateCatalogue={navigateCatalogue}
    >
      {route.view === 'home' && (
        <Homepage
          onNavigateCatalogue={navigateCatalogue}
          onNavigateDetail={navigateDetail}
          onSubmitEnquiry={handleSubmitEnquiry}
        />
      )}
      {route.view === 'catalogue' && (
        <Catalogue
          activeFilter={route.category}
          onFilterChange={navigateCatalogue}
          onNavigateDetail={navigateDetail}
        />
      )}
      {route.view === 'detail' && (
        <ProductDetail
          watch={activeWatch}
          onNavigateCatalogue={navigateCatalogue}
          onNavigateDetail={navigateDetail}
          onSubmitEnquiry={handleSubmitEnquiry}
        />
      )}
    </Layout>
  );
}
