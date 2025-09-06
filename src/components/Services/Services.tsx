import React from "react";
import {ServiceCardType} from "@/types/types";
import ServicesCard from "@/components/ServicesCard";

interface ServicesProps {
    servicesData: ServiceCardType[]
}

const Services: React.FC<ServicesProps> = ({servicesData}) => {
    return (
        <>
            {servicesData?.map((card) => (
                <ServicesCard card={card} key={card.id}/>
            ))}
        </>
    );
};

export default Services;
