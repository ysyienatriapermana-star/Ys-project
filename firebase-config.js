firebase.initializeApp({
    apiKey: "AIzaSyAAjkBFsrlbw_1nlXnJc-GMFkdXJ4v-W90",
    authDomain: "saldo-835ca.firebaseapp.com",
    databaseURL: "https://saldo-835ca-default-rtdb.firebaseio.com",
    projectId: "saldo-835ca",
    storageBucket: "saldo-835ca.firebasestorage.app",
    messagingSenderId: "428133671024",
    appId: "1:428133671024:web:3e2d00f512e7de9bb194b5",
    measurementId: "G-HW3VW6CKP2"
});

window.firebaseAuth = firebase.auth();
window.firebaseDatabase = firebase.database();
window.firebaseAuthReady = new Promise(resolve => {
    window.firebaseAuth.onAuthStateChanged(resolve);
});

let saveQueue = Promise.resolve();
window.saveGameCloud = async data => {
    const snapshot = JSON.parse(JSON.stringify(data));
    const save = saveQueue.catch(() => {}).then(async () => {
        const user = await window.firebaseAuthReady;
        let session;
        try {
            session = JSON.parse(localStorage.getItem("gameKlikTompelSession") || "null");
        } catch (error) {
            throw new Error("Sesi akun tidak valid.");
        }

        if (!user || !session || user.uid !== session.uid) {
            throw new Error("Sesi Firebase tidak cocok. Silakan login kembali.");
        }

        await window.firebaseDatabase
            .ref(`users/${user.uid}/slots/slot${session.slot + 1}`)
            .set(snapshot);
    });
    saveQueue = save;
    await save;
};
