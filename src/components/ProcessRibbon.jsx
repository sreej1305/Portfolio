import React from 'react';

export default function ProcessRibbon() {
  return (
    <div className="fixed left-8 top-0 bottom-0 z-20 hidden xl:flex flex-col items-center pointer-events-none">
      <div className="w-px h-full bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
    </div>
  );
}
