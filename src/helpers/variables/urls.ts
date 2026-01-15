const UrlLocal = "http://127.0.0.1:8000/";
const UrlProd = "https://mestandaresback.empresa.com/";
const UrlMediaDev = "http://127.0.0.1:8000";
const UrlMediaProd = "";
const UrlMediaCustomDev = "http://127.0.0.1:8000/media/";
const UrlMediaCustomDevProd = "https://mestandaresback.empresa.com/media/";

export const URL_API =
    process.env.NEXT_PUBLIC_DEBUG == "true"
        ? `${UrlLocal}api/`
        : `${UrlProd}api/`;
export const Url =
    process.env.NEXT_PUBLIC_DEBUG == "true" ? `${UrlLocal}` : `${UrlProd}`;
export const URL_MEDIA =
    process.env.NEXT_PUBLIC_DEBUG == "true"
        ? `${UrlMediaDev}`
        : `${UrlMediaProd}`;
export const URL_MEDIA_CUSTOM =
    process.env.NEXT_PUBLIC_DEBUG == "true"
        ? `${UrlMediaCustomDev}`
        : `${UrlMediaCustomDevProd}`;
