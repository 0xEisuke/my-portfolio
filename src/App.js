// import React from "react";
// import React, { useRef } from "react";
import React, { useRef, useState, useEffect } from "react";
import LightRays from "./blocks/backgrounds/LightRays/LightRays.jsx";
import TextPressure from "./blocks/textanimations/TextPressure/TextPressure.jsx";
import DecryptedText from "./blocks/textanimations/DecryptedText/DecryptedText.jsx";
import TrueFocus from "./blocks/textanimations/TrueFocus/TrueFocus.jsx";
import VariableProximity from "./blocks/textanimations/VariableProximity/VariableProximity.jsx";
import ElectricBorder from "./blocks/animations/ElectricBorder/ElectricBorder.jsx";
import ScrollVelocity from "./blocks/textanimations/ScrollVelocity/ScrollVelocity.jsx";
import InfiniteScroll from "./blocks/components/InfiniteScroll/InfiniteScroll.jsx";
import ScrollFloat from "./blocks/textanimations/ScrollFloat/ScrollFloat.jsx";
import ScrollReveal from "./blocks/textanimations/ScrollReveal/ScrollReveal.jsx";
import Plasma from "./blocks/backgrounds/Plasma/Plasma.jsx";
import Dither from "./blocks/backgrounds/Dither/Dither.jsx";
import SpotlightCard from "./blocks/components/SpotlightCard/SpotlightCard.jsx";
import Ballpit from "./blocks/backgrounds/Ballpit/Ballpit.jsx";
import MagnetLines from "./blocks/animations/MagnetLines/MagnetLines.jsx";
import Cubes from "./blocks/animations/Cubes/Cubes.jsx";
import { color } from "motion";

export default function App() {
  const containerRef = useRef(null);

  // Section4 用データと state
  const works = [
    {
      title: "業務改善アプリ（起業）",
      body: `スーパーの商談音声を Whisper と GPT で構造化データに変換。
従来3時間かかっていた作業を30分程度に短縮しました。`,
    },
    {
      title: "音声アシスタント × スマートホーム",
      body: `OpenAI と Voicevox を組み合わせた “Alexa-like” デバイスを開発。
自然言語で家電を操作し、日常のタスクを自動化しました。`,
    },
    {
      title: "Simple DEX / NFT 販売所（学習作）",
      body: `基本的な Swap と ERC-721 の Listing/Buying を最小構成で実装。
UI〜コントラクト〜Tx処理まで一連を体感しました。`,
    },
    {
      title: "福岡未踏 チーム開発（最優秀賞）",
      body: `要件すり合わせ〜プロトタイプ〜検証までのサイクルを実践。
その成果が評価され最優秀賞を受賞しました。`,
    },
  ];

  const [active, setActive] = useState(null);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setActive(null); };
    if (active !== null) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  // 先頭の import 群の近くに追加（既に useRef/useState/useEffect は import 済）
const bgRef = useRef(null);
const [mounted, setMounted] = useState(false);
const [viewport, setViewport] = useState({ w: 0, h: 0 });

