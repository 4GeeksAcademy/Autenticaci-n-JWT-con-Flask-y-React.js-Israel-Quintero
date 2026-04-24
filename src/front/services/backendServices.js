export const register = async (user) => {
    const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/register`, {
        method: 'POST',
        body: JSON.stringify(user),
        headers: {
            "Content-Type": "application/json"
        }
    })
    const data = await response.json()
    if (!response.ok) {
        alert(data.msg)
        return
    }
}



export const login = async (user) => {
    const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/login`, {
        method: 'POST',
        body: JSON.stringify(user),
        headers: {
            "Content-Type": "application/json"
        }
    })

    const data = await response.json()
    if (!response.ok) {
        alert(data.msg)
        return
    }

    return data


}


export const privateCheck = async () => {
    const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/profile`, {
        headers:
        {
            "Authorization": `Bearer ${localStorage.getItem("token")}`

        }

    })
    const data = await response.json()
    if (!response) {
        return false
    } else {
        return data
    }
}


export const editProfile = async (user) => {
    const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/profile`, {
        method: "PUT",
        body: JSON.stringify(user),
        headers:
        {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        }

    }
)
    const data = await response.json();
    return data

    
}


export const veriyToken = async (token,dispatch) => {
if(!token){
    
}
}