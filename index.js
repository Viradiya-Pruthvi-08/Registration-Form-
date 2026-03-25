let text = document.getElementById("firstNameerror"); //error show
let message = document.getElementById("middleNameerror");
let lastmessage = document.getElementById("lastNameerror");
let phonemessage = document.getElementById("phonenoerror");
let emailmessage = document.getElementById("emailerror");
let bodmessage = document.getElementById("boderror");
let mferror = document.getElementById("gendererror");
let perror = document.getElementById("passowrderror");
let pcerror = document.getElementById("confirmpassowrderror");

let first = document.getElementById("fname"); // get value id throw
let middle = document.getElementById("mname");
let last = document.getElementById("lname");
let phone = document.getElementById("phoneno");
let mail = document.getElementById("email");
let dateofbirth = document.getElementById("dob");
let countrydrop = document.getElementById("country");
let statedrop = document.getElementById("state");
let cityerror = document.getElementById("cityerror");
let citydrop = document.getElementById("city");
let countryerror = document.getElementById("countryerror");
let stateerror = document.getElementById("stateerror");
let passwordsecuirty = document.getElementById("password");
let confirmsecuity = document.getElementById("confirmpassword");


let today = new Date().toISOString().split("T")[0];
document.getElementById("dob").setAttribute("max", today);

let currentpage = 1;
let totalpage;
let pn = document.getElementById("pagination");
let pg = document.getElementById("page");
let prevbutton = document.getElementById("prev");
let nextbutton = document.getElementById("next");
let iseditid = "";

let filterdatabypage = [];
const country = [
    { name: "India", id: 1 },
    { name: "Australia", id: 2 },
    { name: "Germany", id: 3 },
];

const state = [
    { name: "Panjab", id: 11, countryid: 1 },
    { name: "Hariyana", id: 12, countryid: 1 },
    { name: "Gujarat", id: 13, countryid: 1 },
    { name: "Tasmania", id: 14, countryid: 2 },
    { name: "Western Australia", id: 15, countryid: 2 },
    { name: "South Australia", id: 16, countryid: 2 },
    { name: "Hamburg", id: 17, countryid: 3 },
    { name: "Bremen", id: 18, countryid: 3 },
    { name: "Berlin", id: 19, countryid: 3 }
];

const city = [
    { name: "Sangrur", id: 101, stateid: 11 },
    { name: "Amritsar", id: 102, stateid: 11 },
    { name: "Jalandhar", id: 103, stateid: 11 },
    { name: "Fatehabad", id: 104, stateid: 12 },
    { name: "Hisar", id: 105, stateid: 12 },
    { name: "Gurugram", id: 106, stateid: 12 },
    { name: "Rajkot", id: 107, stateid: 13 },
    { name: "Surat", id: 108, stateid: 13 },
    { name: "Bhavnagar", id: 109, stateid: 13 },

    { name: "Burnie", id: 110, stateid: 14 },
    { name: "Launceston", id: 111, stateid: 14 },
    { name: "Hobart", id: 112, stateid: 14 },
    { name: "Albany", id: 113, stateid: 15 },
    { name: "Bunbury", id: 114, stateid: 15 },
    { name: "Mandurah", id: 115, stateid: 15 },
    { name: "Gawler", id: 116, stateid: 16 },
    { name: "Whyalla", id: 117, stateid: 16 },
    { name: "Berri", id: 118, stateid: 16 },

    { name: "Bergedorf", id: 119, stateid: 17 },
    { name: "Altona", id: 120, stateid: 17 },
    { name: "Harburg", id: 121, stateid: 17 },
    { name: "Bremerhaven", id: 122, stateid: 18 },
    { name: "Bremen", id: 123, stateid: 18 },
    { name: "Bremen west", id: 124, stateid: 18 },
    { name: "Pankow", id: 125, stateid: 19 },
    { name: "Lichtenberg", id: 126, stateid: 19 },
    { name: "Spandau", id: 127, stateid: 19 },

];

for (let i = 0; i < country.length; i++) {
    let option = document.createElement("option");
    option.value = country[i].id;
    option.textContent = country[i].name;
    countrydrop.appendChild(option);
}

