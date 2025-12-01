import { notFound } from 'next/navigation';

async function getUser(id) {
	const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
		cache: 'no-store',
	});

	if (res.status === 404) {
		notFound(); // ← Используем функцию notFound из next/navigation
	}

	if (!res.ok) throw new Error('Unable to get user');

	return res.json();
}

const UserPage = async ({params}) => {
	const {id} = await params;
	console.log(id)

	const user = await getUser(id);
	console.log(user);

	return(
		<section>
			<h2 className="section-title">User #{user.id}</h2>
			<div className="card--user-details">
				<span className="muted">Name</span>
				<span>{user.name}</span>
				<span className="muted">Email</span>
				<span>{user.email}</span>
			</div>
		</section>
	)
}

export default UserPage;
