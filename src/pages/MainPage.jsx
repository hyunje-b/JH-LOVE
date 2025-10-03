import { useNavigate } from "react-router-dom";

export default function MainPage() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/memories");
  };

  return (
    <div className="main-page">
      <h1 className="main-text">
        안녕 정민아! <br /><br />
        우리가 함께한 추억들을 되돌아보면서 <br /><br />
        우리의 미래를 그려보려고 해. <br /><br /><br />
        그럼 나와 함께 해볼래?
      </h1>
      <button onClick={handleClick} className="btn">
        함께하러가기
      </button>
    </div>
  );
}
