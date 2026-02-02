function generateQRCode() {
    try {
        const now = new Date();
        const dateStr = now.toISOString().split('T')[0];
        
        // بيانات الباركود
        const qrData = `ATTENDANCE:${currentUser.id}:${dateStr}:${Math.random().toString(36).substr(2, 9)}`;
        
        // إنشاء عنصر جديد للQR
        const container = document.getElementById('qrContainer');
        container.innerHTML = '<div id="qrcode"></div>';
        
        // إنشاء الباركود
        const qrcode = new QRCode(document.getElementById("qrcode"), {
            text: qrData,
            width: 200,
            height: 200,
            colorDark: "#000000",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });
        
        console.log('✅ QR Code created successfully');
        return true;
        
    } catch (error) {
        console.error('❌ QR Code error:', error);
        return false;
    }
}
