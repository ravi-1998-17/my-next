export default async function Home(){
  
  await new Promise((resolve, reject) => setTimeout(resolve, 1000))

  return <h1>Home Page</h1>
}