import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function FinalPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const sections = document.querySelectorAll(".reveal");
    const revealOnScroll = () => {
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
          sec.classList.add("visible");
        }
      });
    };
    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll(); // 첫 로드시 실행
    return () => window.removeEventListener("scroll", revealOnScroll);
  }, []);

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="final-page">
      <audio src="/music/m2.mp3" autoPlay loop />

      {/* 왼쪽 상단 고정 뒤로가기 버튼 */}
      <button onClick={handleBack} className="back-btn">⬅️</button>

      {/* 스크롤 트리거 애니메이션 문구 */}
      <p className="reveal">정민아 앞으로는 어떤일들이 펼쳐질까? 하나님의 인도하시는 길을 따라서 가면 행복한일들이 기다리고있지 않을까?</p>
      <p className="reveal">앞으로도 나와 함께 맞이해볼래?</p>
      <p className="reveal">난 너와 함께라면 자신있어.</p>
      <h1 className="reveal highlight">나와 결혼해줄래?</h1>
    </div>
  );
}
