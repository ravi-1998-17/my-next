export default async function ProductPage({ params }) {

  const verify = await params;

  return <h1>My Post: {verify.id}</h1>

}
