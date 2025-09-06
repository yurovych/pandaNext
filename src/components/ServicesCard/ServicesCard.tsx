'use client'

import React from "react";
import styles from './ServicesCard.module.scss';
import {useAppDispatch, useAppSelector} from '@/hooks';
import {useEffect, useState} from 'react';
import {ServiceCardType} from "@/types/types";
import {setCurrentServiceId} from "@/slices/current";

type ServiceCardProps = {
    card: ServiceCardType;
};

const ServicesCard: React.FC<ServiceCardProps> = ({card}) => {
    const dispatch = useAppDispatch();

    const currentServiceId = useAppSelector(
        (state) => state.current.currentServiceId
    );

    const [isShown, setIsShown] = useState(true);

    useEffect(() => {
        setIsShown(card.id !== currentServiceId);
    }, [currentServiceId, card.id]);

    const handleMoreDetails = () => {
        dispatch(setCurrentServiceId(card.id));

        setIsShown(!isShown);
    };

    const handleLessDetails = () => {
        dispatch(setCurrentServiceId(null));

        setIsShown(!isShown);
    };

    return (
        <article className={`${styles.cardWrapper} ${isShown && styles.spinCard}`}>
            {isShown ? (
                <div onClick={handleMoreDetails} className={`${styles.card} `}>
                    <div className={styles.card__photo}>
                        <img
                            className={styles.card__photoItself}
                            src={card.photo}
                            alt='foto'
                        />
                    </div>

                    <div className={styles.card__textContent}>
                        <p className={styles.card__title}>{card.title}</p>

                        <div className={styles.card__details}>
                            <div className={styles.price}>
                                <h3 className={styles.price__priceText}>{`${Number(
                                    card.price
                                ).toFixed(0)}₴`}</h3>
                                {card.hourly && (
                                    <>
                                        <h3 className={styles.price__priceText}>
                                            &nbsp;/
                                            {
                                                <img
                                                    className={styles.price__clockIco}
                                                    src='/icons/clock-ico.svg'
                                                    alt='clock-ico'
                                                />
                                            }
                                            1 Hour
                                        </h3>
                                    </>
                                )}
                            </div>

                            <p className={styles.detailsLink}>Details</p>
                        </div>
                    </div>
                </div>
            ) : (
                <div onClick={handleLessDetails} className={styles.details}>
                    <div className={styles.details__content}>
                        <h3 className={styles.details__title}>{card.title}</h3>
                        <div className={styles.details__description}>
                            <h5>{card.details_block1}</h5>
                            <h5>{card.details_block2}</h5>
                        </div>
                    </div>

                    <div className={styles.details__bottom}>
                        <div className={styles.price}>
                            <h3 className={styles.price__priceText}>{`${Number(
                                card.price
                            ).toFixed(0)}₴`}</h3>
                            {card.hourly && (
                                <>
                                    <h3 className={styles.price__priceText}>
                                        &nbsp;/
                                        {
                                            <img
                                                className={styles.price__clockIco}
                                                src='/icons/clock-ico.svg'
                                                alt='clock-ico'
                                            />
                                        }
                                        1 Hour
                                    </h3>
                                </>
                            )}
                        </div>
                        <p className={styles.detailsLink}>Close</p>
                    </div>
                </div>
            )}
        </article>
    );
};

export default ServicesCard;
