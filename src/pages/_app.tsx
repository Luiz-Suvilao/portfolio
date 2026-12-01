import { ThemeProviderWrapper } from '../hooks/theme';
import { NextIntlClientProvider } from 'next-intl';
import ptBR from '../messages/pt-BR.json';
import en from '../messages/en.json';

import '../styles/globals.scss';

function MyApp({Component, pageProps, router}) {
    const messages = router.locale === 'en' ? en : ptBR;
    return (
        <ThemeProviderWrapper>
            <NextIntlClientProvider locale={router.locale || 'pt-BR'} messages={messages}>
                <Component {...pageProps} />
            </NextIntlClientProvider>
        </ThemeProviderWrapper>
    )
}

export default MyApp
