'use client'

import styles from './Header.module.scss'
import Logo from "@/components/Logo";
import _TikTokIcon from '#/icons/tiktok-white-ico.svg';
import Image from "next/image";
import Link from "next/link";
import Navigation from "@/components/Navigation";


const Header = () => {
    return (
        <div className={styles.headerWrapper}>
            <div className={styles.header}>
                <Logo/>
                <nav style={{fontSize: '18px'}} className={styles.navigationWrapper}>
                    <Navigation/>
                </nav>
                <div className={styles.header__right}>
                    <h3 className={styles.header__link}>
                        Contact Us
                    </h3>

                    <Link
                        className={styles.header__socialIco}
                        href='https://www.tiktok.com/@panda._.record?_t=8s3ITFWiSVK&_r=1'
                        target='_blank'
                        rel='noreferrer'
                    >
                        <Image width={24} height={24} src={_TikTokIcon} alt='tiktok_ico'/>
                    </Link>
                </div>
            </div>

        </div>
    )
};

export default Header;