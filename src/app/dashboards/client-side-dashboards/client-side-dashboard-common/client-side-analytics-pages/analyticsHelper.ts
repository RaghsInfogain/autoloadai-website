export const buildAnalytics = (
 metrics:any
)=>{
 const performance =
  Math.round(
   (metrics.performanceScore || 0)
   * 100
 );

 const accessibility =
  Math.round(
   (metrics.accessibility || 0)
   * 100
 );

 const bestPractices =
  Math.round(
   (metrics.bestPractices || 0)
   * 100
 );

 const seo =
  Math.round(
   (metrics.seo || 0)
   * 100
 );

 return {
   performance,
   accessibility,
   bestPractices,
   seo
 };
};