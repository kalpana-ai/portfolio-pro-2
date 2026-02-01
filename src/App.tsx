import { MessageSquare, Sparkles, Zap, Globe, ArrowRight, ExternalLink, Mail, Instagram } from 'lucide-react';

function App() {
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '';
  const email = import.meta.env.VITE_EMAIL || '';
  const instagram = import.meta.env.VITE_INSTAGRAM || '';
  const message = "Hi! I'm interested in getting a professional portfolio website.";
  const whatsappLink = whatsappNumber ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}` : '#';

  const portfolios = [
    {
      id: 1,
      title: "AI Developer Portfolio",
      description: "Kalpana Singh - AI/ML specialist with modern design",
      url: "https://kalpana-singh-ai.netlify.app/",
      preview: "AI & Machine Learning Focused"
    },
    {
      id: 2,
      title: "Creative Designer Portfolio",
      description: "Trimozoo - Creative and design-focused portfolio",
      url: "https://trimozoo.netlify.app/",
      preview: "Design & Creative Projects"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMwLTkuOTQtOC4wNi0xOC0xOC0xOCIgc3Ryb2tlPSIjMjIyIiBzdHJva2Utd2lkdGg9IjEiIG9wYWNpdHk9Ii4xIi8+PC9nPjwvc3ZnPg==')] opacity-20"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <nav className="flex justify-between items-center mb-20">
          <div className="flex items-center space-x-2">
            <img src="/profile.png" alt="Profile" className="w-8 h-8 rounded-full" />
            <span className="text-2xl font-bold text-white">PortfolioPro</span>
          </div>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 bg-gray-700 hover:bg-gray-600 text-white px-6 py-2.5 rounded-full transition-all duration-200 shadow-lg hover:shadow-gray-700/50"
          >
            <MessageSquare className="w-5 h-5" />
            <span className="font-medium">Contact Us</span>
          </a>
        </nav>

        <div className="text-center mb-16 pt-12">
          <div className="inline-flex items-center space-x-2 bg-gray-800/50 border border-gray-700/50 rounded-full px-4 py-2 mb-8">
            <Sparkles className="w-4 h-4 text-gray-300" />
            <span className="text-gray-300 text-sm font-medium">Professional Portfolio Websites</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Want a <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-300 to-gray-400">Portfolio?</span>
          </h1>

          <p className="text-xl sm:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Stand out from the crowd with a stunning, professional portfolio website that showcases your work and skills.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 bg-gradient-to-r from-gray-700 to-gray-600 hover:from-gray-600 hover:to-gray-500 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-200 shadow-2xl hover:shadow-gray-700/50 transform hover:scale-105"
          >
            <MessageSquare className="w-6 h-6" />
            <span>Send Request on WhatsApp</span>
            <ArrowRight className="w-5 h-5" />
          </a>

          <p className="text-gray-400 mt-4 text-sm">No commitment required • Quick response time</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mt-24">
          <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 hover:bg-gray-800/70 transition-all duration-200 hover:transform hover:scale-105">
            <div className="w-12 h-12 bg-gray-700/50 rounded-xl flex items-center justify-center mb-6">
              <Zap className="w-6 h-6 text-gray-300" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Fast Delivery</h3>
            <p className="text-gray-400 leading-relaxed">
              Get your professional portfolio website delivered quickly without compromising on quality.
            </p>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 hover:bg-gray-800/70 transition-all duration-200 hover:transform hover:scale-105">
            <div className="w-12 h-12 bg-gray-700/50 rounded-xl flex items-center justify-center mb-6">
              <Globe className="w-6 h-6 text-gray-300" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Modern Design</h3>
            <p className="text-gray-400 leading-relaxed">
              Beautiful, responsive designs that look amazing on all devices and impress visitors.
            </p>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 hover:bg-gray-800/70 transition-all duration-200 hover:transform hover:scale-105">
            <div className="w-12 h-12 bg-gray-700/50 rounded-xl flex items-center justify-center mb-6">
              <Sparkles className="w-6 h-6 text-gray-300" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Fully Customized</h3>
            <p className="text-gray-400 leading-relaxed">
              Tailored to your unique style and needs. Your portfolio, your way.
            </p>
          </div>
        </div>

        <div className="mt-32 pb-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Sample Portfolios
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Check out stunning portfolio examples we've created
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
            {portfolios.map((portfolio) => (
              <div
                key={portfolio.id}
                className="group bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl overflow-hidden hover:bg-gray-800/70 transition-all duration-200 hover:transform hover:scale-105 hover:border-gray-600/50"
              >
                <div className="h-32 bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-gray-600 to-gray-700"></div>
                  <div className="relative z-10 text-center">
                    <Globe className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-gray-300">{portfolio.preview}</p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white mb-2">{portfolio.title}</h3>
                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">{portfolio.description}</p>
                  <a
                    href={portfolio.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    <span className="text-sm font-medium">View Portfolio</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center pb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Send us a message on WhatsApp and let's discuss your vision for the perfect portfolio.
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 bg-gray-700 hover:bg-gray-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-200 shadow-xl transform hover:scale-105"
          >
            <MessageSquare className="w-6 h-6" />
            <span>Contact on WhatsApp</span>
          </a>
        </div>

        {(email || instagram) && (
          <div className="border-t border-gray-700/50 mt-20 pt-12">
            <div className="flex flex-col sm:flex-row justify-center items-center gap-8 text-gray-300">
              {email && (
                <a
                  href={`mailto:${email}`}
                  className="flex items-center space-x-2 hover:text-white transition-colors duration-200"
                >
                  <Mail className="w-5 h-5" />
                  <span>{email}</span>
                </a>
              )}
              {instagram && (
                <a
                  href={`https://instagram.com/${instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 hover:text-white transition-colors duration-200"
                >
                  <Instagram className="w-5 h-5" />
                  <span>@{instagram}</span>
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
