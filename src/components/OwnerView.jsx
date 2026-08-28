// Owner หน้าโปรไฟล์เดี่ยว
import ownerImg from "../assets/owner.png";

function OwnerView() {
  return (
    <div className="view owner-view">
      <h1 className="title owner-title">31 Rattanachai (โพ) - JSDX</h1>

      <div className="picture-frame">
        <img src={ownerImg} alt="Owner profile" className="owner-photo" />
      </div>

      <h2 className="bio-heading">Short Biography:</h2>
      <p className="bio-text">
        3D Artist (Developer / Programmer) Junior Software Developer | Three.js
        , AI Integration, Web3 Apps ✨ Student of life :)
      </p>
      <p className="bio-text">
        🌱 I’m currently learning many things, I believe that everyday is a
        learning opportunity.
      </p>
    </div>
  );
}

export default OwnerView;
