
import { useEffect, useRef } from "react";

/* =========================================================
   AUTO REFRESH SETTINGS
========================================================= */

const AD_REFRESH_INTERVAL = 30 * 1000;

/* =========================================================
   HIGH REVENUE FORMAT ADS
========================================================= */

const AD_CONFIGS = {
  "160x300": {
    width: 160,
    height: 300,
    key: "f44d2c44bb180bf086b9ed9d4dfa1bcb",
    src: "https://www.highrevenueformat.com/f44d2c44bb180bf086b9ed9d4dfa1bcb/invoke.js",
  },

  "320x50": {
    width: 320,
    height: 50,
    key: "307b221387cc5d827c04a022a0bf1d1f",
    src: "https://www.highrevenueformat.com/307b221387cc5d827c04a022a0bf1d1f/invoke.js",
  },

  "728x90": {
    width: 728,
    height: 90,
    key: "aaecdb4c7c7f14863630123143dc2fd4",
    src: "https://www.highrevenueformat.com/aaecdb4c7c7f14863630123143dc2fd4/invoke.js",
  },

  "300x250": {
    width: 300,
    height: 250,
    key: "4922d9be567a700c2fb8ebe33fa4caf2",
    src: "https://bauval.org/22/4922d9be567a700c2fb8ebe33fa4caf2",
  },

  "468x60": {
    width: 468,
    height: 60,
    key: "ac40634fc67b2b36515a85d15736b857",
    src: "https://bauval.org/22/ac40634fc67b2b36515a85d15736b857",
  },

  "160x600": {
    width: 160,
    height: 600,
    key: "e7f3c04c5c6b4a486245a7d0cc561c1a",
    src: "https://bauval.org/22/e7f3c04c5c6b4a486245a7d0cc561c1a",
  },
};

/* =========================================================
   PROFITABLE RATE ADS
========================================================= */

const PROFITABLE_RATE = {
  "profit-1":
    "https://pl31279381.profitableratecpmnetwork.com/19/39/6a/19396acf310a027f4dbee458cad9bc9e.js",

  "profit-2":
    "https://pl31279385.profitableratecpmnetwork.com/84/e3/3d/84e33d944bd8672f824018fd3e509e4f.js",
};

/* =========================================================
   DIMENSIONS
========================================================= */

const DIMENSIONS = {
  "160x300": "w-[160px] h-[300px]",
  "320x50": "w-[320px] h-[50px]",
  "728x90": "w-[728px] h-[90px]",
  "300x250": "w-[300px] h-[250px]",
  "468x60": "w-[468px] h-[60px]",
  "160x600": "w-[160px] h-[600px]",

  "profit-1": "w-full min-h-[50px]",
  "profit-2": "w-full min-h-[50px]",
};

/* =========================================================
   HIGH REVENUE FORMAT LOADER
========================================================= */

