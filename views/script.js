const entrySearchForm = document.querySelector("#getEntryById form")
const entryListSection = document.querySelector("#entrySection button")

entryListSection.addEventListener("click", populateList)

async function populateList(e) {
    e.preventDefault()

    const options = {
        method: "GET",
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        }
    }

    const response = await fetch(`http://localhost:3000/entries/`, options);
    const data = await response.json();
    
    if (data.length > 0) {
        data.map((entry) => {
            const entryCard = document.createElement("div")
            const entryDate = document.createElement("p")
            const entryTitle = document.createElement("p")
            const entryContent = document.createElement("p")
    
            entryCard.className = "col-5 card p-3 m-2 justify-content-center"
            entryContent.id = "author"
            
            entryDate.textContent = entry.title
            entryTitle.textContent = entry.title
            entryContent.textContent = entry.content
    
            entryCard.appendChild(entryDate)
            entryCard.appendChild(entryTitle)
            entryCard.appendChild(entryContent)
            entriesContainer.appendChild(entryCard)
        })
    } else {
        entriesContainer.innerHTML = "<p>No entries found</p>"
    }
}
