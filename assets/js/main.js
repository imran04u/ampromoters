$(document).ready(function () {

  var $overlay = $('#lightboxOverlay');
  var $content = $('#lightboxContent');
  var $galleryItems = $('.gallery-grid .gallery-item');
  var currentGalleryIndex = -1;

  function openLightbox(type, src) {
    $content.empty();
    $overlay.toggleClass('lightbox-overlay-white', type === 'image-white');
    $overlay.toggleClass('lightbox-gallery-active', currentGalleryIndex !== -1 && type === 'image');

    if (type === 'image' || type === 'image-white') {
      $content.append($('<img>').attr('src', src).attr('alt', ''));
    } else if (type === 'video') {
      var $video = $('<video controls autoplay></video>').attr('src', src);
      $content.append($video);
    }

    $overlay.addClass('active');
  }

  function closeLightbox() {
    $overlay.removeClass('active lightbox-overlay-white lightbox-gallery-active');
    currentGalleryIndex = -1;
    $content.find('video').each(function () {
      this.pause();
    });
    $content.empty();
  }

  function showGalleryImage(index) {
    currentGalleryIndex = (index + $galleryItems.length) % $galleryItems.length;
    openLightbox('image', $galleryItems.eq(currentGalleryIndex).attr('href'));
  }

  $galleryItems.on('click', function (e) {
    e.preventDefault();
    showGalleryImage($galleryItems.index(this));
  });

  $('#lightboxPrev').on('click', function () {
    if (currentGalleryIndex !== -1) showGalleryImage(currentGalleryIndex - 1);
  });

  $('#lightboxNext').on('click', function () {
    if (currentGalleryIndex !== -1) showGalleryImage(currentGalleryIndex + 1);
  });

  $('.layout-image-item').on('click', function (e) {
    e.preventDefault();
    currentGalleryIndex = -1;
    openLightbox('image-white', $(this).attr('href'));
  });

  $('.video-item').on('click', function (e) {
    e.preventDefault();
    currentGalleryIndex = -1;
    openLightbox('video', $(this).attr('href'));
  });

  $('.contact-form').on('submit', function (e) {
    e.preventDefault();
    alert('Thank you! This is a static demo form — connect it to your backend or a form service to receive submissions.');
    this.reset();
  });

  $('#lightboxClose').on('click', closeLightbox);

  $overlay.on('click', function (e) {
    if (e.target === this) {
      closeLightbox();
    }
  });

  $(document).on('keydown', function (e) {
    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowLeft' && currentGalleryIndex !== -1) {
      showGalleryImage(currentGalleryIndex - 1);
    } else if (e.key === 'ArrowRight' && currentGalleryIndex !== -1) {
      showGalleryImage(currentGalleryIndex + 1);
    }
  });

});
