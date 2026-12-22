import type { ReactNode } from "react";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
};

function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: PageHeaderProps) {

  return (
    <header className="page-header">

      <div className="page-header-info">

        {eyebrow && (
          <p className="eyebrow">
            {eyebrow}
          </p>
        )}

        <h1>{title}</h1>

        {description && (
          <p className="page-header-description">
            {description}
          </p>
        )}

      </div>

      {action && (
        <div className="page-header-action">
          {action}
        </div>
      )}

    </header>
  );
}

export default PageHeader;