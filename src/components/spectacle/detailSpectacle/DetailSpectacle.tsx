"use client";
import styles from "./detailSpectacle.module.css";
import type {
	ModifyDateProps,
	Partnair,
	SpectacleProps,
} from "@/types/definitions";
import Image from "next/image";
import Markdown from "react-markdown";
import {partnair,} from "@/assets/data/placeholder-data-spectacle";
import { AutoPlaySpec } from "@/components/ui/slider/Autoplay";
import {
	ScrollAnimation,
	ScrollAnimation2,
} from "@/components/ui/animation/ScrollAnimation";
import {formatedDate} from "@/lib/helpers/formatedDate";
import {notFound} from "next/navigation";
import {useState} from "react";
import TransitionLink from "@/components/ui/transitionLink/TransitionLink";


export default function DetailSpectacle({
	cardData,
	slug,
	dates,
	datesPassed,
}: { cardData: SpectacleProps[]; slug: string, dates : ModifyDateProps[], datesPassed : ModifyDateProps[] }) {


	const data: SpectacleProps | undefined = cardData.find(
		(c) => c.slug === slug,
	);

	const partnairSpec: Partnair[] = partnair.filter(
		(p) => p.slug === slug,
	);

	const dateSpec: ModifyDateProps[] = dates.filter(
		(d) => d.slug === slug,
	);

	const dateSpecOver: ModifyDateProps[] = datesPassed.filter(
		(p) => p.slug ===slug
	);

	const carousel = AutoPlaySpec(slug);

	const [openDistrib, setOpenDistrib] = useState(false);
	const [openTech, setOpenTech] = useState(false);
	const [openProd, setOpenProd] = useState(false);

	const handleOpenTech = ()=> {
		setOpenTech(!openTech);
	}

	const handleOpenDistrib = () =>{
		setOpenDistrib(!openDistrib);
	}

	const handleOpenProd = () =>{
		setOpenProd(!openProd);
	}

	const firstPartnair = partnairSpec.slice(0,3)
	const lastPartnair = partnairSpec.slice(3)


	if (!data) {
		notFound();
	}



	return (
		<>
			<section className={styles.page}>
				<TransitionLink href={"/spectacles"} className={styles.buttonBack}>{"Retour"}</TransitionLink>
				<header className={styles.sectionHead}>
					<article className={styles.head}>
						<h1 className={styles.h1}>{"La Compagnie L'Enclos"}</h1>
						<h2 className={styles.h2Title}>{data.title}</h2>
						<h2 className={styles.h2Title}>{data.title2}</h2>
						{data.slug === "j-ai-17-ans-pour-toujours" &&
						<h2 className={styles.h2sub}>{data.writing}</h2>
						}
						{data.slug === "Homo" &&
							<h2 className={styles.h2sub}>{data.writing}</h2>
						}
						{data.propos &&
						(
							<>
								<article className={styles.propos}>
									<Markdown>{data.theme}</Markdown>
								</article>
							</>
						)}
						{data.status && (
							<>
								<article className={styles.status}>
									<Markdown>{data.status}</Markdown>
								</article>
							</>
						)}
					</article>
					<article className={styles.articleInfo}>

						<ScrollAnimation className={styles.story}>
								<h4 className={styles.h4}>{"L'histoire"}</h4>
							{data.resume.split("\n").map((paragraph, i) => (
								<article className={styles.text} key={i}><Markdown>{paragraph}</Markdown></article>
							))}
								<h4 className={styles.h4}>{"Note d'intention"}</h4>
							{data.propos && data.propos.split("\n").map((paragraph, i) => (
								<article className={styles.text} key={i}><Markdown>{paragraph}</Markdown></article>
							))}

						</ScrollAnimation>
						<ScrollAnimation2 className={styles.imageWrapper}>
							<Image
								className={styles.imagePres}
								src={data.image_url}
								alt={data.title}
								fill={true}
							/>
						</ScrollAnimation2>
					</article>
				</header>

				{slug !== "Homo" &&
					(
						<section className={styles.carousel}>
							<article className={styles.articleCarousel}>{carousel}</article>
						</section>
					)
				}

				<section className={styles.section}>
					<ScrollAnimation2 className={styles.title}>
						<h2 className={styles.h2Info}>{"Distribution"}</h2>
					</ScrollAnimation2>
					<ScrollAnimation className={styles.info}>
						<div>
							<h3 className={styles.h3}>Ecriture</h3>
							{data.slug === "Homo" ? <p className={styles.p}>{data.directedBy}</p> : <p className={styles.p}>{data.writing}</p> }
						</div>
						<div>
							<h3 className={styles.h3}>Mise en scène</h3>
							<p className={styles.p}>{data.directedBy}</p>
						</div>
						{data.interpretation && (
							<div>
								<h3 className={styles.h3}>Interpretation</h3>
								<p className={styles.p}>{data.interpretation}</p>
							</div>
						)}

						{!openDistrib && data.music && data.illustration && data.sceno && data.light && data.video && data.illustration && data.assistant &&(
							<button className={styles.button}  type={"button"} onClick={handleOpenDistrib}>{"Voir plus"}</button>
						)}

						{openDistrib && (
							<>
								{data.music && (
									<div>
										<h3 className={styles.h3}>Composition musicale</h3>
										<p className={styles.p}>{data.music}</p>
									</div>
								)}

								{data.illustration && (
									<div>
										<h3 className={styles.h3}>Illustration</h3>
										<p className={styles.p}>{data.illustration}</p>
									</div>
								)}
								{data.sceno && (
									<div>
										<h3 className={styles.h3}>Conception scenographique</h3>
										<p className={styles.p}>{data.sceno}</p>
									</div>
								)}
								{data.light && (
									<div>
										<h3 className={styles.h3}>Creation lumière</h3>
										<p className={styles.p}>{data.light}</p>
									</div>
								)}
								{data.video && (
									<div>
										<h3 className={styles.h3}>Vidéaste</h3>
										<p className={styles.p}>{data.video}</p>
									</div>
								)}
								{data.illustration && (
									<div>
										<h3 className={styles.h3}>
											Mise en page de la plaquette et affiche
										</h3>
										<p className={styles.p}>{data.poster}</p>
									</div>
								)}
								{data.assistant && (
									<div>
										<h3 className={styles.h3}>Oeil exterieur</h3>
										<p className={styles.p}>{data.assistant}</p>
									</div>
								)}
							</>
							)}

						{openDistrib && data.music && data.illustration && data.sceno && data.light && data.video && data.illustration && data.assistant &&(
							<button className={styles.button}  type={"button"} onClick={handleOpenDistrib}>{"Voir moins"}</button>
						)}

					</ScrollAnimation>

				</section>

				<section className={styles.section}>
					<ScrollAnimation2 className={styles.title}>
						<h2 className={styles.h2Info}>{"Informations Techniques"}</h2>
					</ScrollAnimation2>
					<ScrollAnimation className={styles.info} >
						<div>
							<h3 className={styles.h3}>Thématique</h3>
							<p className={styles.p}>{data.theme}</p>
						</div>
						<div>
							<h3 className={styles.h3}>Age</h3>
							<p className={styles.p}>{data.public}</p>
						</div>
						{data.duration && (
							<div>
								<h3 className={styles.h3}>Durée</h3>
								<p className={styles.p}>{data.duration}</p>
							</div>
						)}

						{!openTech && data.jauge && data.plateau && data.regie &&
						<button className={styles.button} type={"button"} onClick={handleOpenTech}>{"Voir plus"}</button>
						}

						{openTech && (
							<>
							{data.jauge && (
								<div>
									<h3 className={styles.h3}>Jauge : </h3>
									<p className={styles.p}>{data.jauge}</p>
								</div>
								)}
							{data.plateau && (
								<div>
									<h3 className={styles.h3}>Plateau : </h3>
									<p className={styles.p}>{data.plateau}</p>
								</div>
							)}
							{data.regie && (
								<div>
									<h3 className={styles.h3}>Régie : </h3>
									<p className={styles.p}> {data.regie}</p>
								</div>
							)}

							</>
						)}

					{openTech && data.jauge && data.plateau && data.regie &&
						<button className={styles.button} type={"button"} onClick={handleOpenTech}>{"Voir moins"}</button>
					}
					</ScrollAnimation>

				</section>


				<section className={styles.section}>
					<ScrollAnimation2 className={styles.title}>
						<h2 className={styles.h2Info}>{"Production soutiens et résidences"}</h2>
					</ScrollAnimation2>
					<ScrollAnimation  className={styles.info}>
						{firstPartnair && firstPartnair.map((f)=>
							<ul key={f.id}>
								<li className={styles.li} key={f.id}>{f.name}</li>
							</ul>
						)}
						{!openProd && slug !== "Homo" &&
							<button className={styles.button} type={"button"} onClick={handleOpenProd}>{"Voir plus"}</button>
						}
						{openProd && (
							<>
								{lastPartnair.map((l)=>
									<ul key={l.id}>
										<li className={styles.li}>{l.name}</li>
									</ul>
								)}
							</>
						)}
						{openProd && slug !== "Homo" &&
							<button className={styles.button} type={"button"} onClick={handleOpenProd}>{"Voir moins"}</button>
						}

					</ScrollAnimation>
				</section>


				<ScrollAnimation className={styles.sectionDate}>
					<h2 className={styles.h2Date}>Dates</h2>
					<section className={styles.articles}>
						<ScrollAnimation className={styles.articleDate}>
							<h3 className={styles.h3Date}>A venir</h3>
							<article className={styles.divDate}>
								{dateSpec
									? dateSpec.map((d) => (
											<article className={styles.formatDate} key={d.id}>
												<h4 className={styles.h4Date}>{formatedDate(d.date)}</h4>
												<p className={styles.pDate3}>{d.place}</p>
												<p className={styles.pDate1}>{d.city} </p>
												<p className={styles.pDate2}>{d.hour}</p>
											</article>
										))
									: ""}
							</article>
						</ScrollAnimation>
						<ScrollAnimation2 className={styles.articleDatePassed}>
							<h3 className={styles.h3DatePass}>Passées</h3>
							<article className={styles.divDatePass}>
								{dateSpecOver
									? dateSpecOver.map((d) => (
											<article key={d.id}>
												<p>{d.place}</p>
											</article>
										))
									: ""}
							</article>
						</ScrollAnimation2>
					</section>
				</ScrollAnimation>


			</section>
		</>
	);
}
