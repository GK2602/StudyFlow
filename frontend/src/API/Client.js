const base_Url = "http://localhost:8080/api";

function runDefault(res) {

    if (!res.ok) throw new Error(`Request failes: ${res.status}`);
    const contentType = res.headers.get("content-type");

    if (contentType.includes("application/json")) {
        return res.json();
    }

    return res.text();
}

export async function getAPI(path) {
    const res = await fetch(`${base_Url}${path}`);

    return runDefault(res);

}

export async function postAPI(path, payload) {
    
    const res = await fetch(`${base_Url}${path}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    });
    return runDefault(res);
}