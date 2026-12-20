
const partners = [
  "PARTNER 01",
  "PARTNER 02",
  "PARTNER 03",
  "PARTNER 04",
  "PARTNER 05",
  "PARTNER 06",
  "PARTNER 07",
  "PARTNER 08",
];

function Partners() {
  return (
    <section className="partners" id="partners">
      <div className="container">

        <div className="partners__heading">
          <span className="section-label">
            НАШЕ ОКРУЖЕНИЕ
          </span>

          <h2>
            Нам <span>доверяют</span>
          </h2>

          <p>
            Развиваем сотрудничество с компаниями,
            организациями и деловыми объединениями.
          </p>
        </div>

        <div className="partners__grid">
          {partners.map((partner, index) => (
            <div className="partner-logo" key={partner}>
              <span className="partner-logo__symbol">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="partner-logo__name">
                {partner}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Partners;
