import TransitionLink from "@/components/ui/transitionLink/TransitionLink";
import styles from "./cardMediation.module.css";
import Image from "next/image";
import type { MediationProps} from "@/types/definitions";

export default function CardMediation( {data} : {data : MediationProps}) {



    return (
        <TransitionLink
            href={`/mediation/${data.slug}`}
            className={styles.article}
            key={data.id}
        >
            <h2 className={styles.h2}>{data.name}</h2>
            <figure className={styles.imageWrapper}>
                <Image
                    className={styles.image}
                    src={data.photoPres}
                    alt="Affiche spectacle"
                    fill={true}
                />
            </figure>
            <div className={styles.div}>
               <p className={styles.p}>{data.title}</p>
                <p className={styles.p}>{data.title2}</p>
            </div>
        </TransitionLink>
    )
}