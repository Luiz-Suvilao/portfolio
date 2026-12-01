import { useTheme } from "../../hooks/theme";

import InstitutionCard from "../InstitutionCard";

import styles from "./education.module.scss";
import { useLocaleText } from "../../hooks/locale";

const Education = () => {

    const { isDarkTheme } = useTheme();
    const { t } = useLocaleText();

    return (

        <section
            id="education"
            className={`${styles.container} ${
                isDarkTheme ? styles.dark : styles.light
            }`}
        >

            <div className={styles.content}>

                <span className={styles.badge}>
                    {t("Formação")}
                </span>

                <h2 className={styles.title}>
                    {t("Formação Acadêmica")}
                </h2>

                <p className={styles.subtitle}>
                    {t("Graduação e formação voltadas ao desenvolvimento de software, arquitetura de sistemas e engenharia de aplicações.")}
                </p>

                <div className={styles.timeline}>

                    <InstitutionCard
                        company="Uniasselvi"
                        client={t("Bacharelado em Engenharia de Software")}
                        role={t("Graduação")}
                        location={t("Cabo Frio, RJ")}
                        startAt="Fev 2023"
                        endAt={t("Fev 2027")}
                        type={t("Ensino Superior")}
                        technologies={[
                            "Engenharia de Software",
                            "Arquitetura",
                            "Banco de Dados",
                            "POO"
                        ]}
                        description={t("Formação focada em desenvolvimento de software, arquitetura de sistemas, banco de dados, engenharia de requisitos e boas práticas de desenvolvimento.")}
                    />

                </div>

            </div>

        </section>

    );

};

export default Education;
