export default function Projects({ image, title, description, href }) {
  return (
    <article className="project">
      <img src={image} alt="Photo of Sai used for this portfolio card" />
      <div className="project-body">
        <h3>{title}</h3>
        <p>{description}</p>
        <a href={href}>View this page <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  );
}
