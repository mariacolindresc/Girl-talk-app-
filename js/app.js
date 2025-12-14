var app = new Framework7({
  el: '#app',
  name: 'Girl Talk',
  theme: 'auto',
  routes: [
    { path: '/', url: './pages/home.html' },
    { path: '/home/', url: './pages/home.html' },
    { path: '/episodes/', url: './pages/episodes.html' },
    
    { path: '/merch/', url: './pages/merch.html' },
    { path: '/about/', url: './pages/about.html' },
    { path: '/contact/', url: './pages/contact.html' },
    { path: '/login/', url: './pages/login.html' },
  ],
});


var mainView = app.views.create('.view-main', {
  url: '/'
});
