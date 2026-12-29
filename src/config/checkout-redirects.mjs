/** Checkout destinations keyed by internal product id (affiliate go links). */
const fragpunkCheckout = 'https://zadeyo.com/go/RIJA?to=%2Fproducts%2Ffragpunk-novaxware&sf=zadeyo';
const ugcCheckout = fragpunkCheckout;
const cloudDmaCheckout = fragpunkCheckout;
const skinChangerCheckout = fragpunkCheckout;
const hwidSpooferCheckout = fragpunkCheckout;

export const CHECKOUT_URLS = {
  fragpunk: fragpunkCheckout,
  cloudDma: cloudDmaCheckout,
  skinChanger: skinChangerCheckout,
  hwidSpoofer: hwidSpooferCheckout,
  ugc: ugcCheckout,
};

/** Checkout paths → external product URLs (Node serve, CF _redirects, Astro middleware). */
export const CHECKOUT_PATH_REDIRECTS = new Map([
  ['/go/fragpunk', CHECKOUT_URLS.fragpunk],
  ['/go/fragpunk/', CHECKOUT_URLS.fragpunk],
  ['/go/cloud-dma', CHECKOUT_URLS.cloudDma],
  ['/go/cloud-dma/', CHECKOUT_URLS.cloudDma],
  ['/go/skin-changer', CHECKOUT_URLS.skinChanger],
  ['/go/skin-changer/', CHECKOUT_URLS.skinChanger],
  ['/go/hwid-spoofer', CHECKOUT_URLS.hwidSpoofer],
  ['/go/hwid-spoofer/', CHECKOUT_URLS.hwidSpoofer],
  ['/go/ugc', CHECKOUT_URLS.ugc],
  ['/go/ugc/', CHECKOUT_URLS.ugc],
]);

export function resolveCheckoutPathRedirect(pathname) {
  const direct = CHECKOUT_PATH_REDIRECTS.get(pathname);
  if (direct) return direct;

  if (pathname !== '/' && !pathname.endsWith('/')) {
    return CHECKOUT_PATH_REDIRECTS.get(`${pathname}/`) ?? null;
  }

  return null;
}
