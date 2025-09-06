'use client'

import React from "react";
import "@/styles/_main.scss";
import {Mulish} from 'next/font/google'
import Header from "@/components/Header";
import {Provider} from 'react-redux';
import {store} from "@/store";

const mulish = Mulish({
    weight: ['400', '500', '600', '700'],
    subsets: ['latin'],
    display: 'swap', // Покращений UX, - Забезпечує резервне завантаження, дозволяючи показувати текст із fallback-шрифтом, поки головний шрифт не завантажиться
})

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <Provider store={store}>
            <html lang="en" className={mulish.className}>
            <body>
            <Header/>
            {children}
            </body>
            </html>
        </Provider>
    );
}
