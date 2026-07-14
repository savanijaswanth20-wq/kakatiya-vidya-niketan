import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Image as ImageIcon, X } from 'lucide-react';

export const defaultAlbums = [
  {
    id: '1',
    title: 'Academic Awards Ceremony',
    coverImage: 'https://www.kakatiyavidyaniketan.com/assets/home_3-C64nQI6k.jpg?q=80&w=2622&auto=format&fit=crop',
    items: [
      { id: '1-1', url: 'https://www.kakatiyavidyaniketan.com/assets/home_3-C64nQI6k.jpg?q=80&w=2622&auto=format&fit=crop?q=80&w=2622&auto=format&fit=crop', type: 'image' },
      { id: '1-2', url: 'https://youtu.be/8NnNpWw626U?si=YD8OwQNRx2FywTNz', type: 'video' }
    ]
  },
  {
    id: '2',
    title: 'Sports Day',
    coverImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRTsMVjNlDMzijXSxcOKQEcubNqlny-1DZS--TWyNaboPD95YnAPOLjDck&s=10?alt=media&token=ae624781-6d12-4907-8a6d-04ee17633430?q=80&w=2940&auto=format&fit=crop',
    items: [
      { id: '2-1', url: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?q=80&w=2940&auto=format&fit=crop', type: 'image' }
    ]
  },
  {
    id: '3',
    title: 'Science Fair',
    coverImage: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2940&auto=format&fit=crop',
    items: [
      { id: '3-1', url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2940&auto=format&fit=crop', type: 'image' }
    ]
  },
  {
    id: '4',
    title: 'Cultural Events',
    coverImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwFx8JUQDS2erCxdXthl0xw9HkYID7bhRM6abIbI4BGFGsUb9cyOjuEck&s=10?q=80&w=2940&auto=format&fit=crop',
    items: [
      { id: '4-1', url: 'https://www.hpsbegumpet.org.in/wp-content/uploads/2020/02/2A2A9538.jpg?q=80&w=2940&auto=format&fit=crop', type: 'image' }
    ]
  },
  {
    id: '5',
    title: 'Independence Day',
    coverImage: 'https://images.tribuneindia.com/cms/gall_content/2019/8/2019_8$largeimg17_Saturday_2019_070751715.jpg?q=80&w=2930&auto=format&fit=crop',
    items: [
      { id: '5-1', url: 'https://www.themanthanschool.co.in/newsfeed/wp-content/uploads/2023/09/Independence-Day-Celebration-15th-August-2019-1.jpg?q=80&w=2930&auto=format&fit=crop', type: 'image' }
    ]
  },
  {
    id: '6',
    title: 'School Trips',
    coverImage: 'https://www.openminds-hyderabad.com/img/beyond-classrooms/field-trips/g1-1.jpg',
    items: [
      { id: '6-1', url: 'https://www.openminds-hyderabad.com/img/beyond-classrooms/field-trips/g1-1.jpg', type: 'image' }
    ]
  }
];

export function Gallery() {
  const [albums, setAlbums] = useState(defaultAlbums);
  const [selectedAlbum, setSelectedAlbum] = useState<any | null>(null);

  useEffect(() => {
    const handleStorageChange = () => {
      const savedAlbums = localStorage.getItem('kvnGalleryAlbums');
      if (savedAlbums) {
        try {
          setAlbums(JSON.parse(savedAlbums));
        } catch (e) {
          console.error('Failed to parse gallery albums');
        }
      } else {
        // Migration from old flat gallery
        const oldItems = localStorage.getItem('kvnGalleryItems');
        if (oldItems) {
          try {
            const parsedOld = JSON.parse(oldItems);
            const migrated = parsedOld.map((item: any) => ({
              id: item.id,
              title: item.title,
              coverImage: item.image,
              items: [{ id: item.id + '-1', url: item.image, type: item.type || 'image' }]
            }));
            setAlbums(migrated);
            localStorage.setItem('kvnGalleryAlbums', JSON.stringify(migrated));
          } catch(e) {}
        }
      }
    };

    handleStorageChange();
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('kvnGalleryUpdate', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('kvnGalleryUpdate', handleStorageChange);
    };
  }, []);

  return (
    <section className="py-20 bg-white dark:bg-[#0b1329] transition-colors duration-350" id="gallery">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-gray-200 dark:border-slate-800 pb-4">
          <div>
            <h2 className="font-display text-4xl font-bold text-kvn-primary dark:text-white mb-2">School Gallery</h2>
            <p className="text-gray-600 dark:text-slate-300">Explore albums and events at Kakatiya Vidya Niketan</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {albums.map((album, index) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              key={album.id}
              onClick={() => setSelectedAlbum(album)}
              className="group relative h-64 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer bg-gray-100 dark:bg-slate-800 border border-transparent dark:border-slate-800"
            >
              {album.coverImage ? (
                album.coverImage.startsWith('data:video') || album.coverImage.endsWith('.mp4') ? (
                  <video 
                    src={album.coverImage} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    muted
                    playsInline
                    autoPlay
                    loop
                  />
                ) : (
                  <img 
                    src={album.coverImage} 
                    alt={album.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                )
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 dark:text-slate-500">
                  <ImageIcon size={48} className="mb-2 opacity-50" />
                  <span className="text-sm font-medium">No cover image</span>
                </div>
              )}
              
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent flex items-end pointer-events-none">
                <div className="p-6 w-full transform translate-y-2 group-hover:translate-y-0 transition-transform">
                  <h3 className="text-white font-bold text-xl drop-shadow-md">{album.title}</h3>
                  <p className="text-white/80 text-sm mt-1">{album.items?.length || 0} Photos/Videos</p>
                  <div className="h-1 w-12 bg-kvn-secondary mt-2 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
                </div>
              </div>
            </motion.div>
          ))}
          {albums.length === 0 && (
            <div className="col-span-full py-12 text-center text-gray-500 dark:text-slate-400 bg-gray-50 dark:bg-slate-900/40 rounded-2xl border border-dashed border-gray-200 dark:border-slate-800">
              <ImageIcon className="w-12 h-12 mx-auto mb-3 text-gray-300 dark:text-slate-700" />
              <p>No albums available yet.</p>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {selectedAlbum && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col pt-20 px-4 pb-4 overflow-y-auto"
          >
            <button 
              onClick={() => setSelectedAlbum(null)}
              className="fixed top-6 right-6 text-white hover:text-gray-300 bg-white/10 hover:bg-white/20 p-2 rounded-full z-50 transition-colors backdrop-blur-sm"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="max-w-7xl mx-auto w-full mb-8 text-center pt-8">
              <h2 className="text-3xl font-bold text-white mb-2">{selectedAlbum.title}</h2>
              <p className="text-gray-400">{selectedAlbum.items?.length || 0} Items</p>
            </div>

            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pb-20">
              {selectedAlbum.items?.map((item: any, index: number) => (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  key={item.id}
                  className="relative aspect-square rounded-xl overflow-hidden bg-white/5 border border-white/10 group"
                >
                  {item.type === 'video' || item.url?.startsWith('data:video') ? (
                    <video 
                      src={item.url} 
                      className="w-full h-full object-cover"
                      controls
                      muted
                      playsInline
                    />
                  ) : (
                    <img 
                      src={item.url} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                </motion.div>
              ))}
              {(!selectedAlbum.items || selectedAlbum.items.length === 0) && (
                <div className="col-span-full py-16 text-center text-gray-500">
                  <ImageIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>This album is empty.</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
