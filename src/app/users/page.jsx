import Link from "next/link";

async function getUsers(){
	const res = await fetch('https://jsonplaceholder.typicode.com/users', {
		cache: 'no-store',
	});
if (!res.ok) throw new Error('Unable to get users');
   return res.json();
}

const UserItem = ({user})=>{
	return(
		<Link className="item" href={`/users/${user.id}`}>
			<div>
				<div className="item-class">{`${user.id}. ${user.name}`}</div>
				<div className="item-class">{`${user.email}`}</div>
			</div>
		</Link>
	)
}

const UsersPage = async  ()=>{
	const Users = await getUsers();
	console.log(Users);
	return(
		<section className="content">
      <h2 className='section-title'>Users</h2>
			{Users.map((user)=> <UserItem key={user.id} user={user}/>
			)}
		</section>
	)
}
export default UsersPage;
