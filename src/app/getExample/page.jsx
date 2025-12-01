import ButtonGetRequest from "@components/ButtonGetRequest";
import {getHelloMessage} from "@/lib/hello";



const getExample  = async ()=>{
	const {message} = await getHelloMessage();
	return(
		<section className="content">
			<h1 title="section-title"> Get Request {message}</h1>
			<ButtonGetRequest />
		</section>
	)
}
export default getExample;
