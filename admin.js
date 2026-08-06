const listingImage = document.getElementById("listingImage");
const imagePreview = document.getElementById("imagePreview");

listingImage.onchange = function () {

    const file = this.files[0];

    if (!file) return;

    imagePreview.src = URL.createObjectURL(file);

    imagePreview.style.display = "block";

};const addButton = document.getElementById("addButton");
const listingBody = document.getElementById("listingBody");

let listings = JSON.parse(localStorage.getItem("listings")) || [];

function saveListings() {
    localStorage.setItem("listings", JSON.stringify(listings));
}

function displayListings() {
    listingBody.innerHTML = "";

    listings.forEach((listing, index) => {
        listingBody.innerHTML += `
            <tr>
                <td>${listing.number}</td>
                <td>${listing.country}</td>
                <td>${listing.year}</td>
                <td>${listing.price}</td>
                <td>${listing.status || "Available"}</td>
                <td>
                    <button class="delete-btn" onclick="deleteListing(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}

addButton.onclick = function () {

    const number = document.getElementById("listingNumber").value.trim();
    const country = document.getElementById("country").value.trim();
    const year = document.getElementById("year").value.trim();
    const price = document.getElementById("price").value.trim();

    if (!number || !country || !year || !price) {
        alert("Please fill in all fields.");
        return;
    }

    // Prevent duplicate listing numbers
    if (listings.some(item => item.number === number)) {
        alert("Listing #" + number + " already exists.");
        return;
    }

    listings.push({
        number,
        country,
        year,
        price,
        status: "Available"
    });

    saveListings();
    displayListings();

    document.getElementById("listingNumber").value = "";
    document.getElementById("country").value = "";
    document.getElementById("year").value = "";
    document.getElementById("price").value = "";

    alert("Listing added successfully!");
};

function deleteListing(index) {

    if (confirm("Delete this listing?")) {
        listings.splice(index, 1);
        saveListings();
        displayListings();
    }

}

displayListings();