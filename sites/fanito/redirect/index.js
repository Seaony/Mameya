export default {
  fetch(request) {
    const url = new URL(request.url);
    url.protocol = 'https:';
    url.host = 'fanito.mameya.app';
    return Response.redirect(url, 301);
  },
};
