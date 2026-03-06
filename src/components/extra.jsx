

import StatCard from "../components/StatCard";
import {
  BookOpen,
  Users,
  User,
  Trophy,
} from "lucide-react";

function Dashboard() {
  const stats = [
    {
      icon: BookOpen,
      value: 6,
      title: "Enrolled Courses",
      subtitle: "Current Semester",
      bgColor: "#E6EEFF",
      iconColor: "#2563EB",
    },
    {
      icon: Users,
      value: 18,
      title: "Weekly Classes",
      subtitle: "Total lecture hours",
      bgColor: "#F3E8FF",
      iconColor: "#9333EA",
    },
    {
      icon: User,
      value: 5,
      title: "My Instructors",
      subtitle: "Active this term",
      bgColor: "#E8F8F1",
      iconColor: "#16A34A",
    },
    {
      icon: Trophy,
      value: "3.82",
      title: "Current GPA",
      subtitle: "Last semester result",
      bgColor: "#FFF4E0",
      iconColor: "#F59E0B",
    },
  ];

  return (
    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
      {stats.map((item, index) => (
        <StatCard
          key={index}
          icon={item.icon}
          value={item.value}
          title={item.title}
          subtitle={item.subtitle}
          bgColor={item.bgColor}
          iconColor={item.iconColor}
        />
      ))}
    </div>
  );
}

export default Dashboard;