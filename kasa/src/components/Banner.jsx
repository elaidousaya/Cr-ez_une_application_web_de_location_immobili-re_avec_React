function Banner({ image = '/banner-home.jpg', title = 'Chez vous, partout et ailleurs' }) {
  return (
    <section className="banner">
      <img
        src={image}
        alt="Banner"
      />
      {title && <h1 className="banner__title">{title}</h1>}
    </section>
  );
}

export default Banner;
