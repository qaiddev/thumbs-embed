/**
 * DOM-based screenshot capture using html2canvas
 * No browser permission dialog required - reconstructs the page from the DOM
 */
export interface DomScreenshotOptions {
    /** Quality of WebP compression (0-1). Default: 0.8 */
    quality?: number;
    /** Max width of the screenshot. Default: 1280 */
    maxWidth?: number;
    /** Max height of the screenshot. Default: 800 */
    maxHeight?: number;
}
type Html2Canvas = (element: HTMLElement, options?: Record<string, unknown>) => Promise<HTMLCanvasElement>;
type Html2CanvasModule = {
    default: Html2Canvas;
};
/** @internal Test seam: swap the html2canvas import. Pass null to restore it. */
export declare function _setHtml2CanvasImporter(fn: (() => Promise<Html2CanvasModule>) | null): void;
/**
 * Check if DOM screenshot capture is supported
 * Requires canvas and basic DOM APIs
 */
export declare function isDomScreenshotSupported(): boolean;
/** What a masked field shows instead of its value. */
export declare const MASK = "\u2022\u2022\u2022\u2022";
/**
 * Hide what a visitor typed into sensitive fields, in html2canvas's copy of
 * the page (never the live page). A screenshot of a checkout would otherwise
 * carry the card number to qaid's server. Masked: card fields
 * (`autocomplete="cc-…"`, or a name like card number / CVV), passwords,
 * one-time codes, any field whose value holds a card number, and everything
 * inside an element marked `data-qaid-redact`, which is drawn as a grey box.
 */
export declare function maskSensitiveFields(doc: Document): void;
/**
 * Capture a screenshot of the current page using html2canvas
 * Returns a base64-encoded WebP data URL, or null on failure
 */
export declare function captureDomScreenshot(options?: DomScreenshotOptions): Promise<string | null>;
export {};