useEffect(() => {
  setMounted(true);
  const update = () => {
    if (typeof window !== "undefined") {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    }
  };
  update();
  window.addEventListener("resize", update);
  return () => window.removeEventListener("resize", update);
}, []);


  return (
    // ページ全体を黒背景
    <div style={{ minHeight: "100vh", position: "relative" }}>
      {/* Section1 Heroセクション */}
      <section
        className="bg-black"
        style={{
          position: "relative",
          width: "100%",
          height: "600px",
          minHeight: "100vh", // 画面全体
          overflow: "hidden",
          color: "#fff",
        }}
      >
        {/* 背景 */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
          }}
        >
          <LightRays
            raysOrigin="top-center"
            raysColor="#ffffff"
            raysSpeed={1}
            lightSpread={0.5}
            rayLength={3}
            fadeDistance={1}
            saturation={1}
            followMouse={true}
            mouseInfluence={0.1}
            noiseAmount={0}
            distortion={0}
            pulsating={false}
          />
        </div>

        {/* 前面コンテンツ */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            textAlign: "left", // ← 左寄せ
            padding: "0 16px",
            width: "80%",
            margin: "0 auto",
            paddingTop: "8rem"
          }}
        >
          <div className="w-full my-4" style={{margin: "0 auto" }}>
            {/* h1 = TextPressure */}
            <div className="my-4" style={{ marginBottom: "1rem" }}>
              <TextPressure
                text="0xEXiA"
                flex={true}
                alpha={false}
                stroke={false}
                width={true}
                weight={true}
                italic={true}
                textColor="#ffffff"
                minFontSize={48}
              />
            </div>

            {/* 説明文 = DecryptedText */}
            <div className="my-4" style={{ fontSize: "20px", lineHeight: 1.8 }}>
              <DecryptedText
                text="個人開発エンジニアとして、アイデアを形にすることを日課のように続けています。"
                animateOn="view"
                revealDirection="start"
                maxIterations={10}
                speed={60}
                sequential={true}
              />
              <br />
              <DecryptedText
                text="AIの社会実装に強い関心を持ち、LLMの内部構造を研究しながら、自分でもAIアプリを次々と開発しています。"
                animateOn="view"
                revealDirection="start"
                maxIterations={10}
                speed={60}
                sequential={true}
              />
              <br />
              <DecryptedText
                text="これまでに、音声AIによる商談内容の自動要約、ライフログからの日記自動生成、"
                animateOn="view"
                revealDirection="start"
                maxIterations={10}
                speed={60}
                sequential={true}
              />
              <br />
              <DecryptedText
                text="ぬいぐるみ型AIによる病院支援などに取り組んできました。"
                animateOn="view"
                revealDirection="start"
                maxIterations={10}
                speed={60}
                sequential={true}
              />
              <br />
              <DecryptedText
                text="新しい技術に触れることが好きで、"
                animateOn="view"
                revealDirection="start"
                maxIterations={10}
                speed={60}
                sequential={true}
              />
              <br />
              <DecryptedText
                text="特に「自分が面倒だと感じた瞬間」から着想を得て、その不便を解決するプロダクトを作ることが原動力です。"
                animateOn="view"
                revealDirection="start"
                maxIterations={10}
                speed={60}
                sequential={true}
              />
              <br />
              <DecryptedText
                text="コードが動き、思いつきが現実に変わる瞬間に、何よりも大きな達成感を覚えます。"
                animateOn="view"
                revealDirection="start"
                maxIterations={10}
                speed={60}
                sequential={true}
              />
            </div>
          </div>
        </div>

      </section>


      {/* --- Section 2 About --- */}
      <section className="relative w-full min-h-screen flex items-center justify-center bg-black text-white">
        <div className="w-full max-w-4xl mx-auto px-6 py-16">
          {/* セクションタイトル */}
          <div className="text-3xl md:text-5xl font-bold mb-8">
            <TrueFocus
            sentence="About Me"
            manualMode={true}
            blurAmount={5}
            borderColor="#5227ff"
            animationDuration={0.5}
            pauseBetweenAnimations={1}
            />
          </div>

          {/* コンテンツ */}
          <div className="space-y-6">
            {/* 1枚目 */}
            {/* <ElectricBorder
              color="#5227ff"
              speed={1}
              chaos={0.5}
              thickness={2}
              style={{ borderRadius: 16, display: "block" }}
            > */}
              <div className="bg-black/60 rounded-2xl p-6">
                <p className="text-lg leading-relaxed opacity-90">
                    Python / Flask で便利な Web アプリを作ってきました。<br />
                  Solidity ではシンプルな DEX や NFT 販売所を開発し、ブロックチェーンにも触れています。<br />
                  また AI と IoT を組み合わせたプロジェクトにも挑戦しています。
                </p>
              </div>
            {/* </ElectricBorder> */}

            {/* 2枚目 */}
            {/* <ElectricBorder
              color="#5227ff"
              speed={1}
              chaos={0.5}
              thickness={2}
              style={{ borderRadius: 16, display: "block" }}
            > */}
              <div className="bg-black/60 rounded-2xl p-6">
                <p className="text-lg leading-relaxed opacity-90">
                    新しい技術を取り入れてサービスを作るのが好きです。<br />
                  「自分が面倒だ」と思ったことを解決するプロダクトを形にしてきました。
                </p>
              </div>
            {/* </ElectricBorder> */}

            {/* 3枚目 */}
            <ElectricBorder
              color="#5227ff"
              speed={1}
              chaos={0.5}
              thickness={2}
              style={{ borderRadius: 16, display: "block" }}
            >
              <div className="bg-black/60 rounded-2xl p-6">
                <p className="text-lg leading-relaxed opacity-90">
                    大切にしているのは「とにかく動くものを早く出すこと」。<br />
                  完成度よりも MVP を素早く作り、実際に使ってフィードバックを得ることを重視しています。
                </p>
              </div>
            </ElectricBorder>

            {/* 4枚目 */}
            {/* <ElectricBorder
              color="#5227ff"
              speed={1}
              chaos={0.5}
              thickness={2}
              style={{ borderRadius: 16, display: "block" }}
            > */}
              <div className="bg-black/60 rounded-2xl p-6">
                <p className="text-lg leading-relaxed opacity-90">
                    現在は大学院で、大規模言語モデル（LLM）の内部機構を研究しています。<br />
                  研究と開発の両面から、AI の可能性を広げることを目指しています。
                </p>
              </div>
            {/* </ElectricBorder> */}
          </div>
        </div>
      </section>

      {/* --- Section 3 Skills --- */}
      <section className="relative w-full min-h-screen flex flex-col items-center justify-center bg-black text-white">
        {/* セクションタイトル */}
        <ScrollVelocity
            texts={['Skills Skills Skills Skills', 'Python Flask Solidity']}
            velocity={100}
            className="custom-scroll-text"
          />
        <div className="w-full max-w-4xl mx-auto px-6 py-16">

          {/* コンテンツ */}
          {/* InfiniteScroll 適用 */}
          <div style={{ height: '500px', position: 'relative' }}>
            <InfiniteScroll
              items={[
                { content: <h3 className="text-2xl font-bold" style={{ color: "#5227ff" }}>Web / Backend</h3> },
                {
                  content: (
                    <p>
                      Python & Flask → web app or REST API<br />
                      database : SQLite
                    </p>
                  ),
                },
                { content: <h3 className="text-2xl font-bold" style={{ color: "#5227ff" }}>AI / 音声</h3> },
                {
                  content: (
                    <p>
                      GPT-4 API & Whisper→ 要約抽出<br />
                      +Voicevox API で Instagram / YouTube の自動投稿システム
                    </p>
                  ),
                },
                { content: <h3 className="text-2xl font-bold" style={{ color: "#5227ff" }}>IoT</h3> },
                {
                  content: (
                    <p>
                      音声で家電を操作する Alexa-like デバイス<br />
                      例えば「今日暑いね」と話しかけると、<br />エアコンが起動する
                    </p>
                  ),
                },
                { content: <h3 className="text-2xl font-bold" style={{ color: "#5227ff" }}>Blockchain / Web3</h3> },
                {
                  content: (
                    <p>
                      Solidity → 簡単なDEX や NFT 販売所<br />
                      dApps を多数体験
                    </p>
                  ),
                },
              ]}
              isTilted={true}
              tiltDirection="left"
              autoplay={true}
              autoplaySpeed={1}
              autoplayDirection="up"
              pauseOnHover={true}
            />
          </div>
        </div>
      </section>

      {/* --- Section 3.5 separation --- */}
      <section className="relative w-full flex flex-col items-center justify-center bg-black text-white">
        <MagnetLines
          rows={3}
          columns={24}             // 横をもっと密にしたいなら 18 〜 24 などに
          containerSize="100%"    // ← 横幅いっぱい
          lineColor="white"
          lineWidth="0.5vmin"
          lineHeight="3vmin"
          baseAngle={-10}
          style={{
            width: "100%",        // 念のため明示
            height: "15vh",       // ← 好きな見た目の高さに調整
            margin: "0.5rem auto",
            maxWidth: "100vw",
          }}
        />
      </section>

      {/* --- Section 4 Works / Projects --- */}
      {/* --- Section 4 Works / Projects --- */}

      <section className="relative w-full min-h-screen flex items-center justify-center text-white"
              style={{ overflow: "hidden", backgroundColor: "#000" }}>
        {/* Dither 背景 */}
        <style>{`
          .dither-bg canvas {
            position: absolute !important;
            inset: 0 !important;
            z-index: 0 !important;
          }
        `}</style>
        <div className="dither-bg" style={{ position: "absolute", inset: 0, zIndex: 0 }}>
          <Dither
            waveColor={[0.5, 0.5, 0.5]}
            disableAnimation={false}
            enableMouseInteraction={false}
            mouseRadius={0.3}
            colorNum={4}
            waveAmplitude={0.3}
            waveFrequency={3}
            waveSpeed={0.05}
          />
        </div>

        {/* フェード（上・下） */}
        <div className="pointer-events-none" style={{
          position:"absolute", left:0, right:0, top:0, height:"8rem", zIndex:1,
          background:"linear-gradient(180deg, #000 0%, rgba(0,0,0,0) 100%)"
        }}/>
        <div className="pointer-events-none" style={{
          position:"absolute", left:0, right:0, bottom:0, height:"10rem", zIndex:1,
          background:"linear-gradient(180deg, rgba(0,0,0,0) 0%, #000 100%)"
        }}/>

        {/* 前面コンテンツ */}
        <div className="w-full max-w-4xl mx-auto px-6 py-16" style={{ position:"relative", zIndex:2 }}>
          <div className="text-3xl md:text-6xl font-bold mb-8">
            <ScrollFloat
              animationDuration={1}
              ease='back.inOut(2)'
              scrollStart='center bottom+=50%'
              scrollEnd='bottom bottom-=40%'
              stagger={0.03}
            >
              Works / Projects
            </ScrollFloat>
          </div>

          {/* 見出しグリッド */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {works.map((w, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className="group rounded-2xl border border-white/10 bg-white/20 hover:bg-white/30 transition
                          px-5 py-6 text-left focus:outline-none focus:ring-2 focus:ring-[#5227ff]/60"
              >
                <h3 className="text-2xl font-bold">{w.title}</h3>
                <p className="mt-2 text-sm opacity-70 group-hover:opacity-90">クリックで詳しく表示</p>
              </button>
            ))}
          </div>

          {/* モーダル（SpotlightCard） */}
          {active !== null && (
            <div className="fixed inset-0 z-30 flex items-center justify-center" aria-modal="true" role="dialog">
              <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setActive(null)} />
              <div className="relative z-10 w-[92vw] max-w-xl">
                <SpotlightCard className="custom-spotlight-card" spotlightColor="#5227ff">
                  <div className="relative px-6 py-7 md:px-8 md:py-9">
                    <button
                      onClick={() => setActive(null)}
                      className="absolute right-3 top-3 rounded-md px-2 py-1 text-sm bg-white/10 hover:bg-white/20"
                      aria-label="Close"
                    >
                      ×
                    </button>
                    <h3 className="text-2xl md:text-3xl font-bold mb-4">{works[active].title}</h3>
                    <div className="text-base md:text-lg leading-relaxed">
                      <p className="whitespace-pre-line">{works[active].body}</p>
                    </div>
                    <div className="mt-6 md:mt-8" />
                  </div>
                </SpotlightCard>
              </div>
            </div>
          )}
        </div>
      </section>


      {/* --- Section 4.5 separation --- */}
      <section className="relative w-full flex flex-col items-center justify-center bg-black text-white">
        <MagnetLines
          rows={3}
          columns={24}             // 横をもっと密にしたいなら 18 〜 24 などに
          containerSize="100%"    // ← 横幅いっぱい
          lineColor="white"
          lineWidth="0.5vmin"
          lineHeight="3vmin"
          baseAngle={-10}
          style={{
            width: "100%",        // 念のため明示
            height: "15vh",       // ← 好きな見た目の高さに調整
            margin: "0.5rem auto",
            maxWidth: "100vw",
          }}
        />
      </section>

      {/* --- Section 5 DeFi Sandbox for Intern (Full-screen Plasma) --- */}
      {/* --- Section 5 DeFi Sandbox for Intern (Full-screen Plasma + Fade Bridge) --- */}
      <section
        style={{
          position: "relative",
          width: "100%",
          minHeight: "100vh",
          overflow: "hidden",
          color: "#fff",
          backgroundColor: "#000", // ← 下地は黒に固定（透け先が常に黒になる）
        }}
      >
        {/* Plasma 背景 */}
        <style>{`
          .plasma-bg canvas {
            position: absolute !important;
            inset: 0 !important;
            z-index: 0 !important;
          }
        `}</style>
        <div
          className="plasma-bg"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
          }}
        >
          <Plasma
            color="#5227ff"
            speed={1.0}
            direction="forward"
            scale={1.1}
            opacity={0.8}
            mouseInteractive={true}
          />
        </div>

        {/* ← フェードブリッジ（Plasmaの上・本文の下） */}
        {/* 上端：黒→透明（上の黒背景セクションへ溶かす） */}
        <div
          className="pointer-events-none"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            height: "8rem",              // フェードの厚み
            zIndex: 1,
            background:
              "linear-gradient(180deg, #000 0%, rgba(0,0,0,0) 100%)",
          }}
        />
        {/* 下端：透明→黒（次の黒背景セクションへ溶かす） */}
        <div
          className="pointer-events-none"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: "10rem",
            zIndex: 1,
            background:
              "linear-gradient(180deg, rgba(0,0,0,0) 0%, #000 100%)",
          }}
        />

        {/* 前面コンテンツ（フェード蓋のさらに上） */}
        <div
          style={{
            position: "relative",
            zIndex: 2,                   // ← コンテンツを一番上に
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
          }}
        >
          <div className="w-full max-w-4xl mx-auto px-6 py-24">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
              Intern History
            </h2>
            <h3 className="text-lg leading-relaxed opacity-95">
              ・日本総合研究所 先端技術ラボ 2025/08<br />
              <br />
              ・NTT Data Financial Technology 2025/09<br />
              <br />
              ・PKSHA Technology 2025/09<br />
            </h3>
          </div>
        </div>
      </section>



      {/* --- Section 5.5 separation --- */}
      <section style={{ height: '200px' }} className="py-4 relative w-full flex flex-col items-center justify-center bg-black text-white">
          <Cubes
            rows={3}
            columns={24}
            gapPx={16}                   // 等間隔（好みで調整：6〜12）
            maxAngle={60}
            radius={4}
            borderStyle="2px dashed #5227FF"
            // faceColor="#1a1a2e"
            faceColor="black"
            rippleColor="#fff"
            rippleSpeed={1.5}
            autoAnimate={true}
            rippleOnClick={true}
          />
      </section>




      {/* --- Section 6 Hobbies / Fun --- */}
      <section className="relative w-full min-h-screen flex items-center justify-center bg-black text-white">
        {/* Plasma 背景 */}
        <style>{`
          .plasma-bg canvas {
            position: absolute !important;
            inset: 0 !important;
            z-index: 0 !important;
          }
        `}</style>
        <div
          className="plasma-bg"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            width: "100%",
            height: "100%",
          }}
        >
            <Ballpit
              count={200}
              gravity={0.01}
              friction={0.9975}
              wallBounce={0.95}
              followCursor={true}
              colors={["#382489ff", "#5227ff",  "#808080"]} // 青、紺、白、灰、
            />
            {/* <Plasma
            color="#5227ff"
            speed={1.0}
            direction="forward"
            scale={1.1}
            opacity={0.8}
            mouseInteractive={true}
          /> */}
        </div>

        {/* ← フェードブリッジ（Plasmaの上・本文の下） */}
        {/* 上端：黒→透明（上の黒背景セクションへ溶かす） */}
        <div
          className="pointer-events-none"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            height: "8rem",              // フェードの厚み
            zIndex: 1,
            background:
              "linear-gradient(180deg, #000 0%, rgba(0,0,0,0) 100%)",
          }}
        />
        {/* 下端：透明→黒（次の黒背景セクションへ溶かす） */}
        <div
          className="pointer-events-none"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: "10rem",
            zIndex: 1,
            background:
              "linear-gradient(180deg, rgba(0,0,0,0) 0%, #000 100%)",
          }}
        />

        {/* 前面コンテンツ（フェード蓋のさらに上） */}
        <div className="w-full max-w-4xl mx-auto px-6 py-16" style={{ position: "relative", zIndex: 2 }}>
          {/* セクションタイトル */}
          <h2 className="text-3xl md:text-5xl font-bold mb-8">Hobbies / Fun</h2>

          {/* コンテンツ */}
          <p className="text-lg leading-relaxed">
            趣味のひとつはヒエログリフの学習です。壁画に描かれた単語を少しずつ読めるようになることを目標にしています。<br />
            また、目隠しでのルービックキューブにも挑戦しており、集中力と記憶力を鍛える楽しみになっています。<br />
            そのほか、体を動かすことも好きで、スキーやテニスを楽しんでいます。
          </p>
        </div>
      </section>



      <footer className="w-full flex items-center justify-center bg-black text-white">
        <p>© 0xEXiA — Portfolio</p>
      </footer>

    </div>
  );
}
