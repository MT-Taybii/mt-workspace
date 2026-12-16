const API_URI = import.meta.env.VITE_API_URI

export async function getBackendStatus(){
    const response = await fetch(`${API_URI}/api/health`)

    if(!response.ok){
        throw new Error('Backend API request failed')
    }

    return response.json()
}