import styles from './Navigation.module.scss';
import Link from "next/link";

const Navigation = () => {


    enum NavPaths {
        HOME = '/',
        ABOUTUS = '/about',
        PORTFOLIO = '/portfolio',
    }

    return (
        <>
            <Link
                href={NavPaths.HOME}
                className={styles.link}
            >
                Home
            </Link>

            <Link
                href={NavPaths.ABOUTUS}
                className={styles.link}
            >
                About Us
            </Link>
            <Link
                href={NavPaths.PORTFOLIO}
                className={styles.link}
            >
                Portfolio
            </Link>
        </>
    );
};

export default Navigation;
