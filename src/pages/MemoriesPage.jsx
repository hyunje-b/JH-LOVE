import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function MemoriesPage() {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(null);

  const handleNext = () => {
    navigate("/final");
  };

  const handleBack = () => {
    navigate(-1);
  };

  const openImage = (src) => setSelectedImage(src);
  const closeImage = () => setSelectedImage(null);

  // 스크롤 애니메이션
  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");
    const onScroll = () => {
      revealElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
          el.classList.add("visible");
        }
      });
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="memories-page">
      <audio src="/music/m1.mp3" autoPlay loop />
      <button onClick={handleBack} className="back-btn">⬅️</button>

      {/* 1줄: 첫 만남 */}
      <div className="photo-section reveal">
        <h2>첫 만남의 순간</h2>
        <div className="photo-row">
          <img src="/images/1.jpeg" alt="첫만남1" onClick={() => openImage("/images/1.jpeg")} />
          <img src="/images/2.jpeg" alt="첫만남2" onClick={() => openImage("/images/2.jpeg")} />
          <img src="/images/3.jpeg" alt="첫만남3" onClick={() => openImage("/images/3.jpeg")} />
        </div>
        <p className="memory-text">정민아! 나는 우리가 처음 만난 그날의 설렘을 아직도 잊지 못해. 사진에는 없지만 (처음 밥먹을때라 사진을 찍을 수 없었지만ㅎ) 엄청 긴장도 했었고 마른안주만 시키던 정민이를 보면서 
            오.. 쉽지 않은 사람이군 이라고 느끼면서도 새로운 설렘을 느꼈던것 같아. 
            그리고 나를 데려다준 웃긴 추억, 이불킥 하던 순간들도 아직도 생생하게 기억나 ㅎㅎ
            그렇게 첫 만남을 뒤로 족발을 먹으면서 (우리 메뉴 참 웃긴당 ㅋㅋ) 정민이가 당돌하게 말했던 매니저님 저 좋아해요?
            엄청 당황하면서도 자신있게 말했고 아마 정민이가 그 패기에 못당했겠지? ㅋㅋㅋ
            정민이네 집 앞 공원도 가보고 정말 불타는 사랑으로 시작했던 20대의 시절이네.
            그렇게 우리는 차근차근 만나면서 대화도 이어가고 설레는 마음과 서로의 다름을 이해해가는 시기를 가졌던것 같아.</p>
      </div>

      {/* 2줄: 연애 초반 */}
      <div className="photo-section reveal">
        <h2>연애 초반</h2>
        <div className="photo-row">
          <img src="/images/4.jpeg" alt="연애1" onClick={() => openImage("/images/4.jpeg")} />
          <img src="/images/5.jpeg" alt="연애2" onClick={() => openImage("/images/5.jpeg")} />
          <img src="/images/6.jpeg" alt="연애3" onClick={() => openImage("/images/6.jpeg")} />
        </div>
        <p className="memory-text">그렇게 우리는 불타게 연애를 시작했고! ㅋㅋㅋ 우리가 함께한 하루하루가 특별했어. 살면서 처음 여자친구와 비행기타고 여행도 가보고
            수영장도 가고 코로나 시기였는데 어떻게 그렇게 돌아다녔나 몰라 ㅎㅎ 윤물개와 백숙이의 수영장데이트도 재밌었고 뭘 해도 재밌고 설레고 맨날보고싶고 그랬네~ 
            지금도 그렇지만. 그치만 연애 초반엔 정말 안맞는부분도 많았고 서로 맞추어가는 과정이 삐걱대기도 했었지. 
            그치만 결국 우리는 여러 고개들을 넘어 지금 처럼 나아왔던것 같아. 하나님의 도우심이 이끄신거겠지 ㅎㅎ
            사실 나도 하나님께 정말 기도를 많이 했던것 같아. 나의 배우자가 될 사람은 하나님께서 찍어주시라고~
            근데 찍어주신 것 같긴한데 왜이렇게 삐걱대는지 원.. 그만큼 다른 사람이었고 서로 이해하는 난이도가 엄청 높았었지.
            그치만 결국 우리는 여기까지 왔잖아! 열정적인 사랑의 힘과 하나님을 통한 인간적인 변화 상대방에 대한 이해심 이런것들이 우리를 성장시켰던것 같아.
            나도, 정민이도 너무 멋진 청춘을 함께 하면서 서로 배려하고 이해하고 사랑하는, 그럴줄 아는 사람이 되어온것 같아.

        </p>
      </div>

      {/* 3줄: 100일 */}
      <div className="photo-section reveal">
        <h2>100일</h2>
        <div className="photo-row">
          <img src="/images/7.jpeg" alt="100일1" onClick={() => openImage("/images/7.jpeg")} />
          <img src="/images/8.jpeg" alt="100일2" onClick={() => openImage("/images/8.jpeg")} />
          <img src="/images/9.jpeg" alt="100일3" onClick={() => openImage("/images/9.jpeg")} />
        </div>
        <p className="memory-text">100일때도 아직 짧은 시간이었기에 100일선물 하냐고 물어본 나 정민이한테 엄청 혼났지 ㅋㅋㅋ
            이러면서 저러면서 정민이의 깊은 생각을 이해할 수 있었기도 하고 공주같은 정민이를 쟁취하려면 이정도는 해야지 하고 생각했던것 같아.
            야무지고 똑뿌러지는 외모와 다르게 엉뚱한 매력(샤브샤브 좋아함)도 있었고 나와 비슷한면도 하나하나 알아냈던 시절이네.
            택이네 조개전골도 먹어보면서 못먹으면 뱉어 라고 말했던 것도 생각나고
            나도 밖에서 한번도 안먹어봤던 조개전골 먹으면서 말이야 ㅋㅋ 
            아직 귀여움 발산 전인 정민이였지만 그래두 저 볼살만큼은 귀여웠다는 사실.
            정민이가 그때 그랬지 나는 엄청 가까워지고 친해져야 귀여워진다고 ㅎㅎ
            근데 지금 보니 완전 맞는말이였엉. 나 좀 기특해 귀엽게 만들기 성공!
            </p>
      </div>

      {/* 4줄: 1년 */}
      <div className="photo-section reveal">
        <h2>1년</h2>
        <div className="photo-row">
          <img src="/images/10.jpeg" alt="1년1" onClick={() => openImage("/images/10.jpeg")} />
          <img src="/images/11.jpeg" alt="1년2" onClick={() => openImage("/images/11.jpeg")} />
          <img src="/images/12.jpeg" alt="1년3" onClick={() => openImage("/images/12.jpeg")} />
        </div>
        <p className="memory-text">1년 동안의 시간, 우리는 웃을 일이 참 많았지 무엇이든 함께해서 행복했어.
            정민이의 야무진 사진앨범도 받아보고 이런 선물은 살면서 처음 받아봤자나? ㅋㅋㅋ
            내가 답변을 해줘야하는데 그건 아직 아이디어가 없으니깐 조금만 기다려줘~~
            그 대신 이렇게 참신한 편지로~~ 알라븅
            사진 보니까 저땐 나 얼굴이 되게 하얗네 백숙답게 ㅎ
            정민이의 단발도 아름다운 모습. 언젠가 다시 볼날이..
        </p>
      </div>

      {/* 5줄: 500일 */}
      <div className="photo-section reveal">
        <h2>500일 (22/12/13)</h2>
        <div className="photo-row">
          <img src="/images/13.jpeg" alt="500일1" onClick={() => openImage("/images/13.jpeg")} />
          <img src="/images/14.jpeg" alt="500일2" onClick={() => openImage("/images/14.jpeg")} />
          <img src="/images/15.jpeg" alt="500일3" onClick={() => openImage("/images/15.jpeg")} />
        </div>
        <p className="memory-text">우리가 함께한 반천일, 정민이한테 꽃다발도 받아보고 우리만의 맛집이자 처음 사케에 눈뜨게 해준 사케츠바사도 갔었징
            그러고보면 정민이 덕분에 사진을 많이 찍으면서 추억을 많이 남기게 됐어.
            사진이라곤 엄마가 무뚝뚝한 아들 찍어주는것 같이 찍어본게 다인 나인데
            정민이를 만나고 점점 자연스러워진것같아 ㅎㅎ 아직도 뚝딱이지만.
            사진을 보아하니 아직도 코로나가 돌던 시기였나봐~
            코로나던 전쟁이던 사랑은 피어난다~ ㅋㅋ
            사랑하고 사랑하는 우리 행복한 사진들.
        </p>
      </div>

      {/* 6줄: 1000일 ~ 현재 */}
      <div className="photo-section reveal">
        <h2>1000일 ~ 현재까지 (24/4/26~)</h2>
        <div className="photo-row">
          {Array.from({ length: 16 }, (_, i) => (
            <img
              key={i}
              src={`/images/${16 + i}.jpeg`}
              alt={`1000일${i + 1}`}
              onClick={() => openImage(`/images/${16 + i}.jpeg`)}
            />
          ))}
        </div>
        <p className="memory-text">천일이 넘는 시간, 앞으로도 계속 이어가고 있어요 우리.
            이직도 그동안 몇번 하고 회사도 잘려보고 나는 아주 스펙타클한 시기를 지냈는데
            그것을 다 함께 극복해준 우리 정민이. 
            아직도 갈 곳이 많은 해외도 꽤나 가보고~ 나도 이젠 어디가서 여행좀 다녀본 얘기 할수 있어 이젠ㅎ
            스케이트장도 가고 찜질방에서 계란도 까먹고 정민이의 망가지는 표정도 종종 볼 수 있는
            아주 편안하고 행복한 연애를 해오던 시기. 지금까지. 
            정민아 난 앞으로 ~현재까지라는 단어가 바뀌지 않도록 너와 평생 함께 해도 행복할것같아.
            힘든일도 종종 있겠지만 우린 극복할 수 있을 거야. 든든하고 듬직하게 너의 뒤에서 지켜줄게
            정민이도 언제나 나의 편이 되어서 비타민이 되어줘!
            앞으로도 아빠말씀 잘 들어서 사이좋게 지내자ㅎㅎ
            
        </p>
      </div>

      {/* 다음 버튼 */}
      <button onClick={handleNext} className="btn">➡️ 추억을 이어나가러 가기</button>

      {/* 모달 */}
      {selectedImage && (
        <div className="modal" onClick={closeImage}>
          <img src={selectedImage} alt="확대" className="modal-image" />
        </div>
      )}
    </div>
  );
}
