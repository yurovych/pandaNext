import Services from "@/components/Services";
import {ServiceCardType} from "@/types/types";
import styles from './page.module.scss';


export const metadata = {
    title: 'Home Page | Panda Records',
    description: 'Panda Records, pafe with information about fountder, team, and more.',
    icons: {
        icon: '/icons/favicon.png',
    },
};

const Home = async () => {
    let services: ServiceCardType[] = [];
    let errorMessage: string | null = null;

    try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/services`, {
            next: {revalidate: 60}
        })

        if (!response.ok) {
            throw new Error(`HTTP Error! Status: ${response.status} ${response.statusText}`);
        }
        services = await response.json();

    } catch (error: any) {
        console.error('Помилка під час завантаження сервісів:', error);
        errorMessage = error.message || 'Сталася несподівана помилка.';

    }
    console.log(services, 'services')


    return (
        <div>
            <p>
                Home
            </p>
            <div className={styles.servicesWrapper}>
                <section className={styles.services}>
                    <div className={styles.services__cardstabletDesktop}>
                        {errorMessage
                            ? <p>Services fetch error</p>
                            : <Services servicesData={services}/>
                        }

                    </div>
                </section>
            </div>

        </div>
    );
}

export default Home;
