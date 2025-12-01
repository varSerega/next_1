"use client";

async function getMessageApi(){
	const res = await fetch('/api/hello')
	return res.json()
}
const ButtonGetRequest= () => {

	const clickHandler= async ()=>{
		const {message} = await getMessageApi()
		alert (message)

	}
	return(
		<button
			className='btn btn-ghost'
			onClick={()=>clickHandler()}>make click </button>
	)
}
export default ButtonGetRequest;
