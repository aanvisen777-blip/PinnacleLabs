// Mock Database of Valid Certificates
const certificateDatabase = {
    "CERT-12345": {
        name: "John Doe",
        course: "Advanced Web Development",
        date: "June 15, 2025",
        status: "Active"
    },
    "CERT-98765": {
        name: "Jane Smith",
        course: "Cybersecurity Fundamentals",
        date: "July 20, 2025",
        status: "Active"
    }
};

// Function to verify certificate
function verifyCertificate(id = null) {
    const inputId = id || document.getElementById('cert-input').value.trim();
    const resultContainer = document.getElementById('result-container');
    
    // Clear previous results
    resultContainer.innerHTML = "";
    resultContainer.classList.remove('hidden', 'valid', 'invalid');

    if (!inputId) {
        alert("Please enter a Certificate ID.");
        return;
    }

    // Check against mock database
    if (certificateDatabase[inputId]) {
        const cert = certificateDatabase[inputId];
        resultContainer.classList.add('valid');
        resultContainer.innerHTML = `
            <h3><span style="font-size: 1.2em;">✔</span> Verified</h3>
            <p><strong>Name:</strong> ${cert.name}</p>
            <p><strong>Course:</strong> ${cert.course}</p>
            <p><strong>Issue Date:</strong> ${cert.date}</p>
            <p><strong>Status:</strong> ${cert.status}</p>
        `;
    } else {
        resultContainer.classList.add('invalid');
        resultContainer.innerHTML = `
            <h3><span style="font-size: 1.2em;">✖</span> Not Found</h3>
            <p>The Certificate ID <strong>${inputId}</strong> does not exist in our records.</p>
        `;
    }
}

// Check for URL parameter '?rid=' on page load
window.onload = function() {
    const urlParams = new URLSearchParams(window.location.search);
    const rid = urlParams.get('rid');

    if (rid) {
        // If the RID is base64 encoded (common in URLs), verify it here.
        // For this demo, we assume the RID is plain text or matches the DB keys.
        // In a real scenario, you might decode it: atob(rid)
        document.getElementById('cert-input').value = rid;
        verifyCertificate(rid);
    }
};