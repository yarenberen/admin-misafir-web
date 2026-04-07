import { Routes, Route, Link } from "react-router-dom"
import {  useState } from "react";
import "./App.css"
import {useNavigate } from "react-router-dom";
import Popup from 'reactjs-popup';
import 'reactjs-popup/dist/index.css';

function Home() {
  return (
    <div className="home-container">
      <h1>Hoş Geldiniz</h1>
      <h3>Lütfen Giriş Türünüzü Seçiniz:</h3>
      <Link to="/GirisYap"> Giriş Yap </Link>
      <Link to="/KayitOl"> Kayıt Ol </Link> 
      <Link to="/AdminGiris"> Admin Girişi </Link>
    </div>
  )
}

function GirisYap() {
 const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find(
      (u) =>
        u.isim === e.target.isim.value &&
        u.soyisim === e.target.soyisim.value &&
        u.sifre === e.target.sifre.value
      
    );

    if (!foundUser) {
      alert("Giriş Başarısız! Lütfen bilgilerinizi kontrol edin.");
      return;
    }

    
    const updatedUsers = users.map(u =>
      u.isim === foundUser.isim &&
      u.soyisim === foundUser.soyisim &&
      u.sifre === foundUser.sifre
        ? { ...u,islem:"Giriş",lastLogin: new Date().toISOString() }
        : u
    );
    
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    
    
    const updatedCurrentUser = updatedUsers.find(u =>
      u.isim === foundUser.isim &&
      u.soyisim === foundUser.soyisim &&
      u.sifre === foundUser.sifre
    );
    
    localStorage.setItem("currentUser", JSON.stringify(updatedCurrentUser));
    
    alert("Giriş Başarılı! Hoş Geldiniz, " + foundUser.isim + " " + foundUser.soyisim);
    navigate("/KullaniciPanel");
  };
    
  return (
    <div className="giris-container">
      <h1>Giriş Yapınız</h1>

      <form onSubmit={handleLogin}>
        <h2>Adınız:</h2>
        <input name="isim" type="text" placeholder="Adınızı Giriniz" /><br/>

        <h2>Soyadınız:</h2>
        <input name="soyisim" type="text" placeholder="Soyadınızı Giriniz" /><br/>

        <h2>Şifreniz:</h2>
        <input name="sifre" type="password" placeholder="Şifrenizi Giriniz" /><br/>

        <button className="giris-btn"type="submit">Giriş Yap</button>
        <Link to="/">Go Home</Link>
      </form>
     
    </div>
  );
}


function KullaniciPanel() {
  const navigate = useNavigate();
  const [user,setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("currentUser")) || {};
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prevUser) => ({
      ...prevUser,
      [name]: value,
    }));
  };
  const handleUpdate = () => {
    if (!user) return;

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = users.map((u) =>
      u.isim === user.isim && u.soyisim === user.soyisim ? user : u
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.setItem("currentUser", JSON.stringify(user));
    alert("Bilgileriniz güncellendi!");
  };
const handleDelete =() =>{
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const updatedUsers = users.filter((u) =>
    !(u.isim === user.isim && u.soyisim === user.soyisim)
  );

  localStorage.setItem("users", JSON.stringify(updatedUsers));
  localStorage.removeItem("currentUser");
  alert("Hesabınız silindi!");
  navigate("/");
}
const handleFreeze =() =>{
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const updatedUsers = users.map((u) =>
    u.isim === user.isim && u.soyisim === user.soyisim ? { ...u, isActive: false } : u
  );
  localStorage.setItem("users", JSON.stringify(updatedUsers));
  localStorage.removeItem("currentUser"); 
  alert("Hesabınız donduruldu. Çıkış yapıldı.");
  navigate("/"); 
};


  return (
    <div className="kullanici-container">
      <div className="welcome-message">
        <h5>
          Bu, giriş sonrası yönlendirilen kullanıcı sayfasıdır.
          <br />
          Kişisel bilgilerinizi görüntüleyebilir ve güncelleyebilirsiniz.
        </h5>
        <br />
        <Link to="/">Bilgilerimi Gizle</Link>
        <br />
        <h2>Bilgilerim</h2>
        <br />
      </div>

      <div className="user-card">
        <label>Adınız:</label>
        <input name="isim" value={user.isim || ""} onChange={handleChange} />
        <br />
        <label>Soyadınız:</label>
        <input
          name="soyisim"
          value={user.soyisim || ""}
          onChange={handleChange}
        />
        <br />
        <label>Email:</label>
        <input name="email" value={user.email || ""} onChange={handleChange} />
        <br />
        <label>Telefon:</label>
        <input
          name="telefon"
          value={user.telefon || ""}
          onChange={handleChange}
        />
        <br />
        
        <label>TC Kimlik No:</label>
        <input
          name="Tckimlik"
          value={user.Tckimlik || ""}
          onChange={handleChange}
          maxLength={11}
        />
        <br />
        <label>Cinsiyet:</label>
        <select
          name="cinsiyet"
          value={user.cinsiyet}
          onChange={handleChange}
        >
          <option value="">Seçiniz</option>
          <option value="Kadın">Kadın</option>
          <option value="Erkek">Erkek</option>
          <option value="Diğer">Diğer</option>
        </select>
       
        <br />
      
        <label>Admin:</label>
        <input name="admin" value={user.admin || ""} disabled />
      </div>

      <br />
      <button className="kk-btn" onClick={handleUpdate}>Bilgileri Güncelle</button>
      <button className="kk-btn" onClick={handleDelete}>Hesabı Sil</button>
      <button className="kk-btn" onClick={handleFreeze}>Hesabı Dondur</button>
      <br />
      <Link to="/">Çıkış Yap</Link>
    </div>
  );
}
  
