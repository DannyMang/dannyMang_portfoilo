export default function Home() {
  return (
    <div className="bg-white min-h-screen">
      <div className="mx-auto" style={{maxWidth: '600px', paddingLeft: '20%', paddingRight: '20%', paddingTop: '10rem', paddingBottom: '10rem'}}>
        {/* Header */}
        <header className="mb-20">
          <h1 className="text-5xl font-normal text-black mb-12 text-serif">Daniel Ung</h1>
          <p className="text-base text-gray-800 leading-relaxed max-w-4xl text-serif">
            Currently, my day job consists of software engineering internships across fintech and gaming. 
            My nights are spent working on chess engines and AI projects. Whatever brain capacity is 
            left goes towards perfecting my React components.
          </p>
        </header>

        {/* Main Content Grid */}
        <div className="grid grid-cols-2 gap-24">
          {/* Previously Section */}
          <section>
            <h2 className="text-lg font-normal text-black mb-8 text-serif">Previously</h2>
            <div className="space-y-8">
              <div>
                <a href="#" className="text-black underline decoration-1 hover:no-underline text-serif">
                  Barclays →
                </a>
                <div className="mt-1">
                  <p className="text-gray-600 italic text-sm text-serif">Software Engineering Intern</p>
                  <p className="text-gray-700 text-sm mt-1 text-serif">
                    BDD test automation, production issue resolution
                  </p>
                </div>
              </div>

              <div>
                <a href="#" className="text-black underline decoration-1 hover:no-underline text-serif">
                  SAP →
                </a>
                <div className="mt-1">
                  <p className="text-gray-600 italic text-sm text-serif">Full-Stack Developer</p>
                  <p className="text-gray-700 text-sm mt-1 text-serif">
                    High-capacity sourcing platform for enterprise procurement
                  </p>
                </div>
              </div>

              <div>
                <a href="#" className="text-black underline decoration-1 hover:no-underline text-serif">
                  Qloud Games →
                </a>
                <div className="mt-1">
                  <p className="text-gray-600 italic text-sm text-serif">Game Developer</p>
                  <p className="text-gray-700 text-sm mt-1 text-serif">
                    Unreal Engine optimization, physics systems
                  </p>
                </div>
              </div>

              <div>
                <a href="#" className="text-black underline decoration-1 hover:no-underline text-serif">
                  SJSU Research →
                </a>
                <div className="mt-1">
                  <p className="text-gray-600 italic text-sm text-serif">Undergraduate Researcher</p>
                  <p className="text-gray-700 text-sm mt-1 text-serif">
                    Online learning theory, mistake-bounded models
                  </p>
                </div>
              </div>

              <div>
                <a href="#" className="text-black underline decoration-1 hover:no-underline text-serif">
                  JaguarDB →
                </a>
                <div className="mt-1">
                  <p className="text-gray-600 italic text-sm text-serif">ML Engineering Intern</p>
                  <p className="text-gray-700 text-sm mt-1 text-serif">
                    RAG chatbots, computer vision pipelines
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Projects Section */}
          <section>
            <h2 className="text-lg font-normal text-black mb-8 text-serif">Projects</h2>
            <div className="space-y-8">
              <div>
                <a href="#" className="text-black underline decoration-1 hover:no-underline text-serif">
                  text2Manim →
                </a>
                <p className="text-gray-700 text-sm mt-1 text-serif">
                  Code generation model for math animations using RLHF
                </p>
              </div>

              <div>
                <a href="#" className="text-black underline decoration-1 hover:no-underline text-serif">
                  Chess Engine →
                </a>
                <p className="text-gray-700 text-sm mt-1 text-serif">
                  Custom AlphaZero implementation with MCTS algorithms
                </p>
              </div>

              <div>
                <a href="#" className="text-black underline decoration-1 hover:no-underline text-serif">
                  ICPC Mobile App →
                </a>
                <p className="text-gray-700 text-sm mt-1 text-serif">
                  Flutter app for 73,000+ competitive programming participants
                </p>
              </div>

              <div>
                <a href="#" className="text-black underline decoration-1 hover:no-underline text-serif">
                  Financial Advisory Bot →
                </a>
                <p className="text-gray-700 text-sm mt-1 text-serif">
                  RAG-powered chatbot with real-time market insights
                </p>
              </div>

              <div>
                <a href="#" className="text-black underline decoration-1 hover:no-underline text-serif">
                  License Plate Recognition →
                </a>
                <p className="text-gray-700 text-sm mt-1 text-serif">
                  YOLOv8 pipeline achieving 60 fps with 95% accuracy
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Contact Section */}
        <section className="mt-20 pt-8">
          <p className="text-gray-700 leading-relaxed text-serif text-base">
            I'm in the process of building the largest TypeScript codebase the world has ever seen. Email me at{' '}
            <a href="mailto:daniel.haidang.ung@gmail.com" className="text-black underline decoration-1 hover:no-underline">
              daniel.haidang.ung@gmail.com
            </a>{' '}
            or spam the links below if you can relate. I can send you a resume if you 
            want. Also, I really love clean code.
          </p>
        </section>

        {/* Footer */}
        <footer className="mt-20 pt-16 border-t border-gray-300">
          <div className="text-center text-base text-serif" style={{display: 'flex', justifyContent: 'center', gap: '3rem'}}>
            <a href="mailto:daniel.haidang.ung@gmail.com" className="text-black underline decoration-1 hover:no-underline">
              Email
            </a>
            <a href="https://github.com/DannyMang" className="text-black underline decoration-1 hover:no-underline">
              GitHub
            </a>
            <a href="https://linkedin.com/in/danielung22" className="text-black underline decoration-1 hover:no-underline">
              LinkedIn
            </a>
            <a href="https://x.com/danielung19" className="text-black underline decoration-1 hover:no-underline">
              Twitter
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}