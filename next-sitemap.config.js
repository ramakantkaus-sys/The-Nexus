/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://theparadox.online',
  generateRobotsTxt: true,
  changefreq: 'weekly',
  priority: 0.7,
  exclude: ['/api/*'],
  robotsTxtOptions: {
    policies: [{ userAgent: '*', allow: '/' }],
    additionalSitemaps: ['https://theparadox.online/sitemap.xml'],
  },
}