function Loglar () {
  const [users] = useState(() => {
    return JSON.parse(localStorage.getItem("users")) || [];
  });
  
  const [filter, setFilter] = useState("");
  const [search, setSearch] = useState("");
  
  const filteredUsers = users.filter((user) => {
    const uygunFilter = filter === "" || user.islem === filter;
    const uygunSearch = user.Tckimlik
      .toLowerCase()
      .includes(search.toLowerCase());
    return uygunFilter && uygunSearch;
  });
  const sortedUsers = filteredUsers.sort((a, b) => {
    const dateA = new Date(a.lastLogin || a.createdAt);
    const dateB = new Date(b.lastLogin || b.createdAt);
    return dateB - dateA;
  });
  
const currentUser = JSON.parse(localStorage.getItem("currentUser")) || {};
const isAdmin = currentUser.admin ==="Evet";

if (!isAdmin) {
  alert("Bu sayfaya erişim izniniz yok! Admin olarak giriş yapınız.");  
}
  
  return (
    <div className="container-2">
      <Link to="/Admin">Admin Paneline Dön</Link>
  
      <select onChange={(e) => setFilter(e.target.value)}>
        <option value="">Tüm Kullanıcılar</option>
        <option value="Giriş">Giriş Yapan Kullanıcılar</option>
        <option value="Kayıt">Kayıt Olan Kullanıcılar</option>
      </select>
  
      <input
        type="text"
        placeholder="TCKN ile ara..."
        onChange={(e) => setSearch(e.target.value)}
      />
  
      <h1>İşlem Geçmişi</h1>
  
      <table border={2}>
        <thead>
          <tr>
            <th>ID</th>
            <th>TCKN</th>
            <th>TARİH</th>
            <th>İŞLEM</th>
            <th>AÇIKLAMA</th>
          </tr>
        </thead>
  
        <tbody>
          {filteredUsers.map((user, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{user.Tckimlik}</td>
              <td>
              {
             sortedUsers === "Giriş"? new Date(user.lastLogin ).toLocaleString()       : new Date(user.createdAt).toLocaleString()

               }
              </td>
            
              <td>{ user.islem || "Henüz işlem yok"}</td>
              <td>
                {user.islem === "Giriş"
                  ? "Kullanıcı giriş yaptı"
                  : user.islem === "Kayıt"
                  ? "Kullanıcı kayıt oldu"
                  : "Henüz işlem yok"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
  
      <Link to="/">Çıkış Yap</Link>
    </div>
  );
}
  
function KayitOl () {
  const ADMIN_CONST = "ybo992447"
  const navigate = useNavigate();
  const [user, setUser] = useState({
    isim: "",
    soyisim: "",
    email: "",
    telefon: "",
    cinsiyet: "",
    Tckimlik:"",
    sifre:"",
    admin:"",
    adminCode:"",
    islem:"Kayıt",
    isActive: true,
    createdAt: new Date().toISOString(),
    

  });
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    

    setUser((prevUser) => ({
      ...prevUser,
      [name]: value,
    }));
  };
  
  const handleTckimlikChange = (e) => {
    const { name, value } = e.target;
  
    // sadece rakam
    if (!/^\d*$/.test(value)) return;
  
    // 11 haneden fazlasını engelle
    if (value.length > 11) return;
   
  
    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  
  };
    
  const handleRegister = (e) => {
    e.preventDefault();
  const users=JSON.parse(localStorage.getItem("users")) || [];
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(user));
  if(user.admin==="Hayır"){
  alert("Kayıt Başarılı! ");
  navigate("/KullaniciPanel");
  }else if(user.admin==="Evet" && user.adminCode === ADMIN_CONST){
    alert("Admin Kaydı Başarılı! ");
    localStorage.setItem("currentUser", JSON.stringify(user));
    navigate("/Admin");
  }
  };
 
  return (
    <form onSubmit={handleRegister}>

   
    <div className="container" >
      <h1>Kayıt Ol</h1>
      
      <div>
        <label>İsim:</label>
        <input
          type="text"
          name="isim"
          value={user.isim}
          onChange={handleChange}
        />
      </div>
     
      <div>
        <label>Soyisim:</label>
        <input
          type="text"
          name="soyisim"
          value={user.soyisim}
          onChange={handleChange}
        />
      </div>
     
      <div>
        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={user.email}
          onChange={handleChange}
        />
      </div>
      
      <div>
        <label>Telefon:</label>
        <input
          type="text"
          name="telefon"
          value={user.telefon}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>TC Kimlik No:</label>
        <input
          type="text"
          name="Tckimlik"
          value={user.Tckimlik}
          onChange={handleTckimlikChange}
          maxLength={11}
         
          
        />
      </div>
      <div>
        <label>Şifre:</label>
        <input
          type="password"
          name="sifre"
          placeholder="Şifrenizi Belirleyiniz"
          value={user.sifre}
          onChange={handleChange}
          
        />
        

      </div>
      
      <div>
        <label>Cinsiyet:</label>
        <select
          name="cinsiyet"
          value={user.cinsiyet}
          onChange={handleChange}
        >
          <option value="">Seçiniz</option>
          <option value="Kadın">Kadın</option>
          <option value="Erkek">Erkek</option>
          <option value="Diğer">Diğer</option>
        </select>
      </div>
      
      
      

<div>
  <label>Admin Misiniz?</label>
  <select
    name="admin"
    value={user.admin}
    onChange={handleChange}
  >
    <option value="">Seçiniz</option>
    <option value="Evet">Evet</option>
    <option value="Hayır">Hayır</option>
  </select>
</div>

{user.admin === "Evet" && (
  <>
    <h3>Admin Kodunu Giriniz:</h3>

    <input
      type="password"
      name="adminCode"
      value={user.adminCode || ""}
      onChange={handleChange}
    />

    {user.adminCode === ADMIN_CONST ? (
      <>
        <p style={{color:"green"}}>Admin doğrulandı!</p>
        
       
      </>
    ) : (
      user.adminCode && (
        <p style={{ color: "red" }}>
          Admin kodunu doğru giriniz!
        </p>
      ) 
    )}
  </>
)}



<br />
<button className="kayit-btn" type="submit">Kayıt Ol</button>
<Link to="/">Go Home</Link>
      
    </div>
    </form>
  );
}
function AdminGiris() {
  const navigate = useNavigate();
  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    
    const foundUser = users.find(
      (u) =>
        u.isim.trim().toLowerCase() === e.target.isim.value.trim().toLowerCase()&&
        u.soyisim.trim().toLowerCase() === e.target.soyisim.value.trim().toLowerCase() &&
        u.sifre === e.target.sifre.value &&
        u.admin === "Evet" &&
        u.adminCode === "ybo992447"
        
    );

    if (!foundUser) {
      alert("Giriş Başarısız! Lütfen bilgilerinizi kontrol edin.");
      return;
    }
    else {
      alert("Giriş Başarılı! Hoş Geldiniz, " + foundUser.isim + " " + foundUser.soyisim);
      localStorage.setItem("currentUser", JSON.stringify(foundUser));
      navigate("/Admin");
    }
    
    
  };

    
  return (
    <div className="giris-container">
      <h1>Admin Girişi Yapınız</h1>

      <form onSubmit={handleLogin}>
        <h2>Adınız:</h2>
        <input name="isim" type="text" placeholder="Adınızı Giriniz" /><br/>

        <h2>Soyadınız:</h2>
        <input name="soyisim" type="text" placeholder="Soyadınızı Giriniz" /><br/>

        <h2>Şifreniz:</h2>
        <input name="sifre" type="password" placeholder="Şifrenizi Giriniz" /><br/>

        <h2>Admin Kodu:</h2>
        <input name="adminCode" type="password" placeholder="Admin Kodunu Giriniz" /><br/>

        <button  className=" adm-btn"type="submit">Giriş Yap</button>
        <Link to="/">Go Home</Link>
      </form>
      
    </div>
  );


}

function Admin () {
 const currentUser = JSON.parse(localStorage.getItem("currentUser")) || {};
  const [users] = useState(()=> {
    return JSON.parse(localStorage.getItem("users")) || [];
    
});


const handleDownload = () => {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(users, null, 2));
  const downloadAnchorNode = document.createElement('a');
  downloadAnchorNode.setAttribute("href", dataStr);
  downloadAnchorNode.setAttribute("download", "users.json");
  document.body.appendChild(downloadAnchorNode);
  downloadAnchorNode.click();
  downloadAnchorNode.remove();
};
const handleDelete = (selectedUser) => {
  const updatedUsers = users.filter(
    (user) => !(user.isim === selectedUser.isim && user.soyisim === selectedUser.soyisim)
  );
  
  users.splice(updatedUsers);
  localStorage.setItem("users", JSON.stringify(updatedUsers));
  alert("Kullanıcı silindi!");
  
  window.location.reload();
};
const handleDeleteAll = () => {
  localStorage.removeItem("users");
  alert("Tüm kullanıcılar silindi!");
  window.location.reload();
};
const handleActivate = (selectedUser) => {
  const users = JSON.parse(localStorage.getItem("users")) || [];

  const updatedUsers = users.map((u) =>
    u.email===selectedUser.email ? { ...u, isActive: true } : u
);
localStorage.setItem("users", JSON.stringify(updatedUsers));
  alert("Kullanıcı aktif yapıldı!");
  window.location.reload();
};

const handleFreeze = (selectedUser) => {
  const users = JSON.parse(localStorage.getItem("users")) || [];

  const updatedUsers = users.map((u) =>
   u.email===selectedUser.email ? { ...u, isActive: false } : u
  );

  localStorage.setItem("users", JSON.stringify(updatedUsers));
  alert("Kullanıcı pasif yapıldı!");
  window.location.reload();
};
const activeCount = users.filter(u => u.isActive).length;



 

  return (
    
      <div className="admin-container">
       <Link to="/AdminBilgiler">Admin Bilgileri</Link><br/>
      <h1>Kullanıcı Yönetim Paneli</h1>
      <i  >
        
      Hoş Geldiniz  {currentUser.isim.toUpperCase()} {currentUser.soyisim.toUpperCase()} , Burada Kullanıcıları Görüntüleyebilir, Silebilir ve Durumunu Değiştirebilirsiniz.
        </i>
      
      <p> Güncel Aktif Kullanıcı: {activeCount} </p>
      
      <Link to="/Loglar">İşlem Geçmişi</Link><br/>
      
      <button  onClick={handleDownload}>JSON Olarak İndir</button>
    
      <table  border={2}>
        <thead>
          <tr>
            <th>İsim</th>
            <th>Soyisim</th>
            <th>Email</th>
            <th>Telefon</th>
            <th>Cinsiyet</th>
            <th>TCKN</th>
            <th>Admin</th>
            <th>Durum</th>
            <th>Profil Foto</th>
            <th>İşlemler</th>
          </tr>
        </thead>
        <tbody>
          {users.slice().reverse().map((user, index) => (
            <tr key={index}>
              <td>{user.isim}</td>
              <td>{user.soyisim}</td>
              <td>{user.email}</td>
              <td>{user.telefon}</td>
              <td>{user.cinsiyet}</td>
              <td>{user.Tckimlik}</td>
              <td>{user.admin}</td>
             <td>{user.isActive ? "Aktif" : "Pasif"}</td>
              
              <td>
                {user.admin==="Evet" ? (
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/1077/1077114.png"
                    alt="Admin Profil Fotoğrafı"
                    width={50}
                    height={50}
                  />
                ) : (
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/1077/1077063.png"
                    alt="Kullanıcı Profil Fotoğrafı"
                    width={50}
                    height={50}
                  />
                )}
                {user.isActive ? (
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/190/190411.png"
                    alt="Aktif Kullanıcı"
                    width={20}
                    height={20}
                    style={{ marginLeft: "5px" }}
                  />
                ) : (
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/1828/1828665.png"
                    alt="Pasif Kullanıcı"
                    width={20}
                    height={20}
                    style={{ marginLeft: "5px" }}
                  />
                )}
              </td>
            
              <td>
              
                <Popup className="pop-btn" trigger={<button className="bb-btn"disabled ={user.admin === "Evet" ? true : false}>Sil</button>} position="center"> 
  <div className="popup-content">
    <p>Bu kullanıcıyı silmek istediğinize emin misiniz?</p>

    <button
      className="confirm-btn"
      onClick={() => handleDelete(user) }
     
   
    >
      Evet
    </button>

  </div>
</Popup>
                <button className="bb-btn" onClick={() => handleFreeze(user)}disabled ={user.admin === "Evet" ? true : false}>Pasifleştir</button>
                <button className="bb-btn" onClick={() => handleActivate(user)}disabled ={user.admin === "Evet" ? true : false}>Aktifleştir</button>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    <Popup trigger={<button className="aa-btn">Tüm Hesapları Sil</button>} position="center">
  <div className="popup-content">
    <p>Tüm kullanıcı hesaplarını silmek istediğinize emin misiniz?</p>
    <button className="confirm-btn" onClick={handleDeleteAll}>
      Evet
    </button>
  </div>
</Popup>
     
    
      
     
      <Link to="/">Çıkış Yap</Link>
    </div>
    
  
  );
}  
function AdminBilgiler() {
  const navigate = useNavigate();


  const storedUser = JSON.parse(localStorage.getItem("currentUser")) || {};
  const [user, setUser] = useState(storedUser);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prevUser) => ({
      ...prevUser,
      [name]: value,
    }));
  };

  
  const handleUpdate = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = users.map((u) =>
      u.isim === user.isim && u.soyisim === user.soyisim ? user : u
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.setItem("currentUser", JSON.stringify(user));
    alert("Bilgileriniz güncellendi!");
  };

  
  const handleDelete = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = users.filter(
      (u) => !(u.isim === user.isim && u.soyisim === user.soyisim)
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.removeItem("currentUser");
    alert("Hesabınız silindi!");
    navigate("/");
  };

  const handleFreeze = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = users.map((u) =>
      u.isim === user.isim && u.soyisim === user.soyisim
        ? { ...u, isActive: false }
        : u
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.removeItem("currentUser");
    alert("Hesabınız donduruldu. Çıkış yapıldı.");
    navigate("/");
  };

  return (
    <div className="kullanici-container">
      <div className="welcome-message">
    
        <h2>Bilgilerim</h2>
        <Link to="/Admin">Bilgilerimi Gizle</Link>
        <br />
      </div>

      <div className="user-card">
        <label>Adınız:</label>
        <input name="isim" value={user.isim || ""} onChange={handleChange} />
        <br />
        <label>Soyadınız:</label>
        <input name="soyisim" value={user.soyisim || ""} onChange={handleChange} />
        <br />
        <label>Şifreniz</label>
        <input name="sifre" type="password" value={user.sifre || ""} onChange={handleChange} />
        <label>Email:</label>
        <input name="email" value={user.email || ""} onChange={handleChange} />
        <br />
        <label>Telefon:</label>
        <input name="telefon" value={user.telefon || ""} onChange={handleChange} />
        <br />
        <label>TC Kimlik No:</label>
        <input
          name="Tckimlik"
          value={user.Tckimlik || ""}
          onChange={handleChange}
          maxLength={11}
        />
        <br />
        <label>Cinsiyet:</label>
        <select name="cinsiyet" value={user.cinsiyet || ""} onChange={handleChange}>
          <option value="">Seçiniz</option>
          <option value="Kadın">Kadın</option>
          <option value="Erkek">Erkek</option>
          <option value="Diğer">Diğer</option>
        </select>
      </div>

      <br />
      <button className="kk-btn" onClick={handleUpdate}>
        Bilgileri Güncelle
      </button>
      <button className="kk-btn" onClick={handleDelete}>
        Hesabı Sil
      </button>
      <button className="kk-btn" onClick={handleFreeze}>
        Hesabı Dondur
      </button>
      <br />
      <Link to="/">Çıkış Yap</Link>
    </div>
  );
}




function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/GirisYap" element={<GirisYap />} />
      <Route path="/KayitOl" element={<KayitOl />} />
      <Route path="/Admin" element={<Admin />} />
      <Route path="/KullaniciPanel" element={<KullaniciPanel />} />
      <Route path="/Loglar" element={<Loglar />} />
      <Route path="/AdminGiris" element={<AdminGiris />} />
      <Route path="/AdminBilgiler" element={<AdminBilgiler />} />
    </Routes>
  )
}

export default App