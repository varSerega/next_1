
export async  function getHelloMessage(){
	return  {
		message: 'Hello shared!'
	}
}

export function createHello(name){
	return { message: `Hello, ${name}, shared ` }
}
