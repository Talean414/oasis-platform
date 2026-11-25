// jsbarcode ships without TypeScript types. Only the call we use is declared.
declare module 'jsbarcode' {
  const JsBarcode: (
    element: SVGElement | HTMLElement | string,
    value: string,
    options?: Record<string, unknown>,
  ) => void;
  export default JsBarcode;
}
