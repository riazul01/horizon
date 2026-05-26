import Avatar1 from "assets/images/avatars/avatar1.png";
import Avatar2 from "assets/images/avatars/avatar2.png";
import Avatar3 from "assets/images/avatars/avatar3.png";
import Avatar4 from "assets/images/avatars/avatar4.png";
import Avatar5 from "assets/images/avatars/avatar5.png";

export interface TeamMemberProps {
  id: number | string;
  name: string;
  role: string;
  avatar: string;
  link: string;
}

export const teamMembersData: TeamMemberProps[] = [
  {
    id: 1,
    name: "Jason Statham",
    role: "Web Developer",
    avatar: Avatar1,
    link: "#!",
  },
  {
    id: 2,
    name: "Christian Mad",
    role: "Product Designer",
    avatar: Avatar2,
    link: "#!",
  },
  {
    id: 3,
    name: "Tom Holland",
    role: "Content Creator",
    avatar: Avatar3,
    link: "#!",
  },
  {
    id: 4,
    name: "Michael B. Jordan",
    role: "Marketing Specialist",
    avatar: Avatar4,
    link: "#!",
  },
  {
    id: 5,
    name: "Robert Pattinson",
    role: "Motion Designer",
    avatar: Avatar5,
    link: "#!",
  },
];
