// Sample activity records. New records stay in this array during runtime.
let activities = [
    {name: "Python Workshop", category: "Workshop", date: "2026-11-10", status: "Completed", role: "Participant", organizer: "Coding Club", notes: "Practiced basic Python programs."},
    {name: "Campus Coding Challenge", category: "Competition", date: "2026-11-28", status: "Ongoing", role: "Team Member", organizer: "Tech Society", notes: ""},
    {name: "Campus Clean-up Drive", category: "Volunteering", date: "2026-12-05", status: "Upcoming", role: "Volunteer", organizer: "Student Club", notes: ""},
    {name: "Photography Club Meet", category: "Club Activity", date: "2026-11-15", status: "Completed", role: "Member", organizer: "Photography Club", notes: "Learned framing techniques."}
];
let editIndex = -1;

// Update the four dashboard counters.
function updateDashboard() {
    let completed = 0;
    let ongoing = 0;
    let upcoming = 0;
    for (let i = 0; i < activities.length; i++) {
        if (activities[i].status === "Completed") completed++;
        else if (activities[i].status === "Ongoing") ongoing++;
        else if (activities[i].status === "Upcoming") upcoming++;
    }
    document.getElementById("total").textContent = activities.length;
    document.getElementById("completed").textContent = completed;
    document.getElementById("ongoing").textContent = ongoing;
    document.getElementById("upcoming").textContent = upcoming;
}

// Display the array in a table, with search and filters.
function showActivities() {
    let search = document.getElementById("search").value.toLowerCase();
    let category = document.getElementById("filterCategory").value;
    let status = document.getElementById("filterStatus").value;
    let table = document.getElementById("activityList");
    table.innerHTML = "";
    let count = 0;
    for (let i = 0; i < activities.length; i++) {
        let a = activities[i];
        if (!a.name.toLowerCase().includes(search) && !a.organizer.toLowerCase().includes(search)) continue;
        if (category !== "All" && a.category !== category) continue;
        if (status !== "All" && a.status !== status) continue;

        let row = table.insertRow();
        let nameCell = row.insertCell();
        nameCell.textContent = a.name;
        if (a.notes !== "") {
            let note = document.createElement("small");
            note.textContent = a.notes;
            nameCell.appendChild(note);
        }
        row.insertCell().textContent = a.category;
        row.insertCell().textContent = a.date;
        let roleCell = row.insertCell();
        roleCell.textContent = a.role;
        let org = document.createElement("small");
        org.textContent = a.organizer;
        roleCell.appendChild(org);
        let badge = document.createElement("span");
        badge.className = "status " + a.status;
        badge.textContent = a.status;
        row.insertCell().appendChild(badge);
        let actions = row.insertCell();
        // i is the original array index, even when a filter is active.
        actions.innerHTML = '<button class="edit" onclick="editActivity(' + i + ')">Edit</button> <button class="delete" onclick="deleteActivity(' + i + ')">Delete</button>';
        count++;
    }
    document.getElementById("recordCount").textContent = "Showing " + count + " of " + activities.length + " activities";
    document.getElementById("empty").hidden = count !== 0;
    updateDashboard();
}

// Read and validate the form, then add or update the activity.
function saveActivity(event) {
    event.preventDefault();
    let name = document.getElementById("activityName").value.trim();
    let category = document.getElementById("category").value;
    let date = document.getElementById("eventDate").value;
    let status = document.getElementById("status").value;
    let role = document.getElementById("role").value.trim();
    let organizer = document.getElementById("organizer").value.trim();
    let notes = document.getElementById("notes").value.trim();
    if (name === "" || category === "" || date === "" || role === "" || organizer === "") {
        showMessage("Please fill all required fields.", true);
        return;
    }
    let activity = {name: name, category: category, date: date, status: status, role: role, organizer: organizer, notes: notes};
    let message = "Activity added successfully!";
    if (editIndex === -1) activities.push(activity);
    else {
        activities[editIndex] = activity;
        message = "Activity updated successfully!";
    }
    resetForm();
    // Reset filters so the saved record can be seen.
    document.getElementById("search").value = "";
    document.getElementById("filterCategory").value = "All";
    document.getElementById("filterStatus").value = "All";
    showActivities();
    showMessage(message, false);
}

// Load an existing activity into the same form for editing.
function editActivity(index) {
    let a = activities[index];
    editIndex = index;
    document.getElementById("activityName").value = a.name;
    document.getElementById("category").value = a.category;
    document.getElementById("eventDate").value = a.date;
    document.getElementById("status").value = a.status;
    document.getElementById("role").value = a.role;
    document.getElementById("organizer").value = a.organizer;
    document.getElementById("notes").value = a.notes;
    document.getElementById("formTitle").textContent = "Edit activity";
    document.getElementById("saveButton").textContent = "Update Activity";
    document.getElementById("cancelButton").hidden = false;
    showMessage("", false);
    document.getElementById("activityName").focus();
}

// Remove an activity from the array after confirmation.
function deleteActivity(index) {
    if (confirm("Delete this activity?")) {
        activities.splice(index, 1);
        resetForm();
        showActivities();
        showMessage("Activity deleted successfully!", false);
    }
}

function resetForm() {
    editIndex = -1;
    document.getElementById("activityForm").reset();
    document.getElementById("formTitle").textContent = "Add an activity";
    document.getElementById("saveButton").textContent = "Add Activity";
    document.getElementById("cancelButton").hidden = true;
    showMessage("", false);
}

function showMessage(message, error) {
    let output = document.getElementById("message");
    output.textContent = message;
    if (error) output.className = "error";
    else output.className = "";
}

// Run saveActivity when the form is submitted, and show initial records.
document.getElementById("activityForm").addEventListener("submit", saveActivity);
showActivities();
