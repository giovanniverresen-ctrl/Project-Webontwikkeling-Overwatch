'strict'

const searchInput = document.getElementById("search");

if(searchInput){
    searchInput.focus();

    const text = searchInput.value;
    searchInput.value = "";
    searchInput.value = text;
}
