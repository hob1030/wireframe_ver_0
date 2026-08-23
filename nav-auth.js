"use strict";


let currentUser = null;


// 현재 로그인 상태 확인
async function checkLoginStatus() {

    try {

        const response =
            await fetch(
                "/api/users/me"
            );


        if (response.ok) {

            currentUser =
                await response.json();

            showLoggedInNav();

        } else {

            currentUser =
                null;

            showLoggedOutNav();
        }

    } catch (error) {

        console.error(
            "로그인 상태 확인 실패:",
            error
        );

        showLoggedOutNav();
    }
}


// 로그인 안 한 상태
function showLoggedOutNav() {

    const authArea =
        document.getElementById(
            "authArea"
        );


    if (!authArea) {

        return;
    }


    authArea.innerHTML = `
        <a href="login.html">
            로그인
        </a>

        <a href="signup.html">
            회원가입
        </a>
    `;
}


// 로그인한 상태
function showLoggedInNav() {

    const authArea =
        document.getElementById(
            "authArea"
        );


    if (!authArea) {

        return;
    }


    authArea.innerHTML = `
        <a href="chat.html">
            채팅
        </a>

        <a href="profile.html">
            내 프로필
        </a>

        <button
            type="button"
            id="logoutButton"
            class="btn"
        >
            로그아웃
        </button>
    `;


    const logoutButton =
        document.getElementById(
            "logoutButton"
        );


    logoutButton.addEventListener(
        "click",
        logout
    );
}


// 로그아웃
async function logout() {

    const response =
        await fetch(
            "/api/auth/logout",
            {
                method: "POST"
            }
        );


    if (response.ok) {

        window.location.href =
            "index.html";
    }
}


// 로그인 필요한 페이지로 이동
async function requireLoginPage(
    destination
) {

    try {

        const response =
            await fetch(
                "/api/users/me"
            );


        if (
            response.status === 401
        ) {

            alert(
                "로그인이 필요합니다."
            );


            window.location.href =
                "login.html";

            return;
        }


        if (!response.ok) {

            alert(
                "로그인 정보를 확인할 수 없습니다."
            );

            return;
        }


        window.location.href =
            destination;

    } catch (error) {

        console.error(error);

        alert(
            "로그인 정보를 확인하지 못했습니다."
        );
    }
}


// 로그인 필요한 링크들 처리
function setupProtectedLinks() {

    const protectedLinks =
        document.querySelectorAll(
            "[data-login-required]"
        );


    protectedLinks.forEach(
        function (link) {

            link.addEventListener(
                "click",
                function (event) {

                    event.preventDefault();


                    const destination =
                        link.getAttribute(
                            "href"
                        );


                    requireLoginPage(
                        destination
                    );
                }
            );
        }
    );
}


// 시작
async function startNavAuth() {

    await checkLoginStatus();

    setupProtectedLinks();
}


startNavAuth();