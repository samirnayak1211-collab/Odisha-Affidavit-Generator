import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export interface PDFExportOptions {
  fileName?: string;
  onProgress?: (status: 'generating' | 'success' | 'error', message?: string) => void;
}

/**
 * Export the A4 preview sheet (#printArea) to a high-resolution A4 PDF.
 */
export async function exportA4ToPDF(
  elementId: string = 'printArea',
  options: PDFExportOptions = {}
): Promise<boolean> {
  const { fileName = 'Affidavit_Document.pdf', onProgress } = options;

  try {
    onProgress?.('generating', 'Capturing high-resolution document...');

    const sourceElement = document.getElementById(elementId);
    if (!sourceElement) {
      throw new Error(`Element with id "${elementId}" not found.`);
    }

    // Clone the source element into a temporary container to render it without parent CSS zoom/scale
    const tempContainer = document.createElement('div');
    tempContainer.style.position = 'fixed';
    tempContainer.style.top = '0';
    tempContainer.style.left = '0';
    tempContainer.style.width = '210mm';
    tempContainer.style.minHeight = '297mm';
    tempContainer.style.zIndex = '-1000';
    tempContainer.style.opacity = '0';
    tempContainer.style.pointerEvents = 'none';
    tempContainer.style.background = '#ffffff';
    tempContainer.style.display = 'flex';
    tempContainer.style.justifyContent = 'center';
    tempContainer.style.alignItems = 'flex-start';

    const clonedElement = sourceElement.cloneNode(true) as HTMLElement;
    // Ensure clean style without scale transforms
    clonedElement.style.transform = 'none';
    clonedElement.style.margin = '0 auto';
    clonedElement.style.boxShadow = 'none';
    clonedElement.style.width = '210mm';
    clonedElement.style.maxWidth = '210mm';
    clonedElement.style.minHeight = '297mm';
    clonedElement.style.background = '#ffffff';

    const printFontSize = sourceElement.style.getPropertyValue('--print-font-size');
    if (printFontSize) {
      clonedElement.style.fontSize = printFontSize;
    }

    tempContainer.appendChild(clonedElement);
    document.body.appendChild(tempContainer);

    // Give browser a frame to compute fonts & styles
    await new Promise((resolve) => setTimeout(resolve, 150));

    // High quality capture (scale 2.5 gives ~250-300 DPI sharpness)
    const canvas = await html2canvas(clonedElement, {
      scale: 2.5,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      logging: false,
      windowWidth: 794, // 210mm at standard 96dpi
      onclone: (clonedDoc) => {
        try {
          // Inject override style to neutralize oklch in variables
          const overrideStyle = clonedDoc.createElement('style');
          overrideStyle.textContent = `
            * {
              color-adjust: exact;
              -webkit-print-color-adjust: exact;
            }
            :root, body, html {
              --tw-ring-color: #3b82f6 !important;
            }
          `;
          clonedDoc.head.insertBefore(overrideStyle, clonedDoc.head.firstChild);

          // Sanitize element inline styles containing oklch or oklab
          const allElements = clonedDoc.querySelectorAll('*');
          allElements.forEach((el) => {
            const htmlEl = el as HTMLElement;
            if (htmlEl.style) {
              for (let i = 0; i < htmlEl.style.length; i++) {
                const prop = htmlEl.style[i];
                const val = htmlEl.style.getPropertyValue(prop);
                if (val && (val.includes('oklch') || val.includes('oklab'))) {
                  htmlEl.style.setProperty(prop, '#334155');
                }
              }
            }
          });

          // 1. Sanitize all <style> tags
          const styleTags = clonedDoc.querySelectorAll('style');
          styleTags.forEach((styleTag) => {
            if (styleTag.textContent && (styleTag.textContent.includes('oklch') || styleTag.textContent.includes('oklab'))) {
              styleTag.textContent = styleTag.textContent
                .replace(/oklch\([^)]+\)/g, '#334155')
                .replace(/oklab\([^)]+\)/g, '#334155');
            }
          });

          // 2. Sanitize CSSStyleSheets and nested rules
          const styleSheets = clonedDoc.styleSheets;
          for (let i = 0; i < styleSheets.length; i++) {
            try {
              const sheet = styleSheets[i];
              const sanitizeRules = (rules: CSSRuleList) => {
                for (let j = rules.length - 1; j >= 0; j--) {
                  const rule = rules[j];
                  if (rule.cssText && (rule.cssText.includes('oklch') || rule.cssText.includes('oklab'))) {
                    try {
                      if ('cssRules' in rule && (rule as CSSGroupingRule).cssRules) {
                        sanitizeRules((rule as CSSGroupingRule).cssRules);
                      } else {
                        sheet.deleteRule(j);
                      }
                    } catch {
                      sheet.deleteRule(j);
                    }
                  }
                }
              };
              if (sheet.cssRules) {
                sanitizeRules(sheet.cssRules);
              }
            } catch {
              // Ignore restricted sheets
            }
          }
        } catch (e) {
          console.warn('PDF style sanitization warning:', e);
        }
      }
    });

    // Clean up temporary DOM node
    document.body.removeChild(tempContainer);

    onProgress?.('generating', 'Assembling A4 PDF...');

    const imgData = canvas.toDataURL('image/jpeg', 0.98);

    // Initialize jsPDF for standard A4 (210 x 297 mm)
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const pdfWidth = pdf.internal.pageSize.getWidth(); // 210
    const pdfHeight = pdf.internal.pageSize.getHeight(); // 297

    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * pdfWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
    heightLeft -= pdfHeight;

    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
      heightLeft -= pdfHeight;
    }

    // Clean filename
    const safeName = fileName.endsWith('.pdf') ? fileName : `${fileName}.pdf`;
    pdf.save(safeName);

    onProgress?.('success', 'PDF downloaded successfully');
    return true;
  } catch (error) {
    console.error('Failed to export PDF:', error);
    onProgress?.('error', error instanceof Error ? error.message : 'PDF generation failed');
    return false;
  }
}
