/* Rotating image mosaic, used on the People and Projects pages.

   The mosaic element names its image list with data-source, e.g.
     <div class="photo-mosaic" data-source="LAB_PHOTOS">     (js/lab-photos.js)
     <div class="photo-mosaic" data-source="PAPER_FIGURES">  (js/paper-figures.js)
   Each tile names which list it draws from with data-kind (e.g. "group",
   "portrait", "wide", "compact"). Every few seconds one tile cross-fades to an
   image from its list that is not currently showing. */
(function () {
  var gallery = document.querySelector('.photo-mosaic');
  if (!gallery) return;
  var data = window[gallery.getAttribute('data-source') || 'LAB_PHOTOS'] || {};

  var INTERVAL = 3200;   // ms between swaps
  var FADE = 900;        // must match the CSS transition
  var tiles = Array.prototype.slice.call(gallery.querySelectorAll('.tile'));
  var pauseBtn = gallery.querySelector('.mosaic-pause');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var showing = [];      // image index shown in each tile
  var lastTile = -1;
  var timer = null;

  function kind(tile) { return tile.getAttribute('data-kind'); }
  function pool(tile) { return data[kind(tile)] || []; }

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // One image (or colored placeholder), optionally wrapped in a link
  function makeLayer(p) {
    var media;
    if (p.src) {
      media = document.createElement('img');
      media.src = p.src; media.alt = p.alt || ''; media.decoding = 'async';
      if (p.focus) media.style.objectPosition = p.focus;
      if (p.fit) media.style.objectFit = p.fit;
    } else {
      media = document.createElement('div');
      media.className = 'placeholder';
      media.style.background = p.color || '#ccc';
      media.setAttribute('role', 'img');
      media.setAttribute('aria-label', p.label || 'Placeholder');
      media.innerHTML = '<span>' + (p.label || '') + '</span>';
    }
    var layer = media;
    if (p.link) {
      layer = document.createElement('a');
      layer.href = p.link;
      if (p.title) layer.title = p.title;
      layer.appendChild(media);
      if (p.caption) {
        var cap = document.createElement('span');
        cap.className = 'tile-caption';
        cap.textContent = p.caption;
        layer.appendChild(cap);
      }
    }
    layer.classList.add('layer');
    return layer;
  }

  function visible(tile) { return tile.offsetParent !== null; }

  // Start: each tile gets a different image from its own list
  var queues = {}, used = {};
  tiles.forEach(function (tile, i) {
    var k = kind(tile), list = pool(tile);
    if (!list.length) return;
    if (!queues[k]) { queues[k] = shuffle(list.map(function (_, n) { return n; })); used[k] = 0; }
    var idx = queues[k][used[k]++ % list.length];
    showing[i] = idx;
    var layer = makeLayer(list[idx]);
    layer.classList.add('on');
    tile.appendChild(layer);
  });

  function sameKindVisible(k) {
    return tiles.filter(function (o) { return visible(o) && kind(o) === k; });
  }

  function swap() {
    // only tiles whose list has a spare image can change
    var candidates = tiles.filter(function (t) {
      return visible(t) && pool(t).length > sameKindVisible(kind(t)).length;
    });
    if (!candidates.length) return;
    var tile, ti;
    do { tile = candidates[Math.floor(Math.random() * candidates.length)]; ti = tiles.indexOf(tile); }
    while (ti === lastTile && candidates.length > 1);
    lastTile = ti;

    var list = pool(tile);
    var onScreen = sameKindVisible(kind(tile)).map(function (o) { return showing[tiles.indexOf(o)]; });
    var choices = [];
    for (var i = 0; i < list.length; i++) if (onScreen.indexOf(i) === -1) choices.push(i);
    var idx = choices[Math.floor(Math.random() * choices.length)];
    showing[ti] = idx;

    var old = tile.querySelector('.layer.on');
    var next = makeLayer(list[idx]);
    var img = next.tagName === 'IMG' ? next : next.querySelector('img');
    var show = function () {
      tile.appendChild(next);
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { next.classList.add('on'); });
      });
      setTimeout(function () { if (old) old.remove(); }, FADE + 50);
    };
    // wait for the image to load so the fade never shows a blank tile
    if (!img || img.complete) show(); else { img.onload = show; img.onerror = show; }
  }

  function start() { if (!timer) timer = setInterval(swap, INTERVAL); }
  function stop() { clearInterval(timer); timer = null; }

  function setPaused(paused) {
    gallery.classList.toggle('is-paused', paused);
    if (pauseBtn) {
      pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
      pauseBtn.querySelector('.label').textContent = paused ? 'Play' : 'Pause';
    }
    paused ? stop() : start();
  }

  if (pauseBtn) {
    pauseBtn.addEventListener('click', function () {
      setPaused(!gallery.classList.contains('is-paused'));
    });
  }

  // Stop when the tab is hidden; respect "reduce motion"
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop();
    else if (!gallery.classList.contains('is-paused') && !reduceMotion.matches) start();
  });

  if (reduceMotion.matches) {
    gallery.classList.add('reduced-motion');
  } else {
    setPaused(false);
  }
})();
