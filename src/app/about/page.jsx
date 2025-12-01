import Image from "next/image";

export const metadata = {
	title: "Next15 about",
	description:"Next15Page",
	keywords: "Next15"
}

const AboutPage = () => {
	return (
     <section className="content">
		 <h2 className="section-title">About Page
		 </h2>
		 <p>
			 Lorem ipsum
		 </p>
		 <Image src="/image.jpeg" alt="image" width={400} height={400} priority/>
		 <br></br>
		 <Image src="https://webcademy.ru/blog/wp-content/uploads/2023/07/Travel-X-Cover-870x400.jpg" alt="image" width={400} height={400} priority/>

	 </section>
	)
}
export default AboutPage
