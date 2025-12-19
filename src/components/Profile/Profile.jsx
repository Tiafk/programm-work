import MyPosts from "./MyPost/MyPosts";

function Profile({ userList }) {
  return (
    <div className="profile_container">
      <div className="profile_wrapper">
        <div className="profile_back">
          <img src={userList[0].BGphoto} />
        </div>
        <div className="wrapper-proffile">
          <div className="profile">
            <div className="profile__photo">
              <img src={userList[0].photo} />
            </div>
          </div>
          <div className="person">
            <p className="person_name">{userList[0].name}</p>
            <p>Подробнее...</p>
            <div className="person_other">
              <p className="other">Data of Birth: {userList[0].dataofbirth}</p>
              <p className="other">City: {userList[0].city}</p>
              <p className="other">Education: Internet</p>
              <p className="other">Web site:</p>
            </div>
          </div>
        </div>
      </div>
      <MyPosts />
    </div>
  );
};

export default Profile;