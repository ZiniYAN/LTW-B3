    function validateRequired(fieldId, errorId, fieldName) {
        const field = document.getElementById(fieldId);
    const error = document.getElementById(errorId);
    if (field.value.trim() === '') {
        error.textContent = `${fieldName} không được để trống.`;
    return false;
        }
    error.textContent = '';
    return true;
    }

    function validatePhone() {
        const phoneField = document.getElementById('phone');
    const phoneError = document.getElementById('phoneError');
    const phoneValue = phoneField.value.trim();
    if (phoneValue === '') {
        phoneError.textContent = 'Số điện thoại không được để trống.';
    return false;
        }
    if (phoneValue.length < 10 || !/^\d+$/.test(phoneValue)) {
         }
    phoneError.textContent = '';
    return true;
    }

    document.getElementById('officeBtn').addEventListener('click', function() {
        alert('Bạn chọn giao hàng tại văn phòng');
    });

    document.getElementById('homeBtn').addEventListener('click', function() {
        alert('Bạn chọn giao hàng tại nhà riêng');
    });

    document.getElementById('saveBtn').addEventListener('click', function() {
        const isNameValid = validateRequired('name', 'nameError', 'Tên');
    const isPhoneValid = validatePhone();
    const isAddressValid = validateRequired('address', 'addressError', 'Địa chỉ');
    const isProvinceValid = validateRequired('province', 'provinceError', 'Tỉnh/thành phố');
    const isDistrictValid = validateRequired('district', 'districtError', 'Quận/Huyện');
    const isWardValid = validateRequired('ward', 'wardError', 'Phường/Xã');

    if (isNameValid && isPhoneValid && isAddressValid && isProvinceValid && isDistrictValid && isWardValid) {
        alert('Lưu thông tin thành công');
        } else {
        alert('Thông tin nhập không hợp lệ');
        }
    });