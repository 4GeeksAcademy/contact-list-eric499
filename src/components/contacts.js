export async function createAgenda() {
    const response = await fetch(`https://playground.4geeks.com/contact/agendas/EricBrown`, {
        method: "POST",
        headers: {"content-type": "application/json" },
    });

    if(!response.ok) 
        throw new Error("Failed to create agenda");
}

export async function getContacts() {
    const response = await fetch (`https://playground.4geeks.com/contact/agendas/EricBrown/contacts`);
    if(!response.ok)
        throw new Error("failed to get contacts");

    const data = await response.json();
    return data.contacts;
}

export async function createContact(contact){
    const response = await fetch(`https://playground.4geeks.com/contact/agendas/EricBrown/contacts`, {
        method: "POST",
        headers: {"content-type": "application/json" },
        body: JSON.stringify(contact)   
    });
    if (!response.ok) 
        throw new Error("Failed to create contact");
    return await response.json();
}

export async function updateContact(contact, id){
    const response = await fetch(`https://playground.4geeks.com/contact/agendas/EricBrown/contacts/${id}`,{
        method: "PUT",
        headers: {"content-type": "application/json" },
        body: JSON.stringify(contact)
    });
    if (!response.ok) 
        throw new Error("Failed to update contact");
    return await response.json();
}

export async function deleteContact(id){
    const response = await fetch(`https://playground.4geeks.com/contact/agendas/EricBrown/contacts/${id}`,{
        method: "DELETE",
    });
    if (!response.ok) 
        throw new Error("Failed to delete contact");

    if (response.status === 204) {
        return true;
    }else {
        return false;
    }
}