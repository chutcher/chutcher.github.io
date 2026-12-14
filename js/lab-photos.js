/*
  Photos for the gallery at the top of the People page.

  To add a photo:
    1. Put a web-sized copy in the img/gallery/ folder
       (about 1100 pixels wide for group shots, 600 for headshots).
    2. Add a line to the matching list below, like this:
       { src: "img/gallery/holiday-party-2025.jpg", alt: "Lab members at the 2025 holiday party" },

  GROUP photos (landscape) rotate through the two large tiles.
  PORTRAIT photos (headshots, tall shots) rotate through the small tiles.

  "alt" is a short description for people using screen readers.
  Optional: add  focus: "50% 20%"  to keep faces in view when a photo is cropped
  (first number = left-to-right, second = top-to-bottom).
*/
window.LAB_PHOTOS = {
  group: [
    { src: "img/gallery/archery.jpg", alt: "Lab members posing with bows at an archery outing" },
    { src: "img/gallery/archery-tag.jpg", alt: "Lab members in masks with bows after a game of archery tag" },
    { src: "img/gallery/games.jpg", alt: "Lab members playing a board game around a table" },
    { src: "img/gallery/lab-2026.jpg", alt: "Group photo of the lab in 2026" },
    { src: "img/gallery/lunch.jpg", alt: "Lab members sharing lunch at a restaurant" },
    { src: "img/gallery/sleeping-on-the-job.jpg", alt: "A lab member napping in a desk chair in the lab", focus: "45% 60%" }
  ],
  portrait: [
    { src: "img/gallery/cendri.jpg", alt: "Cendri Hutcherson" },
    { src: "img/gallery/daniel.jpg", alt: "Daniel Wilson" },
    { src: "img/gallery/haoyu.jpg", alt: "Haoyu Zhang with a cat", focus: "60% 50%" },
    { src: "img/gallery/hyuna.jpg", alt: "Hyuna Cho under cherry blossoms" },
    { src: "img/gallery/jacob.jpg", alt: "Jacob Koudys", focus: "50% 25%" },
    { src: "img/gallery/matthew.jpg", alt: "Matthew Bachman" },
    { src: "img/gallery/mostafa.jpg", alt: "Mostafa Miandari Hossein" },
    { src: "img/gallery/winston.jpg", alt: "Winston Ukpong" },
    { src: "img/gallery/yang.jpg", alt: "Yi Yang Teoh" },
    { src: "img/gallery/eddie-yuen.JPG", alt: "Eddie Yuen", focus: "42% 50%" },
    { src: "img/gallery/sandy.jpg", alt: "Sandy Luu", focus: "50% 35%" },
    { src: "img/gallery/jacy.jpg", alt: "Caojun (Jacy) Wang", focus: "50% 40%" },
    { src: "img/gallery/presenting.jpg", alt: "Two lab members taking a selfie at a talk", focus: "40% 85%" }
  ]
};
