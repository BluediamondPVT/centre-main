"use client";

export default function NonBlockingStyles() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&display=swap"
        media="print"
        onLoad={(e) => {
          e.currentTarget.media = "all";
        }}
      />
      <link
        rel="stylesheet"
        href="/assets/css/fontawesome.min.css"
        media="print"
        onLoad={(e) => {
          e.currentTarget.media = "all";
        }}
      />
      <link
        rel="stylesheet"
        href="/assets/css/animation.css"
        media="print"
        onLoad={(e) => {
          e.currentTarget.media = "all";
        }}
      />
      <link
        rel="stylesheet"
        href="/assets/css/swiper.min.css"
        media="print"
        onLoad={(e) => {
          e.currentTarget.media = "all";
        }}
      />
    </>
  );
}
