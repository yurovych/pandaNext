export type ServiceCardType = {
    id: number;
    title: string;
    details_block1: string;
    details_block2: string;
    details_block3: string;
    photo: string;
    price: number;
    hourly: boolean;
};

export type UserMessageType = {
    id: number;
    name: string;
    email: string;
    phone_number?: string;
    message: string;
    created_at: string;
    status: string;
};
