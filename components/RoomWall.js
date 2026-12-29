import Image from "next/image";
import Link from "next/link";
import { roomLink, rooms } from "@/content/rooms";
import styles from "./RoomWall.module.css";

// Every room but the two specialities, hung like pictures of different sizes
export default function RoomWall() {
  return (
    <ul className={styles.wall}>
      {rooms.filter((room) => !room.main).map((room) => (
        <li key={room.slug} className={styles[room.slug]}>
          <Link href={roomLink(room)}>
            <span className={styles.picture}>
              <Image src={room.image.src} alt={room.image.alt} fill sizes="(min-width: 64rem) 50vw, 100vw" style={{ objectPosition: room.position }} />
            </span>
            <span className={styles.name}>{room.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
