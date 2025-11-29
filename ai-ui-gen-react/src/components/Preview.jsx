import React, { useRef } from 'react';
import { Download, Loader2, Save } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export default function Preview({ code, loading, onSave, isSaving }) {
  const iframeRef = useRef(null);

  const handleDownloadPDF = async () => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    try {
      // Access the iframe's document
      const iframeDocument = iframe.contentDocument || iframe.contentWindow.document;
      const iframeBody = iframeDocument.body;
      const iframeHtml = iframeDocument.documentElement;

      // Calculate full height and width
      const height = Math.max(
        iframeBody.scrollHeight,
        iframeBody.offsetHeight,
        iframeHtml.clientHeight,
        iframeHtml.scrollHeight,
        iframeHtml.offsetHeight
      );
      const width = Math.max(
        iframeBody.scrollWidth,
        iframeBody.offsetWidth,
        iframeHtml.clientWidth,
        iframeHtml.scrollWidth,
        iframeHtml.offsetWidth
      );

      // Create a canvas from the iframe body
      const canvas = await html2canvas(iframeBody, {
        scale: 2, // Improve quality
        useCORS: true,
        logging: false,
        width: width,
        height: height,
        windowWidth: width,
        windowHeight: height,
        x: 0,
        y: 0,
        scrollY: -window.scrollY, // Handle scroll position
        onclone: (clonedDoc) => {
          // Helper function to fix button alignment
          const fixButtonAlignment = (element) => {
            const style = window.getComputedStyle(element);
            // Check if it looks like a button (has background or border)
            if (
              style.backgroundColor !== 'rgba(0, 0, 0, 0)' ||
              style.borderStyle !== 'none' ||
              element.tagName === 'BUTTON'
            ) {
              element.style.display = 'flex';
              element.style.alignItems = 'center';
              element.style.justifyContent = 'center';
              element.style.textAlign = 'center';

              // Reset line height to normal to avoid offset issues
              element.style.lineHeight = 'normal';

              // Preserve the original height to prevent collapsing if it was padding-based
              // but we are switching to flex centering
              if (element.offsetHeight) {
                element.style.height = `${element.offsetHeight}px`;
                element.style.boxSizing = 'border-box';
                // If we fix height, we should ensure padding doesn't push content
                element.style.paddingTop = '0';
                element.style.paddingBottom = '0';
              }
            }
          };

          const buttons = clonedDoc.querySelectorAll('button');
          buttons.forEach(fixButtonAlignment);

          const links = clonedDoc.querySelectorAll('a');
          links.forEach(link => {
            const style = window.getComputedStyle(link);
            // Apply to links that are styled as buttons
            if (style.display === 'inline-block' || style.display === 'block' || style.display === 'flex') {
              fixButtonAlignment(link);
            }
          });
        }
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: width > height ? 'landscape' : 'portrait',
        unit: 'px',
        format: [width, height]
      });

      pdf.addImage(imgData, 'PNG', 0, 0, width, height);
      pdf.save('design.pdf');
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF. Please try again.");
    }
  };

  // Sanitize code to remove navigation
  const sanitizedCode = code ? code
    .replace(/<a\b[^>]*\bhref\s*=\s*["'](?!#)[^"']*["'][^>]*>/gi, (match) => {
      return match.replace(/href\s*=\s*["'][^"']*["']/i, 'href="javascript:void(0)" target="_self"');
    })
    .replace(/\bonclick\s*=\s*["'][^"']*["']/gi, 'onclick="event.preventDefault();"') : '';

  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta http-equiv="Content-Security-Policy" content="default-src 'self' 'unsafe-inline' data: https://cdn.tailwindcss.com; img-src * data:; form-action 'none';">
        <script src="https://cdn.tailwindcss.com"></script>
        <style>
          body { margin: 0; padding: 0; }
          /* Custom scrollbar for webkit */
          ::-webkit-scrollbar { width: 8px; }
          ::-webkit-scrollbar-track { background: transparent; }
          ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }
          ::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
          
          /* Ensure links still look like links even without href */
          a[role="button"] { cursor: pointer; }
        </style>
        <script>
          // Shadow window.top and window.parent to prevent breaking out of iframe
          try {
            Object.defineProperty(window, 'top', { get: function() { return window; } });
            Object.defineProperty(window, 'parent', { get: function() { return window; } });
          } catch(e) { console.log('Could not shadow top/parent', e); }

          // Prevent window.open
          window.open = function() { console.log('window.open prevented'); return null; };
          
          // Prevent location changes
          const preventLocationChange = () => { console.log('location change prevented'); };
          try {
              Object.defineProperty(window, 'location', {
                  set: preventLocationChange,
                  get: function() { 
                      return { 
                          ...window.document.location,
                          assign: preventLocationChange,
                          replace: preventLocationChange,
                          reload: preventLocationChange,
                          href: window.document.location.href,
                          toString: () => window.document.location.href,
                          origin: window.document.location.origin,
                          protocol: window.document.location.protocol,
                          host: window.document.location.host,
                          hostname: window.document.location.hostname,
                          port: window.document.location.port,
                          pathname: window.document.location.pathname,
                          search: window.document.location.search,
                          hash: window.document.location.hash
                      }; 
                  }
              });
          } catch(e) {
              // Fallback if defineProperty fails
              window.location.assign = preventLocationChange;
              window.location.replace = preventLocationChange;
              window.location.reload = preventLocationChange;
          }

          // Prevent unload/navigation
          window.addEventListener('beforeunload', (e) => {
            e.preventDefault();
            e.returnValue = '';
            return '';
          });

          // Prevent form submissions
          document.addEventListener('submit', (e) => {
            e.preventDefault();
            console.log('Form submission prevented');
          }, true);

          // Helper to stop event
          const stopEvent = (e) => {
             e.preventDefault();
             e.stopPropagation();
             e.stopImmediatePropagation();
          };

          // Intercept clicks, mousedown, mouseup at the window level
          ['click', 'mousedown', 'mouseup'].forEach(eventType => {
            window.addEventListener(eventType, (e) => {
              const target = e.target;
              
              // Handle links
              const link = target.closest('a');
              if (link) {
                // If it's a hash link to an ID on this page, let it pass (optional, but good for UX)
                // But since we are stripping hrefs, we mostly just want to stop navigation.
                const href = link.getAttribute('href');
                if (href && href.startsWith('#') && href.length > 1) {
                    // It's a local anchor, allow it? 
                    // User said "no need to navigate", so maybe just block everything to be safe.
                    // But usually "navigate" means "leave page".
                    // Let's block everything for now to be 100% sure no blank screen.
                }
                
                stopEvent(e);
                console.log(eventType + ' navigation prevented');
                return;
              }

              // Handle buttons and inputs that might submit or navigate
              const button = target.closest('button, input[type="submit"], input[type="button"], input[type="image"]');
              if (button) {
                 stopEvent(e);
                 console.log('Button ' + eventType + ' intercepted');
              }
            }, true);
          });

          // MutationObserver to proactively remove attributes
          const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
              mutation.addedNodes.forEach((node) => {
                if (node.nodeType === 1) { // Element node
                  const sanitizeNode = (el) => {
                      // Remove onclick
                      if (el.hasAttribute('onclick')) el.removeAttribute('onclick');
                      // Remove target
                      if (el.hasAttribute('target')) el.removeAttribute('target');
                      
                      // Sanitize href: Remove it entirely
                      if (el.tagName === 'A') {
                         if (el.hasAttribute('href')) {
                             // Keep visual pointer
                             el.style.cursor = 'pointer';
                             el.setAttribute('role', 'button');
                             el.removeAttribute('href');
                         }
                      }
                      
                      // Disable form actions
                      if (el.tagName === 'FORM') {
                          el.removeAttribute('action');
                          el.removeAttribute('method');
                          el.setAttribute('onsubmit', 'return false;');
                      }
                      
                      // Ensure buttons don't submit
                      if (el.tagName === 'BUTTON') {
                          el.setAttribute('type', 'button');
                      }
                  };

                  sanitizeNode(node);
                  const descendants = node.querySelectorAll('*');
                  descendants.forEach(sanitizeNode);
                }
              });
            });
          });

          observer.observe(document.documentElement, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['onclick', 'href', 'target', 'action', 'type']
          });
          
          // Initial cleanup
          document.addEventListener('DOMContentLoaded', () => {
             const allElements = document.querySelectorAll('*');
             allElements.forEach(el => {
                 if (el.hasAttribute('onclick')) el.removeAttribute('onclick');
                 if (el.hasAttribute('target')) el.removeAttribute('target');
             });
             
             const links = document.querySelectorAll('a');
             links.forEach(link => {
                 if (link.hasAttribute('href')) {
                     link.style.cursor = 'pointer';
                     link.setAttribute('role', 'button');
                     link.removeAttribute('href');
                 }
             });

             const forms = document.querySelectorAll('form');
             forms.forEach(form => {
                form.removeAttribute('action');
                form.removeAttribute('method');
                form.setAttribute('onsubmit', 'return false;');
             });
             
             const buttons = document.querySelectorAll('button');
             buttons.forEach(btn => {
                 btn.setAttribute('type', 'button');
             });
          });
        </script>
      </head>
      <body>
        ${sanitizedCode || '<div class="h-screen flex items-center justify-center text-gray-400 bg-gray-50">Generated UI will appear here</div>'}
      </body>
    </html>
  `;

  return (
    <div className="flex-1 bg-gray-100 h-screen p-8 overflow-hidden flex flex-col relative">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 flex-1 overflow-hidden relative group">
        <div className="absolute top-0 left-0 right-0 h-12 bg-gray-50 border-b border-gray-200 flex items-center justify-between px-4 z-10">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
            <div className="w-3 h-3 rounded-full bg-green-400"></div>
          </div>

          <div className="text-xs text-gray-400 font-medium absolute left-1/2 transform -translate-x-1/2">
            Preview
          </div>

          <div className="flex items-center gap-2">
            {isSaving && <span className="text-green-500 text-xs font-medium animate-fade-in">Saved</span>}
            <button
              onClick={onSave}
              disabled={isSaving || !code}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-md text-xs font-medium text-gray-600 hover:text-gray-900 hover:border-gray-300 transition-all disabled:opacity-50"
            >
              <Save className="w-3.5 h-3.5" />
              Save
            </button>
          </div>
        </div>

        {/* Loading Overlay */}
        {loading && (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-20 flex flex-col items-center justify-center text-indigo-600">
            <Loader2 className="w-10 h-10 animate-spin mb-2" />
            <span className="font-medium">Generating Design...</span>
          </div>
        )}

        <iframe
          ref={iframeRef}
          title="Preview"
          className="w-full h-full pt-10 bg-white"
          sandbox="allow-scripts allow-same-origin"
          srcDoc={htmlContent}
        />

        {/* Download Button */}
        {!loading && code && (
          <button
            onClick={handleDownloadPDF}
            className="absolute bottom-6 right-6 bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-full shadow-lg transition-all transform hover:scale-105 z-20 flex items-center justify-center"
            title="Download as PDF"
          >
            <Download className="w-6 h-6" />
          </button>
        )}
      </div>
    </div>
  );
}

