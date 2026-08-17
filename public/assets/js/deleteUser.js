const viewUsers = document.getElementById("view-users");
const btnConfirmDelete = document.getElementById("btn-confirm-delete");
const modalDelete = document.getElementById("exampleModal");

let idUserSelected = null;
let rowUserSelected = null;

viewUsers.addEventListener("click", (event) =>{
    if (event.target.classList.contains("btn-eliminar")) {

        idUserSelected = event.target.dataset.idUser;
        rowUserSelected = event.target.closest("tr");

    }
});

btnConfirmDelete.addEventListener("click", async() => {

    try {
        const requestOptions = {
            method: "DELETE",
            redirect: "follow",
        };

        const response = await fetch(
            `/api/users/${idUserSelected}`, requestOptions
        );

        const data = await response.json();
        if (response.ok) {
            console.log(data);
            rowUserSelected.remove();
            const modalDeleteInstance = bootstrap.Modal.getInstance(modalDelete);
            modalDeleteInstance.hide();
        } else {
            console.log(data.message);
            alert(data.message);
        }
    } catch(error) {
        console.log(error);
        alert("Error al intentar eliminar el usuario.");
    }
});


