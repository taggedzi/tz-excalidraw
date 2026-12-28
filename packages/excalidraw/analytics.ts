// Event names stay on actions so call sites do not change.
// Nothing is sent anywhere.
export const trackEvent = (
  _category: string,
  _action: string,
  _label?: string,
  _value?: number,
) => {};
