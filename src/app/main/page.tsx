import Header from "@/components/Header/Header";
import styles from "./page.module.css";

export default function Main() {
  return (
    <div
      className={`${styles.container} w-full max-w-[1160px] mx-auto px-4

  `}
    >
      <Header />
    </div>
  );
}
