"use client"

import styles from "./team.module.css"
import Image from "next/image";
import {team, bureau} from "@/assets/data/placeholder-data-team"
import {TeamsProps} from "@/types/definitions";
import {useState} from "react";

export default function Team(){

    const [isOpen, setIsOpen] = useState<string | null>(null);

console.log(isOpen)
    return (
        <>
        <h2 className={styles.h2Head}>{"Le bureau"}</h2>
            <section className={styles.teamContainer}>
                {bureau.map((b : TeamsProps)=>(
                    <article className={styles.article} key={b.id}>
                        <figure className={styles.figure}
                                onMouseMove={(e) => {
                                    const r = e.currentTarget.getBoundingClientRect();
                                    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
                                    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
                                }}>
                            <Image className={styles.image} fill={true} src={b.image} alt={b.name}/>
                            <button onClick={() => setIsOpen(isOpen === b.name ? null : b.name)} className={styles.hoverImage} aria-label={`En savoir plus sur ${b.name}`}/>
                        </figure>
                        <h2 className={styles.h2}>{b.name}</h2>
                        <h3 className={styles.h3}>{b.role}</h3>
                        <div
                            className={`${styles.description} ${
                                isOpen === b.name ? styles.descriptionOpen : ""
                            }`}
                        >
                        </div>
                    </article>
                ))}
            </section>
        <h2 className={styles.h2Head}>{"L'équipe artistique"}</h2>
            <section className={styles.teamContainer}>
                    {team.map((c: TeamsProps) => (
                        <article className={styles.article} key={c.id}>
                            <figure className={styles.figure}
                                    onMouseMove={(e) => {
                                        const r = e.currentTarget.getBoundingClientRect();
                                        e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
                                        e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
                                    }}>
                                <Image className={styles.image} fill={true} src={c.image} alt={c.name}/>
                            <button onClick={() => setIsOpen(isOpen === c.name ? null : c.name)} className={styles.hoverImage} aria-label={`En savoir plus sur ${c.name}`}/>
                            </figure>
                            <h2 className={styles.h2}>{c.name}</h2>
                            <h3 className={styles.h3}>{c.role}</h3>
                            <div
                                className={`${styles.description} ${
                                    isOpen === c.name ? styles.descriptionOpen : ""
                                }`}
                            >
                                <p>{c.description}</p>
                            </div>
                        </article>
                    ))}

            </section>
        </>
    )
}