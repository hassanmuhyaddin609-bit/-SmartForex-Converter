import React, { useEffect, useRef } from 'react';

/**
 * Renders the Adsterra ad script using an iframe to safely isolate 
 * document.write calls which are incompatible with React's hydration.
 */
const AdsterraBanner: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Clear any existing content to prevent duplicates
    container.innerHTML = '';

    // Create an iframe to sandbox the ad script
    const iframe = document.createElement('iframe');
    
    // Set dimensions based on the script's configuration (468x60)
    iframe.width = "468";
    iframe.height = "60";
    iframe.style.border = "none";
    iframe.style.overflow = "hidden";
    iframe.scrolling = "no";
    
    container.appendChild(iframe);

    // The script provided by the user
    const adScript = `
      <html>
        <head>
          <style>
            body { 
              margin: 0; 
              padding: 0; 
              display: flex; 
              justify-content: center; 
              align-items: center;
              background-color: transparent;
            }
          </style>
        </head>
        <body>
          <script type="text/javascript">
            atOptions = {
              'key' : 'b7b1ba948d4dd3809a321ea1f7aebaa7',
              'format' : 'iframe',
              'height' : 60,
              'width' : 468,
              'params' : {}
            };
          </script>
          <script type="text/javascript" src="//www.highperformanceformat.com/b7b1ba948d4dd3809a321ea1f7aebaa7/invoke.js"></script>
        </body>
      </html>
    `;

    // Write the script into the iframe
    const doc = iframe.contentWindow?.document;
    if (doc) {
      doc.open();
      doc.write(adScript);
      doc.close();
    }
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="w-[468px] h-[60px] mx-auto overflow-hidden bg-transparent"
    >
      {/* Ad will be injected here */}
    </div>
  );
};

export default AdsterraBanner;