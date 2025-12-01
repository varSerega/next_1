
import {createHello} from "@/lib/hello";



const PostExample = () =>{
const  {message} = createHello("Yura");

	return(
		<section className="content">
          <h1>Post request</h1>
			<p>{message}</p>
		</section>
	)
}
export default PostExample;
