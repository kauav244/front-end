import Image from "next/image";
import styles from "./page.module.css";
import { Profile } from "@/components/profile";

export default function Home() {
  return (
    <div>
      <h1>Site criado para disciplina Programação Front-End</h1>
      <Profile/>

    </div>
  );
}