function selectvalidation() {
    if (countrydrop.value != "") {
        countryerror.innerText = "";
    }
    if (statedrop.value != "") {
        stateerror.innerText = "";
    }
    if (citydrop.value != "") {
        cityerror.innerText = "";
    }

    let selectedCountryId = countrydrop.value;

    statedrop.innerHTML = '<option value="" disabled selected>Select State</option disabled>';

    citydrop.innerHTML = '<option value="" disabled selected>Select City</option>';

    let statefilter = state.filter(s => s.countryid == selectedCountryId);
    statefilter.forEach(s => {
        let stateoption = document.createElement("option");
        stateoption.value = s.id;
        stateoption.textContent = s.name;
        statedrop.appendChild(stateoption);
    });

}

function selectcity() {

    let selectedStateId = statedrop.value;
    citydrop.innerHTML = '<option value="" disabled selected>Select City</option>';

    let cityfilter = city.filter(c => c.stateid == selectedStateId);
    cityfilter.forEach(c => {
        let cityoption = document.createElement("option");
        cityoption.value = c.id;
        cityoption.textContent = c.name;
        citydrop.appendChild(cityoption);
    });
}

function gettext() {
    let isvalid = true;

    let checkerror = document.getElementById("hobbyerror");
    if (first.value == "") { // firstname
        text.innerText = "required name";
        isvalid = false;
    }

    if (middle.value == "") { // middlename
        message.innerText = "required name";
        isvalid = false;
    }

    if (last.value == "") { // lastname
        lastmessage.innerText = "required name";
        isvalid = false;
    }

    if (phone.value == "") { //phone number
        phonemessage.innerText = "required phone no";
        isvalid = false;
    }

    if (mail.value == "") { //e-mail
        emailmessage.innerText = "required mail";
        isvalid = false;
    }

    if (dateofbirth.value == "") { //date of 
        bodmessage.innerText = "required dob";
        isvalid = false;
    }

    if (countrydrop.value == "") { // country dropdown
        countryerror.innerText = "Required country";
        isvalid = false;
    }
    else {
        countryerror.innerText = "";
    }

    if (statedrop.value == "") { // state dropdown
        stateerror.innerText = "Required state";
        isvalid = false;
    }
    else {
        stateerror.innerText = "";
    }

    if (citydrop.value == "") { // city dropdown
        cityerror.innerText = "required city";
        isvalid = false;
    }
    else {
        cityerror.innerText = "";
    }

    let selected = document.querySelector('input[name="gender"]:checked');
    if (!selected) {
        mferror.innerText = "Please select option";
        isvalid = false;
    }

    if (storehobby.length === 0) {
        checkerror.innerHTML = "Required this hobby";
        isvalid = false;
    }
    else {
        checkerror.innerHTML = "";
    }

    if (passwordsecuirty.value == "") {
        perror.innerText = "Required Password";
        isvalid = false;
    }
    else {
        perror.innerText = "";
    }

    if (confirmsecuity.value == "") {
        pcerror.innerText = "Required Confirm Password";
        isvalid = false;
    } else if (passwordsecuirty.value !== confirmsecuity.value) {
        pcerror.innerText = "Password And Confirm Password Must Be Same";
        isvalid = false;
    } else {
        pcerror.innerText = "";
    }

    if (isvalid) {
        SaveData();
        clearvalue();
    }
}

function checkGender() {
    let selected = document.querySelector('input[name="gender"]:checked');

    if (selected) {
        mferror.innerText = "";
    }
}

