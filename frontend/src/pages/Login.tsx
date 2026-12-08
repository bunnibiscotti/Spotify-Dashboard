export default function Login() {

    // I'll need to make this more legible...
    const AUTH_URL = "https://accounts.spotify.com/authorize?client_id=c83c371075f9444cb871424786a56d43&response_type=code&redirect_uri=http://127.0.0.1:5173/callback&scope=streaming%20user-read-email%20user-read-private%20user-library-read%20user-library-modify%20user-read-playback-state%20user-modify-playback-state"

    return (
        <>
            <div>
                <a href={AUTH_URL}>Login with Spotify</a>
            </div>
        </>
    );
}