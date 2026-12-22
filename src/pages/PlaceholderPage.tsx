type Props = {
  title: string;
  description: string;
};

function PlaceholderPage({
  title,
  description,
}: Props) {
  return (
    <div className="placeholder-page">

      <p className="eyebrow">
        GOVERNANCE MODULE
      </p>

      <h1>{title}</h1>

      <p>{description}</p>

      <div className="placeholder-card">
        <div className="placeholder-symbol">
          +
        </div>

        <h3>Module development area</h3>

        <p>
          The interface and functionality for this module
          will be implemented here.
        </p>
      </div>

    </div>
  );
}

export default PlaceholderPage;