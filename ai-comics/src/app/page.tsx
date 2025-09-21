export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-purple-200/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-sky-400 to-purple-400 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <span className="font-playful text-2xl font-bold gradient-text">ComicCraft</span>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#features" className="font-clean text-gray-600 hover:text-sky-500 transition-colors">Features</a>
              <a href="#demo" className="font-clean text-gray-600 hover:text-sky-500 transition-colors">Demo</a>
              <a href="#parents" className="font-clean text-gray-600 hover:text-sky-500 transition-colors">Parents</a>
              <a href="#pricing" className="font-clean text-gray-600 hover:text-sky-500 transition-colors">Pricing</a>
            </nav>

            {/* CTA Button */}
            <a href="/prompt" className="bg-gradient-to-r from-sky-400 to-purple-400 text-white px-6 py-2 rounded-full font-rounded font-medium hover:shadow-lg transition-all transform hover:scale-105 inline-block">
              Start Creating
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-16 pb-20 bg-gradient-to-br from-sky-100 via-purple-100 to-pink-100 relative overflow-hidden">
        {/* Floating decorative elements */}
        <div className="absolute top-20 left-10 w-8 h-8 bg-yellow-300 rounded-full float-animation opacity-60"></div>
        <div className="absolute top-40 right-20 w-6 h-6 bg-green-300 rounded-full float-animation opacity-60" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 left-20 w-4 h-4 bg-orange-300 rounded-full float-animation opacity-60" style={{animationDelay: '2s'}}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[600px]">
            {/* Left side - Text content */}
            <div className="space-y-8">
              <h1 className="font-playful text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
                Create Your Own <span className="gradient-text">Comic Adventure!</span>
              </h1>
              <p className="font-clean text-xl text-gray-600 leading-relaxed">
                AI-powered stories and comics, made just for kids. Safe, fun, and endlessly creative.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/prompt" className="bg-gradient-to-r from-sky-400 to-purple-400 text-white px-8 py-4 rounded-2xl font-rounded font-semibold text-lg hover:shadow-xl transition-all transform hover:scale-105 pulse-glow inline-block text-center">
                  Make a Comic
                </a>
                <button className="border-2 border-sky-400 text-sky-400 px-8 py-4 rounded-2xl font-rounded font-semibold text-lg hover:bg-sky-400 hover:text-white transition-all">
                  See Examples
                </button>
              </div>
            </div>

            {/* Right side - Illustration */}
            <div className="relative">
              <div className="bg-white rounded-3xl p-8 card-shadow">
                <div className="bg-gradient-to-br from-sky-100/50 to-purple-100/50 rounded-2xl p-6">
                  <div className="grid grid-cols-2 gap-4">
                    {/* Comic panels */}
                    <div className="bg-white rounded-xl p-4 border-2 border-sky-400/30">
                      <div className="w-full h-24 bg-gradient-to-br from-yellow-300 to-orange-300 rounded-lg mb-2"></div>
                      <div className="text-xs font-clean text-gray-600">"Look! A magical castle!"</div>
                    </div>
                    <div className="bg-white rounded-xl p-4 border-2 border-sky-400/30">
                      <div className="w-full h-24 bg-gradient-to-br from-green-300 to-sky-400 rounded-lg mb-2"></div>
                      <div className="text-xs font-clean text-gray-600">"Let's explore together!"</div>
                    </div>
                    <div className="bg-white rounded-xl p-4 border-2 border-sky-400/30">
                      <div className="w-full h-24 bg-gradient-to-br from-pink-300 to-purple-300 rounded-lg mb-2"></div>
                      <div className="text-xs font-clean text-gray-600">"What adventures await?"</div>
                    </div>
                    <div className="bg-white rounded-xl p-4 border-2 border-sky-400/30">
                      <div className="w-full h-24 bg-gradient-to-br from-orange-300 to-red-300 rounded-lg mb-2"></div>
                      <div className="text-xs font-clean text-gray-600">"The magic begins!"</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating characters */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-yellow-300 to-orange-300 rounded-full flex items-center justify-center float-animation">
                <span className="text-2xl">🌟</span>
              </div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-br from-green-300 to-sky-400 rounded-full flex items-center justify-center float-animation" style={{animationDelay: '1.5s'}}>
                <span className="text-xl">🚀</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-playful text-4xl font-bold text-gray-800 mb-4">
              Why Kids Love ComicCraft
            </h2>
            <p className="font-clean text-xl text-gray-600 max-w-2xl mx-auto">
              Everything designed with safety, creativity, and endless fun in mind
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
            {/* Safe & Kid-Friendly */}
            <div className="bg-gradient-to-br from-white to-purple-100/10 rounded-3xl p-8 text-center card-shadow hover:transform hover:scale-105 transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-green-300 to-sky-400 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">🛡️</span>
              </div>
              <h3 className="font-rounded text-xl font-semibold text-gray-800 mb-3">Safe & Kid-Friendly</h3>
              <p className="font-clean text-gray-600">All content is carefully curated and age-appropriate for children</p>
            </div>

            {/* Easy to Use */}
            <div className="bg-gradient-to-br from-white to-yellow-100/10 rounded-3xl p-8 text-center card-shadow hover:transform hover:scale-105 transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-300 to-orange-300 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">📱</span>
              </div>
              <h3 className="font-rounded text-xl font-semibold text-gray-800 mb-3">Easy to Use</h3>
              <p className="font-clean text-gray-600">Intuitive interface designed specifically for young creators</p>
            </div>

            {/* Magical Stories */}
            <div className="bg-gradient-to-br from-white to-pink-100/10 rounded-3xl p-8 text-center card-shadow hover:transform hover:scale-105 transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-300 to-purple-300 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">✨</span>
              </div>
              <h3 className="font-rounded text-xl font-semibold text-gray-800 mb-3">Magical Stories</h3>
              <p className="font-clean text-gray-600">AI-powered story generation creates endless creative possibilities</p>
            </div>

            {/* Parental Controls */}
            <div className="bg-gradient-to-br from-white to-orange-100/10 rounded-3xl p-8 text-center card-shadow hover:transform hover:scale-105 transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-300 to-red-300 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">👨‍👩‍👧‍👦</span>
              </div>
              <h3 className="font-rounded text-xl font-semibold text-gray-800 mb-3">Parental Controls</h3>
              <p className="font-clean text-gray-600">Comprehensive controls for parents to monitor and guide their child's experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="py-20 bg-gradient-to-br from-purple-100/20 to-sky-100/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-playful text-4xl font-bold text-gray-800 mb-4">
              See ComicCraft in Action
            </h2>
            <p className="font-clean text-xl text-gray-600 max-w-2xl mx-auto">
              Watch how easy it is to create amazing comics with our AI assistant
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl p-8 card-shadow">
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6">
                {/* Mock tablet/browser window */}
                <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    </div>
                    <div className="text-sm font-clean text-gray-500">ComicCraft Demo</div>
                  </div>
                  
                  {/* Comic strip preview */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-gradient-to-br from-sky-100/30 to-purple-100/30 rounded-xl p-4 text-center">
                      <div className="w-full h-20 bg-gradient-to-br from-yellow-300 to-orange-300 rounded-lg mb-2"></div>
                      <div className="text-xs font-clean text-gray-600">Panel 1</div>
                    </div>
                    <div className="bg-gradient-to-br from-green-100/30 to-sky-100/30 rounded-xl p-4 text-center">
                      <div className="w-full h-20 bg-gradient-to-br from-green-300 to-sky-400 rounded-lg mb-2"></div>
                      <div className="text-xs font-clean text-gray-600">Panel 2</div>
                    </div>
                    <div className="bg-gradient-to-br from-pink-100/30 to-purple-100/30 rounded-xl p-4 text-center">
                      <div className="w-full h-20 bg-gradient-to-br from-pink-300 to-purple-300 rounded-lg mb-2"></div>
                      <div className="text-xs font-clean text-gray-600">Panel 3</div>
                    </div>
                  </div>
                  
                  <div className="mt-6 text-center">
                    <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-sky-400 to-purple-400 text-white px-6 py-3 rounded-xl font-rounded font-medium">
                      <span>🎨</span>
                      <span>Creating your comic...</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="text-center mt-8">
              <a href="/prompt" className="bg-gradient-to-r from-sky-400 to-purple-400 text-white px-8 py-4 rounded-2xl font-rounded font-semibold text-lg hover:shadow-xl transition-all transform hover:scale-105 inline-block">
                Try a Demo Story
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-playful text-4xl font-bold text-gray-800 mb-4">
              What Families Are Saying
            </h2>
            <p className="font-clean text-xl text-gray-600 max-w-2xl mx-auto">
              Real stories from real families who love ComicCraft
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {/* Testimonial 1 */}
            <div className="bg-gradient-to-br from-sky-100/10 to-purple-100/10 rounded-3xl p-8 card-shadow">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-300 to-orange-300 rounded-full flex items-center justify-center mr-4">
                  <span className="text-xl">👧</span>
                </div>
                <div>
                  <h4 className="font-rounded font-semibold text-gray-800">Emma, Age 8</h4>
                  <div className="flex text-yellow-400">
                    ⭐⭐⭐⭐⭐
                  </div>
                </div>
              </div>
              <p className="font-clean text-gray-600 italic">
                "I love making comics with ComicCraft! The stories are so fun and I can draw anything I want. My mom says it's safe too!"
              </p>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-gradient-to-br from-green-100/10 to-sky-100/10 rounded-3xl p-8 card-shadow">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-green-300 to-sky-400 rounded-full flex items-center justify-center mr-4">
                  <span className="text-xl">👨</span>
                </div>
                <div>
                  <h4 className="font-rounded font-semibold text-gray-800">David, Parent</h4>
                  <div className="flex text-yellow-400">
                    ⭐⭐⭐⭐⭐
                  </div>
                </div>
              </div>
              <p className="font-clean text-gray-600 italic">
                "Finally, a creative app that's both educational and safe. My daughter spends hours creating stories and I don't have to worry about inappropriate content."
              </p>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-gradient-to-br from-pink-100/10 to-purple-100/10 rounded-3xl p-8 card-shadow">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-300 to-purple-300 rounded-full flex items-center justify-center mr-4">
                  <span className="text-xl">👦</span>
                </div>
                <div>
                  <h4 className="font-rounded font-semibold text-gray-800">Alex, Age 10</h4>
                  <div className="flex text-yellow-400">
                    ⭐⭐⭐⭐⭐
                  </div>
                </div>
              </div>
              <p className="font-clean text-gray-600 italic">
                "The AI helps me think of cool story ideas! I've made comics about space adventures, talking animals, and magical forests. It's awesome!"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gradient-to-br from-purple-100/20 to-sky-100/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-playful text-4xl font-bold text-gray-800 mb-4">
              Choose Your Adventure
            </h2>
            <p className="font-clean text-xl text-gray-600 max-w-2xl mx-auto">
              Simple pricing that grows with your family
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Individual Plan */}
            <div className="bg-white rounded-3xl p-8 card-shadow">
              <div className="text-center mb-8">
                <h3 className="font-rounded text-2xl font-bold text-gray-800 mb-2">Individual</h3>
                <div className="text-4xl font-playful font-bold text-gray-800 mb-2">$9<span className="text-lg text-gray-500">/month</span></div>
                <p className="font-clean text-gray-600">Perfect for one creative kid</p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center font-clean text-gray-600">
                  <span className="text-green-400 mr-3">✓</span>
                  Unlimited comic creation
                </li>
                <li className="flex items-center font-clean text-gray-600">
                  <span className="text-green-400 mr-3">✓</span>
                  AI story assistance
                </li>
                <li className="flex items-center font-clean text-gray-600">
                  <span className="text-green-400 mr-3">✓</span>
                  Safe, curated content
                </li>
                <li className="flex items-center font-clean text-gray-600">
                  <span className="text-green-400 mr-3">✓</span>
                  Basic parental controls
                </li>
              </ul>
              <a href="/prompt" className="w-full bg-gradient-to-r from-gray-400 to-gray-500 text-white py-3 rounded-xl font-rounded font-semibold hover:shadow-lg transition-all inline-block text-center">
                Get Started
              </a>
            </div>

            {/* Family Plan - Featured */}
            <div className="bg-gradient-to-br from-white to-sky-100/10 rounded-3xl p-8 card-shadow relative transform scale-105">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-gradient-to-r from-yellow-300 to-orange-300 text-white px-6 py-2 rounded-full font-rounded font-semibold flex items-center">
                  <span className="mr-2">⭐</span>
                  Most Popular
                </div>
              </div>
              <div className="text-center mb-8">
                <h3 className="font-rounded text-2xl font-bold text-gray-800 mb-2">Family</h3>
                <div className="text-4xl font-playful font-bold text-gray-800 mb-2">$19<span className="text-lg text-gray-500">/month</span></div>
                <p className="font-clean text-gray-600">Up to 4 kids, perfect for families</p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center font-clean text-gray-600">
                  <span className="text-green-400 mr-3">✓</span>
                  Everything in Individual
                </li>
                <li className="flex items-center font-clean text-gray-600">
                  <span className="text-green-400 mr-3">✓</span>
                  Up to 4 child accounts
                </li>
                <li className="flex items-center font-clean text-gray-600">
                  <span className="text-green-400 mr-3">✓</span>
                  Advanced parental controls
                </li>
                <li className="flex items-center font-clean text-gray-600">
                  <span className="text-green-400 mr-3">✓</span>
                  Progress tracking
                </li>
                <li className="flex items-center font-clean text-gray-600">
                  <span className="text-green-400 mr-3">✓</span>
                  Priority support
                </li>
              </ul>
              <a href="/prompt" className="w-full bg-gradient-to-r from-sky-400 to-purple-400 text-white py-3 rounded-xl font-rounded font-semibold hover:shadow-xl transition-all transform hover:scale-105 pulse-glow inline-block text-center">
                Start Family Plan
              </a>
            </div>

            {/* School Plan */}
            <div className="bg-white rounded-3xl p-8 card-shadow">
              <div className="text-center mb-8">
                <h3 className="font-rounded text-2xl font-bold text-gray-800 mb-2">School</h3>
                <div className="text-4xl font-playful font-bold text-gray-800 mb-2">$49<span className="text-lg text-gray-500">/month</span></div>
                <p className="font-clean text-gray-600">For classrooms and educators</p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center font-clean text-gray-600">
                  <span className="text-green-400 mr-3">✓</span>
                  Everything in Family
                </li>
                <li className="flex items-center font-clean text-gray-600">
                  <span className="text-green-400 mr-3">✓</span>
                  Up to 30 student accounts
                </li>
                <li className="flex items-center font-clean text-gray-600">
                  <span className="text-green-400 mr-3">✓</span>
                  Teacher dashboard
                </li>
                <li className="flex items-center font-clean text-gray-600">
                  <span className="text-green-400 mr-3">✓</span>
                  Curriculum integration
                </li>
                <li className="flex items-center font-clean text-gray-600">
                  <span className="text-green-400 mr-3">✓</span>
                  Bulk management tools
                </li>
              </ul>
              <button className="w-full bg-gradient-to-r from-gray-400 to-gray-500 text-white py-3 rounded-xl font-rounded font-semibold hover:shadow-lg transition-all">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-50 to-purple-100/20 py-16 relative overflow-hidden">
        {/* Wave pattern background */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" fill="url(#gradient)" opacity="0.25"></path>
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#87CEEB"/>
                <stop offset="50%" stopColor="#E6E6FA"/>
                <stop offset="100%" stopColor="#FFB6C1"/>
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* Logo and description */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-sky-400 to-purple-400 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                  </svg>
                </div>
                <span className="font-playful text-2xl font-bold gradient-text">ComicCraft</span>
              </div>
              <p className="font-clean text-gray-600 mb-6 max-w-md">
                Empowering young minds to create, imagine, and tell their own stories through the magic of AI-powered comic creation.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-gradient-to-br from-sky-400 to-purple-400 rounded-full flex items-center justify-center hover:transform hover:scale-110 transition-all cursor-pointer">
                  <span className="text-white">📧</span>
                </div>
                <div className="w-10 h-10 bg-gradient-to-br from-green-300 to-sky-400 rounded-full flex items-center justify-center hover:transform hover:scale-110 transition-all cursor-pointer">
                  <span className="text-white">📱</span>
                </div>
                <div className="w-10 h-10 bg-gradient-to-br from-pink-300 to-purple-300 rounded-full flex items-center justify-center hover:transform hover:scale-110 transition-all cursor-pointer">
                  <span className="text-white">🐦</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-rounded font-semibold text-gray-800 mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#features" className="font-clean text-gray-600 hover:text-sky-400 transition-colors">Features</a></li>
                <li><a href="#demo" className="font-clean text-gray-600 hover:text-sky-400 transition-colors">Demo</a></li>
                <li><a href="#pricing" className="font-clean text-gray-600 hover:text-sky-400 transition-colors">Pricing</a></li>
                <li><a href="#" className="font-clean text-gray-600 hover:text-sky-400 transition-colors">Help Center</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-rounded font-semibold text-gray-800 mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="font-clean text-gray-600 hover:text-sky-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="font-clean text-gray-600 hover:text-sky-400 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="font-clean text-gray-600 hover:text-sky-400 transition-colors">Cookie Policy</a></li>
                <li><a href="#" className="font-clean text-gray-600 hover:text-sky-400 transition-colors">Contact Us</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="font-clean text-gray-500 text-sm">
              © 2024 ComicCraft. All rights reserved. Made with ❤️ for young creators.
            </p>
            <div className="mt-4 md:mt-0">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-300 to-orange-300 rounded-full flex items-center justify-center float-animation">
                <span className="text-2xl">👋</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
