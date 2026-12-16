import Image from "next/image";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={`${styles.header} flex pt-[40px] lg:pt-[50px]`}>
      <div className={styles.content}>
        <Image src="/logo.png" alt="logo" width={220} height={35} />
        <p className={`text-[18px] opacity-50 mt-[15px] hidden md:block`}>
          Онлайн-тренировки для занятий дома
        </p>
      </div>
      <button
        className={`${styles.button} bg-primary rounded-[46px] px-[26px] py-[16px] text-[18px]`}
      >
        Войти
      </button>
    </header>
  );
}
