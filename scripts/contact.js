$(document).ready(function () {
    $("#hideMenu").click(function() {
		$(".contactFormSection").toggle();
        
        if ($(this).text() === "Hide Menu") {
            $(this).text("Show Menu");
        } else {
            $(this).text("Hide Menu");
        }       
	});

    $("#contactForm").submit(function() {
		var full_name = $("#full_name").val();
        var email = $("#email").val();
        var contact = $("#number").val();
        var comment = $("#comments").val(); 
		
		if (full_name === "" && email === "" && contact === "" && comment === "") {
			alert("Please enter your details!");
            return false;
		} else if (full_name === "") {
            alert("Please enter your full name");
            return false;
        } else if (email === "") {
            alert("Please enter your email");
            return false;
        } else if (contact === "") {
            alert("Please enter your contact number");
            return false;
        } else if (comment === "") {
            alert("Please enter your comment");
            return false;
        }		
	});
});
