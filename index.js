import Head from 'next/head';

export default function Home() {
  return (
    <div className="bg-black text-white min-h-screen px-6 py-10 font-sans">
      <Head>
        <title>Russ Allen Coaching</title>
      </Head>
      <div className="max-w-5xl mx-auto">
        <section className="text-center space-y-4">
          <h1 className="text-4xl font-bold">RUSS ALLEN</h1>
          <p className="text-xl">🏆 Contest Prep | Posing | Lifestyle Coaching</p>
          <p className="text-lg">18 Years Experience • Team Allen</p>
          <div className="mt-6">
            <a
              href="#book-consult"
              className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200"
            >
              Book Free Consult
            </a>
          </div>
        </section>

        <section className="mt-20 space-y-10 text-center">
          <h2 className="text-3xl font-bold">Train Like You Mean It</h2>
          <p className="text-lg max-w-3xl mx-auto">
            Whether you're stepping on stage or just want to look like you do, I'm here to take your physique, posing,
            and lifestyle to the next level. Real results. No fluff. 100% customized.
          </p>
        </section>

        <section className="grid md:grid-cols-2 gap-10 mt-20">
          <div className="bg-white text-black p-8 rounded-2xl shadow-lg flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-2">💥 60-Min Online Posing Session</h3>
              <p className="mb-4">
                One-on-one virtual posing coaching. I'll fine-tune your transitions, symmetry, stage presence and confidence.
              </p>
              <ul className="list-disc pl-5 space-y-1 mb-6 text-left">
                <li>Men’s & Women’s divisions</li>
                <li>Detailed feedback via video</li>
                <li>Get stage-ready — without the guesswork</li>
              </ul>
            </div>
            <a
              href="https://bookwithruss.as.me/schedule/c1691903"
              target="_blank"
              className="bg-black text-white py-2 px-4 rounded-full text-center hover:bg-gray-800"
            >
              Book Now — $65 for 60 Minutes
            </a>
          </div>

          <div className="bg-white text-black p-8 rounded-2xl shadow-lg flex flex-col justify-between" id="book-consult">
            <div>
              <h3 className="text-2xl font-bold mb-2">🚀 Free 30-Min Coaching Consult</h3>
              <p className="mb-4">
                Not sure what direction to go? Let’s hop on a free call. I’ll map out a plan based on your goals, training,
                and lifestyle.
              </p>
              <ul className="list-disc pl-5 space-y-1 mb-6 text-left">
                <li>Fat loss, muscle gain, reverse dieting</li>
                <li>Contest prep or lifestyle transformation</li>
                <li>No pitch — just clarity</li>
              </ul>
            </div>
            <a
              href="https://bookwithruss.as.me/schedule/c1691903"
              target="_blank"
              className="bg-black text-white py-2 px-4 rounded-full text-center hover:bg-gray-800"
            >
              Book Free Consult
            </a>
          </div>
        </section>

        <section className="mt-20 text-center space-y-6">
          <h3 className="text-3xl font-bold">Client Wins</h3>
          <div className="space-y-3 text-lg max-w-3xl mx-auto">
            <p>"Russ got me leaner than ever — and I didn’t feel like a zombie."</p>
            <p>"I placed Top 3 in my first show thanks to his posing cues alone."</p>
            <p>"He helped me drop 25 lbs & keep it off. No crazy diets. Just strategy."</p>
          </div>
        </section>

        <section className="mt-24 text-center">
          <h4 className="text-2xl font-bold mb-4">You ready to level up?</h4>
          <p className="mb-6">Whether it's the stage or just everyday excellence — let's make it happen.</p>
          <a
            href="https://bookwithruss.as.me/schedule/c1691903"
            className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200"
          >
            Book Your Spot Now
          </a>
        </section>
      </div>
    </div>
  );
}