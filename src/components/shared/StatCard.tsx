import type {
  LucideIcon,
} from "lucide-react";

import Card from "../ui/Card";

type StatCardColor =
  | "purple"
  | "blue"
  | "orange"
  | "red";

type StatCardProps = {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
  color: StatCardColor;
};

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  color,
}: StatCardProps) {

  return (
    <Card className="stat-card">

      <div className="stat-card-top">

        <span>{title}</span>

        <div className={`stat-icon ${color}`}>
          <Icon size={19} />
        </div>

      </div>

      <h2>{value}</h2>

      <p>{description}</p>

    </Card>
  );
}

export default StatCard;