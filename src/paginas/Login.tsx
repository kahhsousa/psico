import { GoogleLogin, googleLogout } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";

export function Login() {
    const navigate = useNavigate();

    function handleLogout() {
        googleLogout();
    }

    return (
        <>
            <GoogleLogin
                onSuccess={(credentialResponse) => {
                    if (!credentialResponse.credential) return;

                    console.log(credentialResponse);
                    console.log(jwtDecode(credentialResponse.credential));

                    navigate("/");
                }}
                onError={() => console.log("Login failed")}
                auto_select={true}
            />
        </>
    );
}