let username = document.getElementById("name");
let password = document.getElementById("password");
let form = document.getElementById("form");
let errorElement = document.getElementById("Error");

form.addEventListener("submit", function(e){
    e.preventDefault(); // หยุดการ submit ไว้ก่อน

    let message = [];
    errorElement.style.color = "red";

    if (username.value === '' || username.value == null){
        message.push("Username is required");
    }

    if (password.value === '' || password.value == null){
        message.push("Password is required");
    }

    if (username.value.length <= 6 && username.value.length > 0){
        message.push("Username must be longer than 6 characters");
    }

    if (password.value.length <= 6 && password.value.length > 0){
        message.push("Password must be longer than 6 characters");
    }

    if (message.length > 0){
        errorElement.innerHTML = message.join(", ");
        return; // หยุดไม่ให้ส่งข้อมูลไปเซิร์ฟเวอร์
    }

    // ถ้าไม่มี error ถึงจะส่งข้อมูลไป
    const user = {
        username: username.value,
        password: password.value
    };

    fetch(`http://localhost:3000/data?username=${user.username}`)
    .then(response => response.json())
    .then(data => {
        if(data.length > 0){
            alert("มีผู้ใช้นี้ในระบบแล้ว กรุณาใช้ชื่อผู้ใช้อื่น");
        } else {
            fetch("http://localhost:3000/data", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json; charset=utf-8'
                },
                body: JSON.stringify(user)
            })
            .then(response => response.json())
            .then(data => {
                alert("สมัครสมาชิกสำเร็จ username id: " + data.id);
                form.reset(); // เคลียร์ฟอร์มหลังสมัครสำเร็จ
                errorElement.innerHTML = ""; // เคลียร์ error
            })
            .catch(error => {
                console.log(error.message);
            });
        }
    })
    .catch(error => {
        console.log("เกิดข้อผิดพลาดในการตรวจสอบ:", error);
    });
});
