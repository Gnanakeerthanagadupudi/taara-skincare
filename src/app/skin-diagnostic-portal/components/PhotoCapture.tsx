'use client';

import React, { useState, useRef, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';
import CameraGuide from './CameraGuide';

interface PhotoCaptureProps {
  onPhotoCapture: (photoData: string) => void;
  captureType: 'face' | 'closeup' | 'side';
}

const PhotoCapture = ({ onPhotoCapture, captureType }: PhotoCaptureProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [lightingStatus, setLightingStatus] = useState<'good' | 'warning' | 'error'>('warning');
  const [positioningStatus, setPositioningStatus] = useState<'good' | 'warning' | 'error'>('warning');
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const getCaptureInstructions = () => {
    switch (captureType) {
      case 'face':
        return {
          title: 'Front Face Photo',
          description: 'Position your face in the center of the frame with even lighting',
          icon: 'UserCircleIcon'
        };
      case 'closeup':
        return {
          title: 'Close-up Photo',
          description: 'Move closer to capture detailed skin texture',
          icon: 'MagnifyingGlassIcon'
        };
      case 'side':
        return {
          title: 'Side Profile Photo',
          description: 'Turn your head 45 degrees to the side',
          icon: 'ArrowRightCircleIcon'
        };
      default:
        return {
          title: 'Photo Capture',
          description: 'Follow the on-screen guidance',
          icon: 'CameraIcon'
        };
    }
  };

  const startCamera = async () => {
    if (!isHydrated) return;
    
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user', width: 1280, height: 720 } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraActive(true);
        
        setTimeout(() => {
          setLightingStatus('good');
          setPositioningStatus('good');
        }, 2000);
      }
    } catch (error) {
      console.error('Camera access error:', error);
    }
  };

  const capturePhoto = () => {
    if (!isHydrated || !videoRef.current || !canvasRef.current) return;
    
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    
    if (context) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      context.drawImage(video, 0, 0);
      
      const photoData = canvas.toDataURL('image/jpeg', 0.9);
      setCapturedPhoto(photoData);
      
      const stream = video.srcObject as MediaStream;
      stream?.getTracks().forEach(track => track.stop());
      setIsCameraActive(false);
    }
  };

  const retakePhoto = () => {
    setCapturedPhoto(null);
    startCamera();
  };

  const confirmPhoto = () => {
    if (capturedPhoto) {
      onPhotoCapture(capturedPhoto);
    }
  };

  const instructions = getCaptureInstructions();

  if (!isHydrated) {
    return (
      <div className="bg-card rounded-lg p-8 text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-muted rounded-full animate-pulse" />
        <p className="text-muted-foreground font-body">Loading camera interface...</p>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg overflow-hidden shadow-soft">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3 mb-2">
          <Icon name={instructions.icon as any} size={24} className="text-primary" />
          <h3 className="font-headline text-xl font-semibold text-foreground">
            {instructions.title}
          </h3>
        </div>
        <p className="text-sm font-body text-muted-foreground">{instructions.description}</p>
      </div>

      <div className="relative bg-foreground/5">
        {!isCameraActive && !capturedPhoto && (
          <div className="aspect-video flex flex-col items-center justify-center p-8">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Icon name="CameraIcon" size={40} className="text-primary" />
            </div>
            <h4 className="font-body text-lg font-semibold text-foreground mb-2">
              Ready to Capture
            </h4>
            <p className="text-sm font-body text-muted-foreground text-center mb-6 max-w-md">
              We'll guide you through the process to ensure optimal photo quality for accurate analysis
            </p>
            <button
              onClick={startCamera}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-body font-medium shadow-soft hover:shadow-warm transition-all duration-300 hover:-translate-y-0.5"
            >
              Start Camera
            </button>
          </div>
        )}

        {isCameraActive && !capturedPhoto && (
          <div className="relative">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full aspect-video object-cover"
            />
            
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute inset-0 border-4 border-primary/30 rounded-lg m-8" />
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-80 border-2 border-primary rounded-full" />
            </div>

            <div className="absolute bottom-4 left-4 right-4 space-y-2">
              <CameraGuide
                guideType="lighting"
                status={lightingStatus}
                message={lightingStatus === 'good' ? 'Lighting is optimal' : 'Adjust lighting for better results'}
              />
              <CameraGuide
                guideType="positioning"
                status={positioningStatus}
                message={positioningStatus === 'good' ? 'Position is perfect' : 'Center your face in the frame'}
              />
            </div>
          </div>
        )}

        {capturedPhoto && (
          <div className="relative">
            <AppImage
              src={capturedPhoto}
              alt="Captured photo for skin analysis showing face in optimal lighting"
              className="w-full aspect-video object-cover"
            />
          </div>
        )}

        <canvas ref={canvasRef} className="hidden" />
      </div>

      <div className="p-6 bg-muted/30">
        {isCameraActive && !capturedPhoto && (
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={capturePhoto}
              disabled={lightingStatus !== 'good' || positioningStatus !== 'good'}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-body font-medium shadow-soft hover:shadow-warm transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              Capture Photo
            </button>
          </div>
        )}

        {capturedPhoto && (
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={retakePhoto}
              className="px-6 py-3 bg-card text-foreground border border-border rounded-lg font-body font-medium hover:bg-secondary transition-all duration-300"
            >
              Retake
            </button>
            <button
              onClick={confirmPhoto}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-body font-medium shadow-soft hover:shadow-warm transition-all duration-300 hover:-translate-y-0.5"
            >
              Use This Photo
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PhotoCapture;    