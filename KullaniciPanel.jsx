import React ,{useState} from "react";
import "./App.css"



function KullaniciPanel() {
    const[user,setUser]=useState({
        isim:"yaren beren öztürk",
        email:"yarenberen@hotmail.com",
        telefon:"5555555555",
        cinsiyet:"Kadın"

    });
    const[visible,setVisible]=useState(true);
    const handleChange =(e)=>{
        setUser({
            ...user,
            [e.target.name]:e.target.value
        });
    };

    const handleUpdate =()=>{
        console.log("Bilgiler güncellendi:",user);
    };
  return (
	
    <div className="container">
        <button className="btn btn-info"
        onClick={()=>setVisible(!visible)}>
            {visible ? "Bilgileri Gizle" : "Bilgileri Göster"}
        </button>
        {visible &&(
            <div className="user-info">
                <h2>Kullanıcı Bilgileri</h2>
                <div className="mb-3">
                    <label>İsim</label>
                    <input
                    className="form-control"
                    name="isim"
                    value={user.isim}
                    onChange={handleChange}
                    />
                  </div>
                <div className="mb-3">
                    <label>Email</label>
                    <input
                    className="form-control"
                    name="email"
                    value={user.email}
                    onChange={handleChange}
                    />
                 </div>
                 <div className="mb-3">
                    <label>Telefon</label>
                    <input
                    className="form-control"
                    name="telefon"
                    value={user.telefon}
                    onChange={handleChange}
                    />
                </div>
                <div className="mb-3">
                    <label>Cinsiyet</label>
                    <select
                      className="form-control"
                      name="cinsiyet"
                      value={user.cinsiyet}
                      onChange={handleChange}
                    >
                    <option>Erkek</option>
                    <option>Kadın</option>
                    <option>Diğer</option>
                    </select>
                </div>
                <div className="d-flex gap-2">
                    <button className="btn btn-success" onClick={handleUpdate}>Güncelle</button>
                    <button className="btn btn-warning">Hesabımı Dondur</button>
                    <button className="btn btn-danger">Hesabımı Sil</button>
                </div>
               
            </div>
        )}
        <button className="btn btn-danger mt-3">Çıkış Yap</button>
    </div>

  );
}
export default KullaniciPanel;