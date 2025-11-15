import React, { useState, useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, Play, Pause, Volume2, VolumeX, Maximize2, Minimize2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import type { Project, Service } from '../types';

interface MediaPlayerProps {
  isOpen: boolean;
  onClose: () => void;
  item: Project | Service | null;
  type: 'project' | 'service';
}

interface MediaItem {
  type: 'image' | 'video';
  src: string;
  alt?: string;
}

const MediaPlayer: React.FC<MediaPlayerProps> = ({ isOpen, onClose, item, type }) => {
  const { isRTL } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const videoRef = useRef<HTMLVideoElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  // Build media items array from project/service data
  useEffect(() => {
    if (!item) {
      setMediaItems([]);
      return;
    }

    const items: MediaItem[] = [];

    if (type === 'project') {
      const project = item as Project;
      
      // Add featured image first
      if (project.featured_image) {
        items.push({
          type: 'image',
          src: project.featured_image,
          alt: `${project.title} - Featured Image`
        });
      }

      // Add project video
      if (project.video) {
        items.push({
          type: 'video',
          src: project.video,
          alt: `${project.title} - Project Video`
        });
      }

      // Add gallery images
      if (project.images) {
        project.images.forEach((img, index) => {
          items.push({
            type: 'image',
            src: img.image,
            alt: `${project.title} - Gallery Image ${index + 1}`
          });
        });
      }

      // Add project videos
      if (project.videos) {
        project.videos.forEach((video, index) => {
          items.push({
            type: 'video',
            src: video.video,
            alt: `${project.title} - Video ${index + 1}`
          });
        });
      }
    } else {
      const service = item as Service;
      
      // Add featured image first
      if (service.featured_image) {
        items.push({
          type: 'image',
          src: service.featured_image,
          alt: `${service.title} - Featured Image`
        });
      }

      // Add featured video
      if (service.featured_video) {
        items.push({
          type: 'video',
          src: service.featured_video,
          alt: `${service.title} - Featured Video`
        });
      }

      // Add service images
      if (service.images) {
        service.images.forEach((img, index) => {
          items.push({
            type: 'image',
            src: img.image,
            alt: `${service.title} - Image ${index + 1}`
          });
        });
      }

      // Add service videos
      if (service.videos) {
        service.videos.forEach((video, index) => {
          items.push({
            type: 'video',
            src: video.video,
            alt: `${service.title} - Video ${index + 1}`
          });
        });
      }
    }

    setMediaItems(items);
    setCurrentIndex(0);
  }, [item, type]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case 'Escape':
          onClose();
          break;
        case 'ArrowLeft':
          goToPrevious();
          break;
        case 'ArrowRight':
          goToNext();
          break;
        case ' ':
          e.preventDefault();
          if (getCurrentMediaType() === 'video') {
            togglePlayPause();
          }
          break;
        case 'm':
        case 'M':
          if (getCurrentMediaType() === 'video') {
            toggleMute();
          }
          break;
        case 'f':
        case 'F':
          toggleFullscreen();
          break;
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [isOpen, currentIndex]);

  // Handle fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Auto-play videos when they become active
  useEffect(() => {
    if (getCurrentMediaType() === 'video' && videoRef.current) {
      setIsPlaying(true);
      videoRef.current.play();
    }
  }, [currentIndex]);

  const getCurrentMediaType = () => mediaItems[currentIndex]?.type || 'image';
  const getCurrentMediaSrc = () => mediaItems[currentIndex]?.src || '';
  const getCurrentMediaAlt = () => mediaItems[currentIndex]?.alt || '';

  const goToNext = () => {
    if (mediaItems.length > 1) {
      setCurrentIndex((prev) => (prev + 1) % mediaItems.length);
    }
  };

  const goToPrevious = () => {
    if (mediaItems.length > 1) {
      setCurrentIndex((prev) => (prev - 1 + mediaItems.length) % mediaItems.length);
    }
  };

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      modalRef.current?.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  if (!isOpen || !item || mediaItems.length === 0) {
    return null;
  }

  return (
    <div 
      className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      ref={modalRef}
    >
      {/* Media Container */}
      <div className="relative w-full h-full flex items-center justify-center p-4">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
          title="Close (ESC)"
        >
          <X size={24} />
        </button>

        {/* Fullscreen Toggle */}
        <button
          onClick={toggleFullscreen}
          className="absolute top-4 right-16 z-10 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
          title={isFullscreen ? "Exit Fullscreen (F)" : "Fullscreen (F)"}
        >
          {isFullscreen ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
        </button>

        {/* Navigation Arrows */}
        {mediaItems.length > 1 && (
          <>
            <button
              onClick={goToPrevious}
              className={`absolute ${isRTL ? 'right-4' : 'left-4'} top-1/2 transform -translate-y-1/2 z-10 p-3 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors`}
              title="Previous (←)"
            >
              {isRTL ? <ChevronRight size={24} /> : <ChevronLeft size={24} />}
            </button>
            
            <button
              onClick={goToNext}
              className={`absolute ${isRTL ? 'left-4' : 'right-4'} top-1/2 transform -translate-y-1/2 z-10 p-3 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors`}
              title="Next (→)"
            >
              {isRTL ? <ChevronLeft size={24} /> : <ChevronRight size={24} />}
            </button>
          </>
        )}

        {/* Media Content */}
        <div className="relative max-w-full max-h-full">
          {getCurrentMediaType() === 'image' ? (
            <img
              src={getCurrentMediaSrc()}
              alt={getCurrentMediaAlt()}
              className="max-w-full max-h-full object-contain rounded-lg"
            />
          ) : (
            <div className="relative">
              <video
                ref={videoRef}
                src={getCurrentMediaSrc()}
                className="max-w-full max-h-full object-contain rounded-lg"
                controls={false}
                muted={isMuted}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onClick={togglePlayPause}
              />
              
              {/* Video Controls */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <button
                  onClick={togglePlayPause}
                  className="p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
                  title={isPlaying ? "Pause (Space)" : "Play (Space)"}
                >
                  {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                </button>
                
                <button
                  onClick={toggleMute}
                  className="p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
                  title={isMuted ? "Unmute (M)" : "Mute (M)"}
                >
                  {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Media Info */}
        <div className="absolute bottom-4 left-4 right-4 text-center">
          <div className="bg-black/50 backdrop-blur-sm rounded-lg p-4 mx-auto max-w-2xl">
            <h3 className={`text-xl font-semibold text-white mb-2 ${isRTL ? 'font-arabic text-right' : ''}`}>
              {item.title}
            </h3>
            <p className={`text-white/80 ${isRTL ? 'font-arabic text-right' : ''}`}>
              {item.description}
            </p>
            {mediaItems.length > 1 && (
              <p className="text-white/60 text-sm mt-2">
                {currentIndex + 1} / {mediaItems.length}
              </p>
            )}
          </div>
        </div>

        {/* Thumbnails Strip (for multiple items) */}
        {mediaItems.length > 1 && (
          <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2">
            <div className="flex gap-2 bg-black/50 backdrop-blur-sm rounded-lg p-2 max-w-screen-lg overflow-x-auto">
              {mediaItems.map((media, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`flex-shrink-0 w-16 h-12 rounded overflow-hidden border-2 transition-all ${
                    index === currentIndex 
                      ? 'border-greenSoft shadow-lg' 
                      : 'border-white/30 hover:border-white/60'
                  }`}
                >
                  {media.type === 'image' ? (
                    <img
                      src={media.src}
                      alt={media.alt}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <video
                      src={media.src}
                      className="w-full h-full object-cover"
                      muted
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MediaPlayer;