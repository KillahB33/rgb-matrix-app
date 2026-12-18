const axios = require("axios");
const qs = require('qs');
const API_BASE_URL = import.meta.env.VITE_HOST_URL || 'http://localhost:3030';

const SetImage=(img)=>{
    //const formData = new FormData();
    //formData.append('image', img);
    var data = qs.stringify({
        'image': img
    });
    
    var config = {
        method: 'post',
        url: `${API_BASE_URL}/setImage`,
        headers: { 
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        data : data
    };
    
    axios(config)
    .then((response) => {
        console.log(response);
        alert("RGBMatrix successfully updated");
    }).catch((error) => {
    });
}  

export default SetImage