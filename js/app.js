console.log("CartShare is running!");
const username = document.getElementById("username");

const createRoomBtn = document.getElementById("createRoomBtn");
const joinRoomBtn = document.getElementById("joinRoomBtn");

const joinRoomSection = document.getElementById("joinRoomSection");
const roomCodeInput = document.getElementById("roomCode");

const submitJoinBtn = document.getElementById("submitJoinBtn");
const message = document.getElementById("message");

// Generate unique room code
function generateRoomCode() {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
}

// Create Room
createRoomBtn.addEventListener("click", function () {

    const name = username.value.trim();

    if (name === "") {
        message.textContent = "Please enter your name!";
        return;
    }

    const roomCode = generateRoomCode();

    const room = {
        code: roomCode,
        members: [name],
        items: [],
        activity: []
    };

    localStorage.setItem("cartshare_" + roomCode, JSON.stringify(room));

    localStorage.setItem("currentUser", name);
    localStorage.setItem("currentRoom", roomCode);

    message.textContent = "Room created! Your code is: " + roomCode;
openDashboard(roomCode);
    console.log(room);
});

// Show Join Room section
joinRoomBtn.addEventListener("click", function () {

    const name = username.value.trim();

    if (name === "") {
        message.textContent = "Please enter your name first!";
        return;
    }

    joinRoomSection.classList.remove("hidden");

});

// Join existing Room
submitJoinBtn.addEventListener("click", function () {

    const name = username.value.trim();
    const roomCode = roomCodeInput.value.trim().toUpperCase();

    const savedRoom = localStorage.getItem("cartshare_" + roomCode);

    if (!savedRoom) {
        message.textContent = "Room not found!";
        return;
    }

    const room = JSON.parse(savedRoom);

    if (!room.members.includes(name)) {
        room.members.push(name);
    }

    localStorage.setItem("cartshare_" + roomCode, JSON.stringify(room));

    localStorage.setItem("currentUser", name);
    localStorage.setItem("currentRoom", roomCode);

    message.textContent = "Successfully joined room: " + roomCode;
openDashboard(roomCode);
    console.log(room);
});
function openDashboard(roomCode) {

    document.querySelector(".navbar").style.display = "none";
    document.querySelector(".hero").style.display = "none";

    document.getElementById("dashboard").classList.remove("hidden");

    document.getElementById("displayRoomCode").textContent = roomCode;
  initializeDashboard(roomCode);
}
