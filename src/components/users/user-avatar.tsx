import Image from "next/image";
import type { User } from "@/types/user";

type UserAvatarProps = {
  user: Pick<User, "firstName" | "lastName" | "image">;
  size?: number;
};

export function UserAvatar({ user, size = 44 }: UserAvatarProps) {
  return (
    <Image
      className="user-avatar"
      src={user.image}
      alt={`${user.firstName} ${user.lastName}`}
      width={size}
      height={size}
      sizes={`${size}px`}
    />
  );
}
