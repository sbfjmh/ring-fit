// Modified for deployment at /ring-fit/ on miniturtle.dpdns.org:

// added trailing slash to production publicPath (original: '/ring-fit').

module.exports = {

  publicPath: process.env.NODE_ENV === 'production'

    ? '/ring-fit/'

    : '/'

}
