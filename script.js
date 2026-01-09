var form = document.getElementById("addForm");
var itemList = document.getElementById("items")
var filter = document.getElementById("filter")
// Form submit element
form.addEventListener("submit", addItem);

// Delete event
itemList.addEventListener("click", deleteItem)

// Filter event
filter.addEventListener("keyup", filterItems)


function addItem(e) {
    e.preventDefault();

    //get input value
    var newItem = document.getElementById('text-item').value;
    console.log("Input Value:", newItem);
    var textSpan = document.createElement('span');


    // Create new li element
    var li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-center'
    textSpan.textContent = newItem;

    // Create Buttom
    var deleteBtn = document.createElement('button');
    deleteBtn.className = "btn btn-danger btn-sm delete"
    deleteBtn.appendChild(document.createTextNode('X'));

    // Add text node with input value
    li.appendChild(textSpan);
    li.appendChild(deleteBtn)
    itemList.appendChild(li);
}

function deleteItem(e) {
    if (e.target.classList.contains('delete')) {
        if (confirm('Are you sure you want to delete this item?')) {
            var li = e.target.parentElement;
            itemList.removeChild(li);
        }
    }

}

function filterItems(e) {

    // convert to lower case
    var text = e.target.value.toLowerCase().trim();
    console.log(text)

    // get list 
    var items = itemList.getElementsByTagName('li')

    // convert to an array

    Array.from(items).forEach(function (item) {
        var itemName = item.querySelector('span').textContent.toLowerCase();

        if (itemName.includes(text)) {
            item.classList.remove('d-none');
        } else {
            item.classList.add('d-none');
        }
    });
}