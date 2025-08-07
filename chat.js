document.addEventListener("DOMContentLoaded", function() {
  const chatToggle = document.getElementById("chatToggle");
  const chatWindow = document.getElementById("chatWindow");

  chatToggle.addEventListener("click", function() {
    chatWindow.classList.toggle("open");
  });

  const chatForm = document.getElementById("chatForm");
  chatForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const messageInput = document.getElementById("chatMessage");
    const message = messageInput.value.trim();
    if(message !== ""){
      const chatMessages = document.getElementById("chatMessages");
      // Display user's message
      let userMsg = document.createElement("div");
      userMsg.className = "chat-message";
      userMsg.textContent = "You: " + message;
      chatMessages.appendChild(userMsg);
      messageInput.value = "";
      
      // Intelligent chatbot logic using simple keyword matching
      setTimeout(function(){
        let reply = document.createElement("div");
        reply.className = "chat-reply";
        const lowerMsg = message.toLowerCase();
        
        if(lowerMsg.includes("fare")) {
          reply.textContent = "Support: Our fare is calculated based on distance, vehicle type, and additional charges. Would you like more details?";
        } else if(lowerMsg.includes("book") || lowerMsg.includes("ride")) {
          reply.textContent = "Support: Sure, I can help you book a ride. Please provide your pickup location.";
        } else if(lowerMsg.includes("cancel")) {
          reply.textContent = "Support: I'm sorry to hear that. To cancel a booking, please visit the bookings page.";
        } else if(lowerMsg.includes("hello") || lowerMsg.includes("hi")) {
          reply.textContent = "Support: Hello! How can I assist you today?";
        } else if(lowerMsg.includes("logistics")) {
          reply.textContent = "Support: Our logistics service offers seamless support for your business needs. Would you like to know more?";
        } else if(lowerMsg.includes("driver")) {
          reply.textContent = "Support: You can view your driver dashboard after logging in.";
        } else {
          reply.textContent = "Support: Thank you for reaching out! We'll get back to you shortly.";
        }
        chatMessages.appendChild(reply);
      }, 1000);
    }
  });
});


  