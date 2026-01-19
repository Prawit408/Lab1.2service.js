const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
// บรรทัดนี้สำคัญที่สุดในการแก้ปัญหาหน้าขาว
app.use(express.static(__dirname));

app.get('/api/user', (req, res) => {
    res.json({
        name: "นายปราวิต ประภาวรารัตน์",
        id: "6604101408"
    });
});

app.listen(3000, () => console.log('Server running on port 3000'));