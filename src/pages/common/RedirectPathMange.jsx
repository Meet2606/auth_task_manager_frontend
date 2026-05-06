export function loginRedirectCall() {
    window.location.href = '/tasks';
}

export function logOutRedirectCall() {
    sessionStorage.clear();
    window.location.href = '/login';
}

export function loginStoreData(data) {
    sessionStorage.setItem('AisLogin', true);
    sessionStorage.setItem('Aemail', data.email);
    sessionStorage.setItem('Atoken', data.token);
    sessionStorage.setItem('Aname', data.name);
    loginRedirectCall();
}

export function getName() {
    return sessionStorage.getItem('Aname');
}
