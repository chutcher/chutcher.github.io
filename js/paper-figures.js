/*
  Figures for the rotating mosaic at the top of the Projects page.

  To add a figure:
    1. Save the original in img/paper-figures/ and a web-sized copy in
       img/paper-figures/web/ (about 1200 pixels wide for wide figures,
       700 for compact ones; .webp, .png or .jpg all work).
    2. Add a line to the matching list below, like this:
       { src: "img/paper-figures/web/smith2027.webp",
         alt: "What the figure shows, in one sentence",
         link: "https://doi.org/...",
         caption: "Smith et al., Journal 2027" },

  WIDE figures (landscape, multi-panel) rotate through the two large tiles.
  COMPACT figures (single panels, roughly square or tall) rotate through the small tiles.

  "alt"     a short description of what the figure shows, for screen readers.
  "link"    optional: clicking the figure opens this page (e.g. the paper's DOI).
  "caption" optional: a short credit shown when someone hovers over the figure.
  "fit"     optional: figures are shown whole by default; use  fit: "cover"
            to fill the tile edge to edge instead (crops the edges).
*/
window.PAPER_FIGURES = {
  wide: [
    { src: "img/paper-figures/web/bachman2026_2.webp",
      alt: "EEG classification accuracy over time for face perception and face value, with temporal generalization matrices",
      link: "https://doi.org/10.1016/j.neuroimage.2026.122230",
      caption: "Bachman et al., NeuroImage 2026" },
    { src: "img/paper-figures/web/wilson2026.webp",
      alt: "Daily smartphone tasks and surveys over 84 days, with a correlation matrix of cognitive task measures",
      link: "https://doi.org/10.1126/sciadv.aea8697",
      caption: "Wilson & Hutcherson, Science Advances 2026" },
    { src: "img/paper-figures/web/hajihosseini2021_1.webp",
      alt: "Model of taste and health attribute signals feeding an evidence accumulation process, with example signal traces",
      link: "https://doi.org/10.7554/eLife.60874",
      caption: "HajiHosseini & Hutcherson, eLife 2021" },
    { src: "img/paper-figures/web/hutcherson2022elife_1.webp",
      alt: "Diagram of a choice model in which tastiness and healthiness are weighted and accumulated to a decision threshold",
      link: "https://doi.org/10.7554/eLife.65661",
      caption: "Hutcherson & Tusche, eLife 2022" },
    { src: "img/paper-figures/web/janet2022.webp",
      alt: "Three cortical gradients with histograms comparing participants with normal and higher body mass index",
      link: "https://doi.org/10.1073/pnas.2314224121",
      caption: "Janet et al., PNAS 2024" },
    { src: "img/paper-figures/web/roberts2022_3.webp",
      alt: "EEG scalp maps and difference waves tracking subjective affect and decision value over time",
      link: "https://doi.org/10.1037/emo0001347",
      caption: "Roberts et al., Emotion 2024" },
    { src: "img/paper-figures/web/roberts2024_2.webp",
      alt: "Computational model fits to out-of-sample choice and response time data in happy and unhappy galleries",
      link: "https://doi.org/10.1037/emo0001347",
      caption: "Roberts et al., Emotion 2024" },
    { src: "img/paper-figures/web/tusche2018elife_1.webp",
      alt: "Pipeline for decoding food attributes from brain activity patterns with a support vector machine",
      link: "https://doi.org/10.7554/eLife.31185",
      caption: "Tusche & Hutcherson, eLife 2018" }
  ],
  compact: [
    { src: "img/paper-figures/web/bachman2026_1.webp",
      alt: "EEG scalp topographies for face and color perception and value, and overall value",
      link: "https://doi.org/10.1016/j.neuroimage.2026.122230",
      caption: "Bachman et al., NeuroImage 2026" },
    { src: "img/paper-figures/web/hajihosseini2021_2.webp",
      alt: "ERP scalp maps of tastiness signals at 400 to 700 ms under natural, health, and decrease conditions",
      link: "https://doi.org/10.7554/eLife.60874",
      caption: "HajiHosseini & Hutcherson, eLife 2021" },
    { src: "img/paper-figures/web/hutcherson2015neuron.webp",
      alt: "Brain maps of vmPFC, ventral striatum, and right TPJ activity linked to value for self and other",
      link: "https://doi.org/10.1016/j.neuron.2015.06.031",
      caption: "Hutcherson et al., Neuron 2015" },
    { src: "img/paper-figures/web/hutcherson2022elife_2.webp",
      alt: "Brain slice at x = -54 showing activation in lateral prefrontal cortex",
      link: "https://doi.org/10.7554/eLife.65661",
      caption: "Hutcherson & Tusche, eLife 2022" },
    { src: "img/paper-figures/web/roberts2024_1.webp",
      alt: "Illustration of a computational model in which accumulated affect sets the value of an offer",
      link: "https://doi.org/10.1037/emo0001347",
      caption: "Roberts et al., Emotion 2024" }
  ]
};
