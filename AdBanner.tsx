import React from 'react';

interface AdBannerProps {
  containerId: string;
}

const AdBanner: React.FC<AdBannerProps> = ({ containerId }) => {
  return (
    <div className="my-8 flex justify-center items-center w-full">
      {/* 
        This container is intended for Google Tag Manager to inject an ad unit.
        Target this container by its ID in your GTM Custom HTML tag.
      */}
      <div 
        id={containerId} 
        className="w-full max-w-[728px] min-h-[90px] flex justify-center items-center bg-gray-800 border border-dashed border-gray-600 rounded-lg"
      >
        <span className="text-gray-500 text-sm">Advertisement Placeholder ({containerId})</span>
      </div>
    </div>
  );
};

export default AdBanner;