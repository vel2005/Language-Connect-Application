import { useEffect, useState } from "react";
import { getProfile } from "../services/userService";

function Profile() {

    const [user, setUser] = useState(null);

    useEffect(() => {

        const loadProfile = async () => {

            try {

                const data = await getProfile();

                setUser(data);

            } catch (error) {

                console.error(error);

            }
        };

        loadProfile();

    }, []);

    if (!user) {
        return <h2>Loading...</h2>;
    }

    return (
        <div style={{ padding: "20px" }}>
            <h1>Profile</h1>

            <p><strong>Name:</strong> {user.name}</p>

            <p><strong>Username:</strong> {user.username}</p>

            <p><strong>Email:</strong> {user.email}</p>

            <p>
                <strong>Native Language:</strong>
                {" "}
                {user.nativeLanguage}
            </p>

            <p>
                <strong>Learning Language:</strong>
                {" "}
                {user.learningLanguage}
            </p>
        </div>
    );
}

export default Profile;