function loadHighRevenueAd(container, config) {
  const { key, width, height, src } = config;

  const iframe = document.createElement("iframe");

  iframe.width = width;
  iframe.height = height;

  iframe.style.width = `${width}px`;
  iframe.style.height = `${height}px`;
  iframe.style.border = "0";
  iframe.style.margin = "0";
  iframe.style.padding = "0";
  iframe.style.display = "block";
  iframe.style.overflow = "hidden";

  iframe.setAttribute("frameBorder", "0");
  iframe.setAttribute("scrolling", "no");
  iframe.setAttribute("title", "Advertisement");

  container.appendChild(iframe);

  const iframeDocument =
    iframe.contentDocument || iframe.contentWindow.document;

  iframeDocument.open();

  iframeDocument.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <meta
          name="viewport"
          content="width=${width}, initial-scale=1.0"
        />

        <style>
          html,
          body {
            margin: 0;
            padding: 0;
            width: ${width}px;
            height: ${height}px;
            overflow: hidden;
            background: transparent;
          }
        </style>
      </head>

      <body>
        <script>
          window.atOptions = {
            key: "${key}",
            format: "iframe",
            height: ${height},
            width: ${width},
            params: {}
          };
        <\/script>

        <script src="${src}" async><\/script>
      </body>
    </html>
  `);

  iframeDocument.close();

  return iframe;
}

/* =========================================================
   PROFITABLE RATE LOADER
========================================================= */

function loadProfitableRateAd(container, src) {
  const script = document.createElement("script");

  script.src = src;
  script.async = true;

  container.appendChild(script);

  return script;
}

/* =========================================================
   ADS COMPONENT
========================================================= */

const Ads = ({ type }) => {
  const adRef = useRef(null);

  useEffect(() => {
    const container = adRef.current;

    if (!container || !type) {
      return;
    }

    let refreshTimer = null;
    let isMounted = true;

    /* ---------------------------------------------
       LOAD AD
    --------------------------------------------- */

    const loadAd = () => {
      if (!isMounted || document.hidden) {
        return;
      }

      // Clear only this ad placement.
      container.innerHTML = "";

      // High Revenue Format.
      const highRevenueConfig = AD_CONFIGS[type];

      if (highRevenueConfig) {
        loadHighRevenueAd(container, highRevenueConfig);
      }

      // Profitable Rate.
      const profitableRateSrc = PROFITABLE_RATE[type];

      if (profitableRateSrc) {
        loadProfitableRateAd(container, profitableRateSrc);
      }
    };

    /* ---------------------------------------------
       INITIAL AD LOAD
    --------------------------------------------- */

    loadAd();

    /* ---------------------------------------------
       30-SECOND AUTO REFRESH
    --------------------------------------------- */

    const startRefresh = () => {
      clearInterval(refreshTimer);

      if (document.hidden) {
        return;
      }

      refreshTimer = setInterval(() => {
        if (!document.hidden && isMounted) {
          loadAd();
        }
      }, AD_REFRESH_INTERVAL);
    };

    /* ---------------------------------------------
       VISIBILITY CHANGE
    --------------------------------------------- */

    const handleVisibilityChange = () => {
      if (document.hidden) {
        clearInterval(refreshTimer);
      } else {
        loadAd();
        startRefresh();
      }
    };

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    startRefresh();

    /* ---------------------------------------------
       CLEANUP
    --------------------------------------------- */

    return () => {
      isMounted = false;

      clearInterval(refreshTimer);

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );

      container.innerHTML = "";
    };
  }, [type]);

  /* =================================================
     INVALID TYPE
  ================================================= */

  if (!type || !DIMENSIONS[type]) {
    return null;
  }

  /* =================================================
     RENDER
  ================================================= */

  return (
    <div
      ref={adRef}
      className={`${DIMENSIONS[type]} overflow-hidden`}
      data-ad-type={type}
      data-ad-placement="techby"
    />
  );
};

export default Ads;













































// import { useMemo } from "react";

// /* =========================================
//    DUMMY AD CONFIGS
// ========================================= */

// const AD_CONFIGS = {
//   "160x300": {
//     width: 160,
//     height: 300,
//     label: "160 × 300 Vertical Ad",
//   },

//   "320x50": {
//     width: 320,
//     height: 50,
//     label: "320 × 50 Mobile Banner",
//   },

//   "728x90": {
//     width: 728,
//     height: 90,
//     label: "728 × 90 Leaderboard",
//   },

//   "300x250": {
//     width: 300,
//     height: 250,
//     label: "300 × 250 Display Ad",
//   },

//   "468x60": {
//     width: 468,
//     height: 60,
//     label: "468 × 60 Banner",
//   },

//   "160x600": {
//     width: 160,
//     height: 600,
//     label: "160 × 600 Skyscraper",
//   },

//   "profit-1": {
//     width: 300,
//     height: 250,
//     label: "Dummy Profit Ad 1",
//   },

//   "profit-2": {
//     width: 300,
//     height: 250,
//     label: "Dummy Profit Ad 2",
//   },
// };

// /* =========================================
//    DUMMY ADS COMPONENT
// ========================================= */

// const Ads = ({ type }) => {
//   const config = AD_CONFIGS[type];

//   const imageUrl = useMemo(() => {
//     if (!config) return "";

//     return `https://picsum.photos/seed/techby-${type}/${config.width}/${config.height}`;
//   }, [type, config]);

//   if (!config) return null;

//   return (
//     <div
//       className="flex items-center justify-center overflow-hidden bg-slate-100"
//       style={{
//         width: config.width,
//         height: config.height,
//         maxWidth: "100%",
//       }}
//       data-ad-type={type}
//       data-ad-placement="techby"
//     >
//       <img
//         src={imageUrl}
//         alt={config.label}
//         width={config.width}
//         height={config.height}
//         className="block h-full w-full object-cover"
//         loading="lazy"
//       />
//     </div>
//   );
// };

// export default Ads;














































// import { useEffect, useRef } from "react";

// /* =========================================================
//    HIGH REVENUE FORMAT ADS
// ========================================================= */

// const AD_CONFIGS = {
//   "160x300": {
//     width: 160,
//     height: 300,
//     key: "f44d2c44bb180bf086b9ed9d4dfa1bcb",
//     src: "https://www.highrevenueformat.com/f44d2c44bb180bf086b9ed9d4dfa1bcb/invoke.js",
//   },

//   "320x50": {
//     width: 320,
//     height: 50,
//     key: "307b221387cc5d827c04a022a0bf1d1f",
//     src: "https://www.highrevenueformat.com/307b221387cc5d827c04a022a0bf1d1f/invoke.js",
//   },

//   "728x90": {
//     width: 728,
//     height: 90,
//     key: "aaecdb4c7c7f14863630123143dc2fd4",
//     src: "https://www.highrevenueformat.com/aaecdb4c7c7f14863630123143dc2fd4/invoke.js",
//   },

//   "300x250": {
//     width: 300,
//     height: 250,
//     key: "4922d9be567a700c2fb8ebe33fa4caf2",
//     src: "https://bauval.org/22/4922d9be567a700c2fb8ebe33fa4caf2",
//   },

//   "468x60": {
//     width: 468,
//     height: 60,
//     key: "ac40634fc67b2b36515a85d15736b857",
//     src: "https://bauval.org/22/ac40634fc67b2b36515a85d15736b857",
//   },

//   "160x600": {
//     width: 160,
//     height: 600,
//     key: "e7f3c04c5c6b4a486245a7d0cc561c1a",
//     src: "https://bauval.org/22/e7f3c04c5c6b4a486245a7d0cc561c1a",
//   },
// };

// /* =========================================================
//    NATIVE BANNER AD
// ========================================================= */

// const NATIVE_AD = {
//   src: "https://bauval.org/21/f76ec21b155f8a568bf55412457fa97a",
//   containerId: "container-f76ec21b155f8a568bf55412457fa97a",
// };

// /* =========================================================
//    PROFITABLE RATE ADS
// ========================================================= */

// const PROFITABLE_RATE = {
//   "profit-1":
//     "https://pl31279381.profitableratecpmnetwork.com/19/39/6a/19396acf310a027f4dbee458cad9bc9e.js",

//   "profit-2":
//     "https://pl31279385.profitableratecpmnetwork.com/84/e3/3d/84e33d944bd8672f824018fd3e509e4f.js",
// };

// /* =========================================================
//    DIMENSIONS
// ========================================================= */

// const DIMENSIONS = {
//   "160x300": "w-[160px] h-[300px]",
//   "320x50": "w-[320px] h-[50px]",
//   "728x90": "w-[728px] h-[90px]",
//   "300x250": "w-[300px] h-[250px]",
//   "468x60": "w-[468px] h-[60px]",
//   "160x600": "w-[160px] h-[600px]",

//   "profit-1": "w-full min-h-[50px]",
//   "profit-2": "w-full min-h-[50px]",
// };

// /* =========================================================
//    HIGH REVENUE FORMAT
//    ISOLATED IFRAME
// ========================================================= */

// function loadHighRevenueAd(container, config) {
//   const { key, width, height, src } = config;

//   const iframe = document.createElement("iframe");

//   iframe.width = width;
//   iframe.height = height;

//   iframe.style.width = `${width}px`;
//   iframe.style.height = `${height}px`;
//   iframe.style.border = "0";
//   iframe.style.margin = "0";
//   iframe.style.padding = "0";
//   iframe.style.display = "block";
//   iframe.style.overflow = "hidden";

//   iframe.setAttribute("frameBorder", "0");
//   iframe.setAttribute("scrolling", "no");
//   iframe.setAttribute("title", "Advertisement");

//   container.appendChild(iframe);

//   const iframeDocument =
//     iframe.contentDocument || iframe.contentWindow.document;

//   iframeDocument.open();

//   iframeDocument.write(`
//     <!DOCTYPE html>
//     <html>
//       <head>
//         <meta
//           name="viewport"
//           content="width=${width}, initial-scale=1.0"
//         />

//         <style>
//           html,
//           body {
//             margin: 0;
//             padding: 0;
//             width: ${width}px;
//             height: ${height}px;
//             overflow: hidden;
//             background: transparent;
//           }
//         </style>
//       </head>

//       <body>
//         <script>
//           window.atOptions = {
//             key: "${key}",
//             format: "iframe",
//             height: ${height},
//             width: ${width},
//             params: {}
//           };
//         <\/script>

//         <script src="${src}" async><\/script>
//       </body>
//     </html>
//   `);

//   iframeDocument.close();

//   return iframe;
// }

// /* =========================================================
//    PROFITABLE RATE
// ========================================================= */

// function loadProfitableRateAd(container, src) {
//   const script = document.createElement("script");

//   script.src = src;
//   script.async = true;

//   container.appendChild(script);

//   return script;
// }

// /* =========================================================
//    NATIVE BANNER LOADER
// ========================================================= */

// function loadNativeAd(container) {
//   const script = document.createElement("script");

//   script.async = true;
//   script.setAttribute("fetchpriority", "high");
//   script.setAttribute("data-cfasync", "false");
//   script.src = NATIVE_AD.src;

//   const adContainer = document.createElement("div");

//   adContainer.id = NATIVE_AD.containerId;
//   adContainer.className = "w-full";

//   container.appendChild(script);
//   container.appendChild(adContainer);

//   return () => {
//     container.innerHTML = "";
//   };
// }

// /* =========================================================
//    ADS COMPONENT
// ========================================================= */

// const Ads = ({ type }) => {
//   const adRef = useRef(null);

//   useEffect(() => {
//     const container = adRef.current;

//     if (!container || !type) return;

//     // Clear this ad component
//     container.innerHTML = "";

//     /* -----------------------------------------
//        NATIVE BANNER
//     ----------------------------------------- */

//     if (type === "native") {
//       return loadNativeAd(container);
//     }

//     /* -----------------------------------------
//        HIGH REVENUE FORMAT
//     ----------------------------------------- */

//     const highRevenueConfig = AD_CONFIGS[type];

//     if (highRevenueConfig) {
//       loadHighRevenueAd(container, highRevenueConfig);
//     }

//     /* -----------------------------------------
//        PROFITABLE RATE
//     ----------------------------------------- */

//     const profitableRateSrc = PROFITABLE_RATE[type];

//     if (profitableRateSrc) {
//       loadProfitableRateAd(container, profitableRateSrc);
//     }

//     /* -----------------------------------------
//        CLEANUP
//     ----------------------------------------- */

//     return () => {
//       container.innerHTML = "";
//     };
//   }, [type]);

//   /* -----------------------------------------
//      INVALID TYPE
//   ----------------------------------------- */

//   if (!type || (!DIMENSIONS[type] && type !== "native")) {
//     return null;
//   }

//   /* -----------------------------------------
//      RENDER
//   ----------------------------------------- */

//   return (
//     <div
//       ref={adRef}
//       className={`${
//         type === "native"
//           ? "w-full min-h-[120px]"
//           : DIMENSIONS[type]
//       } overflow-hidden`}
//       data-ad-type={type}
//       data-ad-placement="techby"
//     />
//   );
// };

// export default Ads;





































// import { useEffect, useRef } from "react";

// const Ads = () => {
//   const adContainerRef = useRef(null);

//   useEffect(() => {
//     const container = adContainerRef.current;

//     if (!container) return;

//     const script = document.createElement("script");

//     script.settings = {};
//     script.src =
//       "//burdensome-border.com/bnXfVss.duGglS0jYHW/cC/YeGm/9fupZ/UWldkEP/Tdci3JNQD/UmxFMdjcErtuNGzEcJ0-NITlEfynNqQl";

//     script.async = true;
//     script.referrerPolicy = "no-referrer-when-downgrade";

//     container.appendChild(script);

//     return () => {
//       script.remove();
//     };
//   }, []);

//   return (
//     <div className="min-h-screen bg-slate-50 px-4 py-12">
//       <div className="mx-auto max-w-5xl">
//         <h1 className="mb-2 text-2xl font-bold text-slate-900">
//           Advertisements
//         </h1>

//         <p className="mb-8 text-sm text-slate-500">
//           Sponsored content helps support TechBy.
//         </p>

//         <div
//           ref={adContainerRef}
//           className="min-h-[250px] w-full overflow-hidden rounded-lg border border-slate-200 bg-white p-4"
//         />
//       </div>
//     </div>
//   );
// };

// export default Ads;
