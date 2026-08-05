// export const buildAnalytics = (
//   data: any,
//   sla: any
// ) => {

//   if (!data) return null;

//   return {

//     fcpPass:
//       data.firstContentFulPaint <= sla.fcp,

//     lcpPass:
//       data.lastContentFulPaint <= sla.lcp,

//     clsPass:
//       data.cumulativeLayoutShift <= sla.cls,

//     tbtPass:
//       data.totalBlockingTime <= sla.tbt,

//     siPass:
//       data.speedIndex <= sla.si,

//     ttiPass:
//       data.timeToInteractive <= sla.tti,

//     performance:
//       Math.round(
//         (data.performanceScore || 0) * 100
//       ),

//     accessibility:
//       Math.round(
//         (data.accessibility || 0) * 100
//       ),

//     seo:
//       Math.round(
//         (data.seo || 0) * 100
//       ),

//     bestPractices:
//       Math.round(
//         (data.bestPractices || 0) * 100
//       ),

//   };
// };

// export const buildAnalytics = (
//   data: any,
//   sla: any
// ) => {

//   if (!data) return null;

//   return {

//     // actual values
//     fcp: data.firstContentFulPaint,
//     lcp: data.lastContentFulPaint,
//     cls: data.cumulativeLayoutShift,
//     tbt: data.totalBlockingTime,
//     si: data.speedIndex,
//     tti: data.timeToInteractive,

//     // sla values
//     fcpTarget: sla.fcp,
//     lcpTarget: sla.lcp,
//     clsTarget: sla.cls,
//     tbtTarget: sla.tbt,
//     siTarget: sla.si,
//     ttiTarget: sla.tti,

//     // pass fail
//     fcpPass:
//       data.firstContentFulPaint <= sla.fcp,

//     lcpPass:
//       data.lastContentFulPaint <= sla.lcp,

//     clsPass:
//       data.cumulativeLayoutShift <= sla.cls,

//     tbtPass:
//       data.totalBlockingTime <= sla.tbt,

//     siPass:
//       data.speedIndex <= sla.si,

//     ttiPass:
//       data.timeToInteractive <= sla.tti,

//     // lighthouse scores
//     performance:
//       Math.round(
//         (data.performanceScore || 0) * 100
//       ),

//     accessibility:
//       Math.round(
//         (data.accessibility || 0) * 100
//       ),

//     seo:
//       Math.round(
//         (data.seo || 0) * 100
//       ),

//     bestPractices:
//       Math.round(
//         (data.bestPractices || 0) * 100
//       ),

//   };
// };

export const buildAnalytics = (
  data: any,
  sla: any
) => {

  if (!data) return null;

  return {

    performance:
      Math.round(
        (data.performanceScore || 0) * 100
      ),

    accessibility:
      Math.round(
        (data.accessibility || 0) * 100
      ),

    seo:
      Math.round(
        (data.seo || 0) * 100
      ),

    bestPractices:
      Math.round(
        (data.bestPractices || 0) * 100
      ),

    // FCP
    fcpValue:
      data.firstContentFulPaint,

    fcpTarget:
      sla.fcp,

    fcpPass:
      data.firstContentFulPaint <= sla.fcp,

    // LCP
    lcpValue:
      data.lastContentFulPaint,

    lcpTarget:
      sla.lcp,

    lcpPass:
      data.lastContentFulPaint <= sla.lcp,

    // CLS
    clsValue:
      data.cumulativeLayoutShift,

    clsTarget:
      sla.cls,

    clsPass:
      data.cumulativeLayoutShift <= sla.cls,

    // TBT
    tbtValue:
      data.totalBlockingTime,

    tbtTarget:
      sla.tbt,

    tbtPass:
      data.totalBlockingTime <= sla.tbt,

    // SI
    siValue:
      data.speedIndex,

    siTarget:
      sla.si,

    siPass:
      data.speedIndex <= sla.si,

    // TTI
    ttiValue:
      data.timeToInteractive,

    ttiTarget:
      sla.tti,

    ttiPass:
      data.timeToInteractive <= sla.tti,

  };
};