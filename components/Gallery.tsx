'use client';

import { Camera, Film, Play, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { galleryItems, type GalleryItem } from '@/data/gallery';
import { ImageWithFallback } from './ImageWithFallback';
import { useLocale } from './LocaleProvider';

export function Gallery({ items = galleryItems }: { items?: GalleryItem[] }) {
  const { locale } = useLocale();
  const [filter, setFilter] = useState<'all' | 'photo' | 'video'>('all');
  const [activeVideo, setActiveVideo] = useState<GalleryItem | null>(null);

  const filtered = items.filter((item) => {
    const type = item.mediaType ?? 'photo';
    return filter === 'all' ? true : type === filter;
  });

  const photoCount = items.filter((i) => (i.mediaType ?? 'photo') === 'photo').length;
  const videoCount = items.filter((i) => i.mediaType === 'video').length;

  return (
    <section className="civic-section" id="gallery">
      <div className="civic-container">
        <div className="civic-section-head">
          <div>
            <span className="civic-kicker">
              <Camera size={12} />
              {locale === 'bn' ? 'ছবি ও ভিডিও গ্যালারি' : 'Photo & Video Gallery'}
            </span>
            <h2>{locale === 'bn' ? 'চোখে দেখা চৌগাছা' : 'Visual Archive of Chougachha'}</h2>
            <p>
              {locale === 'bn'
                ? 'চৌগাছার প্রকৃতি, ইউনিয়ন, নদী, শিক্ষা ও ঐতিহ্যের যাচাইকৃত ছবি এবং ভিডিও সংগ্রহ।'
                : 'Verified photographs and community videos documenting Chougachha’s towns, rivers, heritage and schools.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`filter-button ${filter === 'all' ? 'active' : ''}`}
            >
              {locale === 'bn' ? `সব (${items.length})` : `All (${items.length})`}
            </button>
            <button
              type="button"
              onClick={() => setFilter('photo')}
              className={`filter-button inline-flex items-center gap-1.5 ${filter === 'photo' ? 'active' : ''}`}
            >
              <Camera size={13} />
              {locale === 'bn' ? `ছবি (${photoCount})` : `Photos (${photoCount})`}
            </button>
            <button
              type="button"
              onClick={() => setFilter('video')}
              className={`filter-button inline-flex items-center gap-1.5 ${filter === 'video' ? 'active' : ''}`}
            >
              <Film size={13} />
              {locale === 'bn' ? `ভিডিও (${videoCount})` : `Videos (${videoCount})`}
            </button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="civic-card text-center py-12">
            <Film size={28} className="mx-auto text-[var(--civic-green)] mb-3" />
            <h3>{locale === 'bn' ? 'এখনও কোনো ভিডিও যোগ করা হয়নি' : 'No videos published yet'}</h3>
            <p className="mt-1">
              {locale === 'bn'
                ? 'অ্যাডমিন ড্যাশবোর্ড থেকে Cloudinary ভিডিও যুক্ত করলে এখানে দেখা যাবে।'
                : 'Videos uploaded from the Admin Dashboard will appear here.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, index) => {
              const isVideo = item.mediaType === 'video' && item.videoUrl;
              return (
                <motion.figure
                  key={item.id}
                  className="civic-card p-0 overflow-hidden m-0"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div className="relative h-56 w-full">
                    {isVideo ? (
                      <button
                        type="button"
                        onClick={() => setActiveVideo(item)}
                        className="relative h-full w-full bg-[#07291f] text-white flex flex-col items-center justify-center gap-2"
                      >
                        <span className="h-12 w-12 rounded-full bg-[var(--civic-crimson)] flex items-center justify-center shadow-lg">
                          <Play size={20} fill="currentColor" />
                        </span>
                        <span className="text-xs font-bold">{locale === 'bn' ? 'ভিডিও দেখুন' : 'Play Video'}</span>
                      </button>
                    ) : (
                      <ImageWithFallback
                        src={item.image}
                        source={item.imageSource}
                        alt={locale === 'bn' ? item.title : item.titleEn ?? item.title}
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    )}
                  </div>
                  <figcaption className="p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="civic-kicker">{item.category}</span>
                      <span className="text-xs font-bold text-[var(--civic-muted)]">
                        {isVideo ? 'VIDEO' : 'PHOTO'}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-extrabold text-[var(--civic-text)]">
                      {locale === 'bn' ? item.title : item.titleEn ?? item.title}
                    </h3>
                    {item.description && (
                      <p className="mt-1 text-xs text-[var(--civic-muted)]">{item.description}</p>
                    )}
                  </figcaption>
                </motion.figure>
              );
            })}
          </div>
        )}
      </div>

      {activeVideo && activeVideo.videoUrl && (
        <div className="image-lightbox" role="dialog" aria-modal="true" onClick={() => setActiveVideo(null)}>
          <div className="lightbox-inner bg-[#07140f] p-4 rounded-2xl" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setActiveVideo(null)} aria-label="Close video">
              <X size={20} />
            </button>
            <video src={activeVideo.videoUrl} controls autoPlay className="w-full max-h-[72vh] rounded-xl" />
            <p className="mt-3 text-sm font-bold text-white">{activeVideo.title}</p>
          </div>
        </div>
      )}
    </section>
  );
}
