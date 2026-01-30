const APIBASE = "http://localhost:3001"

export async function getFood() {
    const raw = await fetch(`${APIBASE}/productos`);

    const food = await raw.json();
    return food
}

export async function Login(email,password){
    const users = await fetch(`${APIBASE}/users?email=${email}&password=${password}`)

    const user = await users.json();
    if (user.length === 0){
        return false
    }
    return user
}