import './App.css';
import UploadImage from './components/uploadImage';
import { useState, useEffect } from 'react';
import axios from 'axios';
import qs from 'qs';
const API_BASE_URL = import.meta.env.VITE_HOST_URL || 'http://localhost:3030';

function App() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    axios.get(`${API_BASE_URL}/images`)
      .then(({ data }) => setImages(data))
      .catch((error) => console.error('Failed to load images', error));
  }, []);

  const imageClick = (img) => {
    console.log('You clicked ' + img);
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
  
  const deleteImage = (img) => {
    console.log('You deleted ' + img);
    var data = qs.stringify({
      'image': img
    });

    var config = {
        method: 'post',
        url: `${API_BASE_URL}/deleteImage`,
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        data : data
    };

    axios(config)
    .then((response) => {
        console.log(response);
        alert("Image successfully deleted");
    }).catch((error) => {
    });
  }

  const endStream = () => {
    console.log('You clicked end stream');
    var data = qs.stringify({
      'image': 'end'
    });

    var config = {
        method: 'post',
        url: `${API_BASE_URL}/endStream`,
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        data : data
    };

    axios(config)
    .then((response) => {
        console.log(response);
        alert("Stream successfully ended");
    }).catch((error) => {
    });
  }


  return (
    <div className="App">
      <header className="App-header">
        RGB Matrix Image App
        <button type="button" className="stop-stream" onClick={endStream}>&times;Stop Image Stream&times;</button>
      </header>
      <div className="grid">
      {images.map((img, index) => (
        <div className='photo-container'>
          <img className="photo" key={index} src={img} alt={img} onClick={() => imageClick(img)} />
          <button
            type="button"
            className="delete"
            data-dismiss="modal"
            aria-label="Close"
            onClick={() => deleteImage(img)}
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
      ))}
      </div>
      <UploadImage />
    </div>
  );
}

export default App;