function check(inputField, errorId) {
    let error = document.getElementById(errorId);

    if (inputField.value.trim() === "") {
        error.innerText = "Field required";
        return false;
    } else {
        error.innerText = '';
    }

    if (inputField.id == "phoneno") {
        if (inputField.value.length < 10) {
            error.innerText = "Valid phone number required";
        } else {
            error.innerText = '';
        }
    }

    if (inputField.id === "email") {
        const pattern = /^(?=.{1,254}$)(?=.{1,64}@)[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;

        if (!pattern.test(inputField.value)) {
            error.innerText = "Enter valid gmail";
        } else {
            error.innerText = "";
        }
    }

    if (inputField.id === "password") {
        if (inputField.value.length <= 4) {
            error.innerText = "Minimum 5 characters required";
        } else {
            error.innerText = '';
        }
    }
    if (inputField.id === "confirmpassword") {
        if (passwordsecuirty.value !== confirmsecuity.value) {
            error.innerText = "Password And Confirm Password Must Same";
        } else {
            error.innerText = "";
        }
    }
}

var storehobby = [];

function copyhobby() {

    let checkerror = document.getElementById("hobbyerror");
    let checkhobby = document.getElementById("hooby");

    let value = checkhobby.value.trim();

    if (value === "") {
        checkerror.innerText = "Please enter hobby";
        return;
    }

    if (storehobby.includes(value)) {
        checkerror.innerText = "Hobby already added";
        return;
    }

    checkerror.innerText = "";
    storehobby.push(value);
    copyhobbyDisplay();
    checkhobby.value = "";
}

function enterhobby(event) {
    if (event.key === "Enter") {
        copyhobby();
    }
}

function copyhobbyDisplay() {

    let store = document.getElementById("btnstore");
    store.innerHTML = "";

    for (let arr = 0; arr < storehobby.length; arr++) {

        let box = document.createElement("div");
        box.className = "selectedhobby";
        box.id = "hobbyval";

        let text = document.createElement("span");
        text.className = "stylevalbox";
        text.innerText = storehobby[arr];

        let removebox = document.createElement("span");
        removebox.innerText = "X";
        removebox.className = "removebtn";

        removebox.onclick = function () {
            storehobby.splice(arr, 1);
            copyhobbyDisplay();
        };

        box.appendChild(text);
        box.appendChild(removebox);
        store.appendChild(box);
    }
}

let passconfirm = document.getElementById("botherror");

function showvalue() {

    let password = document.getElementById("password");
    let icons = document.querySelectorAll(".password-box i");

    if (password.type === "password") {

        password.type = "text";

        for (let faicon = 0; faicon < icons.length; faicon++) {
            icons[faicon].classList.remove("fa-eye-slash");
            icons[faicon].classList.add("fa-eye");
        }

    } else {

        password.type = "password";

        for (let faicon = 0; faicon < icons.length; faicon++) {
            icons[faicon].classList.remove("fa-eye");
            icons[faicon].classList.add("fa-eye-slash");
        }

    }
}

function showvalueicon() {

    let confirmpassword = document.getElementById("confirmpassword");
    let icons = document.querySelectorAll(".confirmpass-box i");

    if (confirmpassword.type === "password") {

        confirmpassword.type = "text";

        for (let faicon = 0; faicon < icons.length; faicon++) {
            icons[faicon].classList.remove("fa-eye-slash");
            icons[faicon].classList.add("fa-eye");
        }

    } else {

        confirmpassword.type = "password";

        for (let faicon = 0; faicon < icons.length; faicon++) {
            icons[faicon].classList.remove("fa-eye");
            icons[faicon].classList.add("fa-eye-slash");
        }
    }
}

function SaveData() {

    let dataarray = JSON.parse(localStorage.getItem("Userdata")) || [];

    let maxid = dataarray.length ? Math.max(...dataarray.map(u => u.Uniqueid)) : 0;

    let Userdata = {
        Uniqueid: iseditid ? iseditid : maxid + 1,
        FirstName: fname.value,
        MiddleName: mname.value,
        LastName: lname.value,
        PhoneNo: phone.value,
        EMail: mail.value,
        BirthOfDate: dob.value,
        Country: countrydrop.value,
        State: statedrop.value,
        City: citydrop.value,
        Hobby: [...storehobby],
        Gender: document.querySelector('input[name="gender"]:checked')?.value || "",
        Password: password.value,
        ConfirmPassword: confirmpassword.value,
        isstatus: true
    };

    if (iseditid) {
        let index = dataarray.findIndex(user => user.Uniqueid === iseditid);
        dataarray[index] = Userdata;
        iseditid = null;
    }
    else {
        dataarray.unshift(Userdata);
    }

    localStorage.setItem("Userdata", JSON.stringify(dataarray));

    let searchinput = document.getElementById("searchfname").value;

    if (searchinput !== "") {
        searchByFirstName();
    } else {
        showtable();
    }

    const modalElement = document.getElementById("exampleModal");
    const modalInstance = bootstrap.Modal.getInstance(modalElement);
    modalInstance.hide();
}

function changesalldata() {
    currentpage = 1;
    showtable();
}

function showtable() {

    let selecteddata = document.getElementById("perpagedata").value;

    let data = filterdatabypage.length ? filterdatabypage : JSON.parse(localStorage.getItem("Userdata"));

    totalpage = Math.ceil(data.length / selecteddata);
    const startindex = (currentpage - 1) * selecteddata;
    const endindex = startindex + Number(selecteddata);

    let tablebody = document.getElementById("tablebody");
    tablebody.innerHTML = "";

    if (data.length === 0) {
        tablebody.innerHTML = `
            <tr>
                <td colspan ="15" style = "text-align : center">NOT-Available Data In Table</td>
            </tr>`
    }

    let paginateddata = data.slice(startindex, endindex);

    paginateddata.forEach((user, index) => {
        let countryName = country.find(c => c.id == user.Country).name || "";
        let stateName = state.find(s => s.id == user.State).name || "";
        let cityName = city.find(c => c.id == user.City).name || "";

        let row = `
        <tr>
        <td>${((currentpage - 1) * selecteddata) + (index + 1)}</td>
        <td>${user.FirstName}</td>
        <td>${user.MiddleName}</td>
        <td>${user.LastName}</td>
        <td>${user.PhoneNo}</td>
        <td>${user.EMail}</td>
        <td>${user.BirthOfDate}</td>
        <td>${countryName}</td>
        <td>${stateName}</td>
        <td>${cityName}</td>
        <td>${user.Hobby}</td>
        <td>${user.Gender}</td>
        <td>${user.Password}</td>
        <td class="stutasbutton">
        ${`<button class="activebtn" onclick="ststustoggle(${user.Uniqueid})">${user.isstatus === true ? "Active" : "Inactive"}</button>`}
        </td>
        <td>
        <i class="fa fa-trash deleteicon" onclick="deletebymodal(${user.Uniqueid})"></i>

        <i class="fa-solid fa-pen-to-square updateicon 
        ${user.isstatus === false ? "disableicon" : ""}"
        ${user.isstatus === false ? "" : `onclick="showupdatetable(${user.Uniqueid})"`}></i>
        </td>
        </tr>
        `;
        tablebody.innerHTML += row;
    });
    updatepage();
}

function ststustoggle(uid) {

    var data = JSON.parse(localStorage.getItem("Userdata")) || [];
    let undid = data.findIndex(u => u.Uniqueid === uid);

    var openmodal = document.getElementById("modalavcdeav");
    var showtext = document.getElementById("mainbodayshowtext");
    let firstname = data[undid].FirstName;
    let lastname = data[undid].LastName;

    var modalinstance = new bootstrap.Modal(openmodal);

    if (data[undid].isstatus === true) {
        showtext.innerHTML = `Do You Want To Inactive <b>${firstname} ${lastname}</b> Status ?`;
    } else {
        showtext.innerHTML = `Do You Want To Active <b>${firstname} ${lastname}</b> Status ?`;
    }

    modalinstance.show();

    document.getElementById("condeactive").onclick = function () {

        if (data[undid].isstatus === true) {
            data[undid].isstatus = false;
        } else {
            data[undid].isstatus = true;
        }

        localStorage.setItem("Userdata", JSON.stringify(data));
        modalinstance.hide();

        let searchinput = document.getElementById("searchfname").value;

        if (searchinput !== "") {
            searchByFirstName();
        } else {
            showtable();
        }
    }
}

let deleteid = null;

function deletebymodal(uid) {

    deleteid = uid;

    let data = JSON.parse(localStorage.getItem("Userdata")) || [];
    let user = data.find(u => u.Uniqueid === uid);

    let openmodal = document.getElementById("modalavcdeav");
    let showtext = document.getElementById("mainbodayshowtext");

    let modalinstance = new bootstrap.Modal(openmodal);

    if (user.isstatus === false) {

        showtext.innerHTML = `<b>${user.FirstName} ${user.LastName}</b> is Inactive. Delete not allow
        .`;

        document.getElementById("condeactive").style.display = "none";

        modalinstance.show();
        return;
    }

    showtext.innerHTML = `Do You Want To Delete <b>${user.FirstName} ${user.LastName}</b> ?`;

    document.getElementById("condeactive").style.display = "inline-block";

    modalinstance.show();

    document.getElementById("condeactive").onclick = function () {

        if (deleteid !== null) {

            let data = JSON.parse(localStorage.getItem("Userdata")) || [];

            data = data.filter(user => user.Uniqueid !== deleteid);

            localStorage.setItem("Userdata", JSON.stringify(data));

            deleteid = null;

            showtable();

            let modaldata = document.getElementById("modalavcdeav");
            let modalinstance = bootstrap.Modal.getInstance(modaldata);
            modalinstance.hide();
        }
    }
}

function updatepage() {

    pg.innerHTML = "";

    for (let pageno = 1; pageno <= totalpage; pageno++) {

        let createbutton = document.createElement("button");
        createbutton.className = "pagesbtns";
        createbutton.innerHTML = pageno;

        if (pageno === currentpage) {
            createbutton.classList.add("active");
        }

        createbutton.onclick = function () {
            if (pageno !== currentpage) {
                currentpage = pageno;
                showtable();
            }
        };
        pg.append(createbutton);
    }
}

function clickprev() {

    if (currentpage > 1) {
        currentpage--;
        showtable();
    }
}

function clicknext() {

    if (currentpage < totalpage) {
        currentpage++;
        showtable();
    }
}

window.onload = function load() {
    showtable();
};

let update = document.getElementById("submitbtn");

function showupdatetable(uid) {

    iseditid = uid;
    const modalElement = document.getElementById("exampleModal");
    const modalInstance = bootstrap.Modal.getOrCreateInstance(modalElement);
    modalInstance.show();

    let update = JSON.parse(localStorage.getItem("Userdata")) || [];
    let user = update.find(u => u.Uniqueid === uid)
    document.getElementById("fname").value = user.FirstName;
    document.getElementById("mname").value = user.MiddleName;
    document.getElementById("lname").value = user.LastName;
    document.getElementById("phoneno").value = user.PhoneNo;
    document.getElementById("email").value = user.EMail;
    document.getElementById("dob").value = user.BirthOfDate;

    countrydrop.value = user.Country;
    selectvalidation();

    statedrop.value = user.State;
    selectcity();

    citydrop.value = user.City;

    let genders = document.getElementsByName("gender");
    for (let i = 0; i < genders.length; i++) {

        if (genders[i].value === user.Gender) {
            genders[i].checked = true;
        } else {
            genders[i].checked = false;
        }
    }

    storehobby = [];
    storehobby = [...user.Hobby];
    copyhobbyDisplay();

    document.getElementById("password").value = user.Password;
    document.getElementById("confirmpassword").value = user.Password;

}

function clearvalue() {

    text.innerHTML = "";
    message.innerHTML = "";
    lastmessage.innerHTML = "";
    phonemessage.innerHTML = "";
    emailmessage.innerHTML = "";
    bodmessage.innerHTML = "";
    countryerror.innerHTML = "";
    stateerror.innerHTML = "";
    cityerror.innerHTML = "";
    perror.innerHTML = "";
    pcerror.innerHTML = "";
    mferror.innerHTML = "";

    editIndex = "";

    first.value = "";
    middle.value = "";
    last.value = "";
    phone.value = "";
    mail.value = "";
    dateofbirth.value = "";
    countrydrop.selectedIndex = 0;
    statedrop.innerHTML = '<option value="" selected disabled>Select State</option>';
    citydrop.innerHTML = '<option value="" selected disabled>Select City</option>';
    confirmsecuity.value = "";
    passwordsecuirty.value = "";

    let genders = document.getElementsByName("gender");

    for (let i = 0; i < genders.length; i++) {
        genders[i].checked = false;
    }

    storehobby = [];
    document.getElementById("btnstore").innerHTML = "";
    document.getElementById("hobbyerror").innerText = "";

    document.getElementById("btnstore").innerHTML = "";
    document.getElementById("hobbyerror").innerText = "";
}

function searchByFirstName() {

    let searchinput = document.getElementById("searchfname").value.toLowerCase();
    let data = JSON.parse(localStorage.getItem("Userdata")) || [];
    let selecteddata = document.getElementById("perpagedata").value;

    const startindex = (currentpage - 1) * selecteddata;
    const endindex = startindex + Number(selecteddata);

    let pagedata = data.slice(startindex, endindex);

    let usersearch = pagedata
        .filter(searching =>
            searching.Uniqueid.toString().includes(searchinput) ||
            (searching.FirstName || "").toLowerCase().includes(searchinput) ||
            (searching.MiddleName || "").toLowerCase().includes(searchinput) ||
            (searching.LastName || "").toLowerCase().includes(searchinput) ||
            (searching.PhoneNo || "").toString().includes(searchinput) ||
            (searching.EMail || "").toLowerCase().includes(searchinput)
        );

    displaySearchResult(usersearch);
}

function displaySearchResult(usersearch) {

    let tablebody = document.getElementById("tablebody");
    tablebody.innerHTML = "";

    if (usersearch.length === 0) {
        tablebody.innerHTML = `
        <tr>
            <td colspan="15" style="text-align:center">No Data Found In Table</td>
        </tr>`;
        return;
    }

    usersearch.forEach((user, index) => {

        let countryName = country.find(c => c.id == user.Country)?.name || "";
        let stateName = state.find(s => s.id == user.State)?.name || "";
        let cityName = city.find(c => c.id == user.City)?.name || "";

        let row = `
        <tr>
        <td>${index + 1}</td>
        <td>${user.FirstName}</td>
        <td>${user.MiddleName}</td>
        <td>${user.LastName}</td>
        <td>${user.PhoneNo}</td>
        <td>${user.EMail}</td>
        <td>${user.BirthOfDate}</td>
        <td>${countryName}</td>
        <td>${stateName}</td>
        <td>${cityName}</td>
        <td>${user.Hobby}</td>
        <td>${user.Gender}</td>
        <td>${user.Password}</td>

        <td class="stutasbutton">
        ${`<button class="activebtn" onclick="ststustoggle(${user.Uniqueid})">${user.isstatus === true ? "Active" : "Deactive"}</button>`}
        </td>
        <td>
        <i class="fa fa-trash deleteicon" onclick="deletebymodal(${user.Uniqueid})"></i>

        <i class="fa-solid fa-pen-to-square updateicon 
        ${user.isstatus === false ? "disableicon" : ""}"
        ${user.isstatus === false ? "" : `onclick="showupdatetable(${user.Uniqueid})"`}></i>
        </td>
        </tr>
        `;

        tablebody.innerHTML += row;
    });
}

var direction = "ascending";
var currentColumn = "";

function sortdata(column) {

    let selecteddata = document.getElementById("perpagedata").value;
    let data = JSON.parse(localStorage.getItem("Userdata")) || [];

    const startindex = (currentpage - 1) * selecteddata;
    const endindex = startindex + Number(selecteddata);

    let paginateddata = data.slice(startindex, endindex);

    if (currentColumn === column) {
        direction = direction === "ascending" ? "descending" : "ascending";
    } else {
        direction = "ascending";
    }
    currentColumn = column;

    for (let i = 0; i < paginateddata.length - 1; i++) {
        for (let j = 0; j < paginateddata.length - i - 1; j++) {

            let a = paginateddata[j];
            let b = paginateddata[j + 1];

            let valueA = a[column] || "";
            let valueB = b[column] || "";

            if (column === "PhoneNo") {
                valueA = Number(valueA);
                valueB = Number(valueB);
            }

            if (column === "BirthOfDate") {
                valueA = new Date(valueA);
                valueB = new Date(valueB);
            }

            if (column === "isstatus") {
                valueA = valueA === "true";
                valueB = valueB === "true";
            }

            if (column === "Country") {
                valueA = country.find(c => c.id == a.Country)?.name || "";
                valueB = country.find(c => c.id == b.Country)?.name || "";
            }

            if (column === "State") {
                valueA = state.find(s => s.id == a.State)?.name || "";
                valueB = state.find(s => s.id == b.State)?.name || "";
            }

            if (column === "City") {
                valueA = city.find(c => c.id == a.City)?.name || "";
                valueB = city.find(c => c.id == b.City)?.name || "";
            }

            let compare =
                direction === "ascending"
                    ? valueA > valueB
                    : valueA < valueB;

            if (compare) {
                let temp = paginateddata[j];
                paginateddata[j] = paginateddata[j + 1];
                paginateddata[j + 1] = temp;
            }
        }
    }
    displaySearchResult(paginateddata);
}