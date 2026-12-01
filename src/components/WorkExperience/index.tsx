import { useTheme } from "../../hooks/theme";

import InstitutionCard from "../InstitutionCard";

import styles from './workExperince.module.scss';
import { useLocaleText } from "../../hooks/locale";

const WorkExperience = () => {

    const { isDarkTheme } = useTheme();
    const { t } = useLocaleText();

    return (

        <section
            id="experience"
            className={`${styles.container} ${
                isDarkTheme ? styles.dark : styles.light
            }`}
        >

            <div className={styles.content}>

                <span className={styles.badge}>
                    {t("Carreira")}
                </span>

                <h2 className={styles.title}>
                    {t("Experiência Profissional")}
                </h2>

                <p className={styles.subtitle}>
                    {t("Mais de 6 anos desenvolvendo aplicações web em produção, APIs REST e integrações entre sistemas.")}
                </p>

                <div className={styles.timeline}>

                    <InstitutionCard
                        company="Infobase IT"
                        client="MAG Seguros"
                        role="Full Stack Developer"
                        location={t("Rio de Janeiro, Brasil")}
                        startAt="Abr 2020"
                        endAt={t("Atual")}
                        type={t("Tempo Integral")}
                        technologies={[
                            "React",
                            "Angular",
                            "Laravel",
                            ".NET",
                            "SQL Server"
                        ]}
                        description={t("Desenvolvimento e manutenção dos canais digitais da MAG Seguros, implementando novas funcionalidades, integrações com APIs, melhorias de performance e correções em aplicações utilizadas diariamente por milhares de usuários.")}
                    />

                </div>

            </div>

        </section>

    );

};

export default WorkExperience;
