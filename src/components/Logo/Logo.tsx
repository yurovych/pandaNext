import styles from './Logo.module.scss';
import Link from "next/link";
import _Logo from '#/icons/logo_panda52x52.svg';
import Image from "next/image";

const Logo = () => {
  return (
    <Link href={'/'} className={styles.logo}>
      <Image width={52} height={52} src={_Logo} alt='logo-ico' />

      <div className={styles.logo__text}>
        <p className={styles.logo__text_top}>PANDA</p>
        <p className={styles.logo__text_bottom}>RECORDS</p>
      </div>
    </Link>
  );
};

export default Logo;