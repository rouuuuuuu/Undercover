document.addEventListener("DOMContentLoaded", function() {
    // Add event listener for login form
    document.getElementById("login-form").addEventListener("submit", function(event) {
        event.preventDefault(); // Prevent the form from submitting normally
        
        // Get the username entered by the user
        var username = document.getElementById("username").value;
        
        // Do something with the username, such as storing it in a variable or sending it to a server
        console.log("Username entered:", username);

        // Redirect to game.html
        window.location.href = "game.html";
    });

    // Add event listener for join room form
    document.getElementById("join-room-form").addEventListener("submit", function(event) {
        event.preventDefault(); // Prevent the form from submitting normally
        
        // Get the username and room code entered by the user
        var username = document.getElementById("username-join").value;
        var roomCode = document.getElementById("room-code").value;
        
        // Do something with the username and room code, such as storing them in variables or sending them to a server
        console.log("Username entered:", username);
        console.log("Room code entered:", roomCode);
    });

})