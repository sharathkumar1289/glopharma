$('#loginForm').submit(function (e) {
    e.preventDefault();

    $.post('/User/LoginUser', {
        username: $('#inputEmail').val(),
        password: $('#inputPassword').val()
    }, function (data) {
        if (data.success) {
            window.location.href = '/Home/Dashboard';
        } else {
            alert(data.message);
        }
    }).fail(function () {
        alert("Server error. Please try again later.");
    });
});