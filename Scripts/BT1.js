function getValue(id) {
    return document.getElementById(id).value;
}
function Check() {    
    const mssv = getValue('mssv');
    const fullName = getValue('name');
    const age = getValue('age');
    let flag = true;
    // 1. mssv
    if (mssv.trim() == '' || mssv.length !== 10) {
        flag = false;
        document.getElementById("notice_mssv").textContent = `Mã sinh viên gồm 10 ký tự`;
    }
    // 2. name
    if (fullName == "" || fullName.length > 30) {
        flag = false;
        document.getElementById("notice_name").innerHTML = "Họ tên không rỗng và < 30 ký tự";
    }
    // 3. age
    if (age < 18) {
        flag = false;
        document.getElementById('notice_age').innerHTML = `Tuổi phải > 18`;
    }

    // 4. Ngoại ngữ
    if (HandleValueCheckBox('language').length != 0) {
        document.getElementById('notice_language').innerHTML = HandleValueCheckBox('language');
    }
    else {
        document.getElementById('notice_language').innerHTML = "Vui lòng chọn 1 ngôn ngữ";
    }
    // 6. Submit
    const submitCheck = document.getElementById("notice_submit");
    if (flag == false) {
        submitCheck.style.display = "inline";
    }
    return flag;
}

function HandleValueCheckBox(name) {
    const checkBox = document.querySelectorAll(`input[name="${name}"]:checked`);
    let values = [];
    checkBox.forEach(box => {
        values.push(box.value);
    });
    return values.join(", ");
}

// 5. Chuyên ngành
function Select() {
    document.getElementById("major").addEventListener("change", function () {
        const value = this.value;
        const res = document.getElementById("content");
        if (value == "HeThong") {
            res.textContent = "Phân tích & Thiết kế";
        }
        else if (value == "PhanMem") {
            res.textContent = "Lập trình";
        }
        else if (value == "MangMayTinh") {
            res.textContent = "Quản lý mạng";
        }
        else {
            res.textContent = "Invalid!";
        }
    });
}