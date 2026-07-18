import { services } from "../data/services";

function Services() {
  return (
    <section>
      <h2>Our Services</h2>

      <div>
        {services.map((service) => (
          <article key={service.id}>
            <span>{service.icon}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Services;