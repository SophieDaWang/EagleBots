import React, { useState } from 'react';
import { Snowflake, Thermometer, Calendar, MapPin, BookOpen, ChevronRight, Search, Heart, Camera, Upload, Sparkles, AlertCircle, Loader } from 'lucide-react';

export default function PermafrostArchaeologyApp() {
  const [activeTab, setActiveTab] = useState('intro');
  const [quizAnswers, setQuizAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const discoveries = [
    {
      name: "Ötzi the Iceman",
      year: "1991",
      location: "Alps, Italy-Austria border",
      age: "5,300 years old",
      description: "Remarkably preserved mummy that revealed details about Copper Age life, including clothing, tools, and even his last meal.",
      significance: "First complete prehistoric human found in ice, revolutionized understanding of ancient European life."
    },
    {
      name: "Woolly Mammoth Baby",
      year: "2007",
      location: "Siberia, Russia",
      age: "42,000 years old",
      description: "Nearly perfectly preserved mammoth calf named Lyuba, with intact organs and soft tissue.",
      significance: "Provides unprecedented insight into Ice Age megafauna and potential for genetic research."
    },
    {
      name: "Viking Artifacts",
      year: "2011",
      location: "Norway",
      age: "1,500 years old",
      description: "Tunics, shoes, and tools made from organic materials that normally decompose.",
      significance: "Shows daily life details impossible to preserve in normal archaeological conditions."
    }
  ];

  const quizQuestions = [
    {
      id: 1,
      question: "Why does permafrost preserve artifacts so well?",
      options: [
        "It's very dry",
        "Cold temperatures slow decomposition and bacteria growth",
        "It contains special chemicals",
        "Sunlight can't reach it"
      ],
      correct: 1
    },
    {
      id: 2,
      question: "What is the biggest threat to permafrost archaeology today?",
      options: [
        "Too many archaeologists digging",
        "Lack of funding",
        "Climate change causing permafrost to melt",
        "Animals disturbing sites"
      ],
      correct: 2
    },
    {
      id: 3,
      question: "What types of materials are preserved in permafrost that usually decompose?",
      options: [
        "Only bones and stones",
        "Metals and pottery",
        "Organic materials like cloth, wood, and tissue",
        "Only frozen water"
      ],
      correct: 2
    },
    {
      id: 4,
      question: "How much of the Northern Hemisphere's land surface is permafrost?",
      options: [
        "About 5%",
        "About 12%",
        "About 24%",
        "About 40%"
      ],
      correct: 2
    },
    {
      id: 5,
      question: "What discovery in 1991 changed everything for permafrost archaeology?",
      options: [
        "A Viking ship in Norway",
        "Ötzi the Iceman in the Alps",
        "A frozen mammoth in Siberia",
        "Ancient tools in Alaska"
      ],
      correct: 1
    },
    {
      id: 6,
      question: "What is the 'active layer' of permafrost?",
      options: [
        "The deepest part that never thaws",
        "The permanently frozen middle section",
        "The surface layer that thaws in summer and refreezes in winter",
        "The bottom layer heated by Earth's core"
      ],
      correct: 2
    },
    {
      id: 7,
      question: "How fast is the Arctic warming compared to the global average?",
      options: [
        "At the same rate",
        "Slightly faster",
        "2-3 times faster",
        "10 times faster"
      ],
      correct: 2
    },
    {
      id: 8,
      question: "Once exposed to air, how quickly can artifacts preserved for thousands of years decompose?",
      options: [
        "Days to weeks",
        "Several months",
        "A few years",
        "Decades"
      ],
      correct: 0
    },
    {
      id: 9,
      question: "What can scientists extract from permafrost remains that helps them study evolution and ancient diseases?",
      options: [
        "Precious metals",
        "Ancient pottery patterns",
        "DNA and proteins",
        "Stone tool designs"
      ],
      correct: 2
    },
    {
      id: 10,
      question: "How old was Ötzi the Iceman when he was discovered?",
      options: [
        "1,000 years old",
        "2,500 years old",
        "5,300 years old",
        "10,000 years old"
      ],
      correct: 2
    },
    {
      id: 11,
      question: "What was the name of the 42,000-year-old baby mammoth found in Siberia?",
      options: [
        "Yuka",
        "Lyuba",
        "Dima",
        "Masha"
      ],
      correct: 1
    },
    {
      id: 12,
      question: "According to scientists, approximately how much time do we have to recover artifacts from many permafrost sites before they're lost?",
      options: [
        "5-10 years",
        "20-30 years",
        "50-60 years",
        "Over 100 years"
      ],
      correct: 1
    }
  ];

  const handleQuizAnswer = (questionId, answerIndex) => {
    setQuizAnswers({...quizAnswers, [questionId]: answerIndex});
  };

  const checkAnswers = () => {
    setShowResults(true);
  };

  const getScore = () => {
    let correct = 0;
    quizQuestions.forEach(q => {
      if (quizAnswers[q.id] === q.correct) correct++;
    });
    return correct;
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setError(null);
      setAnalysis(null);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setSelectedImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeArtifact = async () => {
    if (!selectedImage) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const base64Data = selectedImage.split(',')[1];
      const mediaType = selectedImage.split(';')[0].split(':')[1];
      
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [
            {
              role: 'user',
              content: [
                {
                  type: 'image',
                  source: {
                    type: 'base64',
                    media_type: mediaType,
                    data: base64Data
                  }
                },
                {
                  type: 'text',
                  text: 'You are an archaeological expert specializing in permafrost archaeology. Please analyze this image and provide: 1) What type of artifact or object this might be, 2) Possible age or time period, 3) Cultural origin if identifiable, 4) Material composition, 5) Possible purpose or use, 6) Any interesting historical context, especially related to permafrost preservation. If this is not an artifact, describe what you see. Be informative but concise.'
                }
              ]
            }
          ]
        })
      });

      const data = await response.json();
      
      if (data.content && data.content[0]) {
        setAnalysis(data.content[0].text);
      } else {
        setError('Unable to analyze the image. Please try again.');
      }
    } catch (err) {
      setError('Error analyzing image: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-cyan-600">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-8 border border-white/20">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <Snowflake className="w-12 h-12 text-cyan-300" />
              <div>
                <h1 className="text-4xl font-bold text-white">Permafrost Archaeology Explorer</h1>
                <p className="text-cyan-100 text-lg">Discover how frozen ground preserves ancient secrets</p>
              </div>
            </div>
            <a
              href="https://www.gofundme.com/f/nunalleq"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg transition-all transform hover:scale-105"
            >
              <Heart className="w-5 h-5" />
              Support Nunalleq Project
            </a>
          </div>
        </div>

        <div className="flex gap-2 mb-6 flex-wrap">
          {[
            { id: 'intro', label: 'Introduction', icon: BookOpen },
            { id: 'permafrost', label: 'About Permafrost', icon: Snowflake },
            { id: 'science', label: 'The Science', icon: Thermometer },
            { id: 'discoveries', label: 'Discoveries', icon: Search },
            { id: 'identifier', label: 'Identify Artifacts', icon: Camera },
            { id: 'team', label: 'The Team', icon: MapPin },
            { id: 'quiz', label: 'Test Your Knowledge', icon: ChevronRight }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-blue-900 shadow-lg'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {activeTab === 'intro' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-blue-900 mb-4">What is Permafrost Archaeology?</h2>
              
              <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-xl border-l-4 border-cyan-500">
                <p className="text-lg text-gray-800 leading-relaxed">
                  Permafrost archaeology is the study of ancient human and animal remains preserved in permanently frozen ground. Unlike typical archaeological sites where organic materials decompose, permafrost acts like a natural freezer, preserving clothing, food, tools, and even soft tissue for thousands of years.
                </p>
              </div>

              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">Why Study Permafrost Archaeology?</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">🔍 Unprecedented Preservation</h4>
                    <p className="text-gray-700">
                      Traditional archaeology rarely finds organic materials like clothing, wooden tools, or food remains because they decay quickly. Permafrost preserves these materials perfectly, giving us a complete picture of ancient life that's impossible to get anywhere else.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">🧬 DNA and Molecular Evidence</h4>
                    <p className="text-gray-700">
                      Frozen remains contain intact DNA, proteins, and even ancient viruses. This lets scientists study evolution, disease history, and genetic relationships between ancient and modern populations—research that's impossible with normal archaeological finds.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">⏰ Race Against Climate Change</h4>
                    <p className="text-gray-700">
                      As global temperatures rise, permafrost is melting at alarming rates. Artifacts preserved for millennia are suddenly exposed and can decompose in just days or weeks. Archaeologists must work urgently to document these discoveries before they're lost forever.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">🌍 Understanding Human Adaptation</h4>
                    <p className="text-gray-700">
                      Permafrost sites show how humans survived in extreme cold environments. This knowledge helps us understand human resilience, innovation, and how ancient people adapted to climate changes—lessons relevant to our own changing world.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-xl mt-6">
                <h3 className="text-xl font-bold text-yellow-900 mb-2">Why It Matters for FLL Unearthed</h3>
                <p className="text-gray-800">
                  The 2025-2026 FLL season focuses on unearthing and discovering what lies beneath. Permafrost archaeology is the perfect example of this theme—ancient artifacts and remains are being unearthed from ice as permafrost melts. Understanding how we discover, preserve, and learn from what's hidden beneath frozen ground helps us appreciate the importance of archaeological discovery.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'permafrost' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-blue-900 mb-4">Understanding Permafrost</h2>

              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-xl border-l-4 border-blue-600">
                <h3 className="text-2xl font-bold text-blue-900 mb-3">What Exactly is Permafrost?</h3>
                <p className="text-lg text-gray-800 mb-4">
                  Permafrost is any ground—soil, rock, or sediment—that remains at or below 0°C (32°F) for at least two consecutive years. It can be thousands of years old and extend hundreds of meters deep into the earth.
                </p>
                <div className="bg-white/60 p-4 rounded-lg">
                  <p className="text-gray-700">
                    <span className="font-bold">Key Fact:</span> About 24% of the Northern Hemisphere's land surface is permafrost. That's approximately 23 million square kilometers—nearly the size of North America!
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-indigo-50 p-6 rounded-xl border-l-4 border-indigo-500">
                  <h3 className="text-xl font-bold text-indigo-900 mb-3">Layers of Permafrost</h3>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-gray-900">Active Layer (Top)</h4>
                      <p className="text-sm text-gray-700">The surface layer that thaws in summer and refreezes in winter. Usually 0.5 to 3 meters deep.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Permafrost Layer (Middle)</h4>
                      <p className="text-sm text-gray-700">Permanently frozen ground. Can be 30 to 1,500+ meters thick depending on location.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Unfrozen Ground (Bottom)</h4>
                      <p className="text-sm text-gray-700">Below the permafrost where Earth's internal heat keeps rock warm.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-teal-50 p-6 rounded-xl border-l-4 border-teal-500">
                  <h3 className="text-xl font-bold text-teal-900 mb-3">Where is Permafrost Found?</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                      <span><strong>Siberia, Russia:</strong> Contains the largest and oldest permafrost regions</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                      <span><strong>Alaska & Northern Canada:</strong> Extensive permafrost zones with rich archaeological sites</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                      <span><strong>Tibetan Plateau:</strong> High-altitude permafrost region</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                      <span><strong>Scandinavia:</strong> Permafrost in northern regions and mountains</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                      <span><strong>Antarctica & Greenland:</strong> Extensive permafrost coverage</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl">
                <h3 className="text-2xl font-bold text-purple-900 mb-4">The Turning Point: Why Archaeologists Started Focusing on Permafrost</h3>
                <div className="space-y-4">
                  <div className="bg-white/60 p-4 rounded-lg">
                    <h4 className="font-bold text-gray-900 mb-2">📅 1991: The Ötzi Discovery Changed Everything</h4>
                    <p className="text-gray-700">
                      When hikers discovered Ötzi the Iceman in the Alps, archaeologists realized the incredible preservation potential of frozen environments. His complete outfit, tools, and even stomach contents were intact after 5,300 years. This single discovery sparked worldwide interest in permafrost archaeology and showed what was possible.
                    </p>
                  </div>

                  <div className="bg-white/60 p-4 rounded-lg">
                    <h4 className="font-bold text-gray-900 mb-2">🌡️ Early 2000s: Climate Change Acceleration</h4>
                    <p className="text-gray-700">
                      Scientists noticed Arctic temperatures rising twice as fast as the global average. Permafrost began thawing rapidly, exposing artifacts that had been frozen for thousands of years. Reindeer herders, hunters, and local communities started finding ancient objects emerging from melting ice. Archaeologists realized they had a limited window to document these discoveries.
                    </p>
                  </div>

                  <div className="bg-white/60 p-4 rounded-lg">
                    <h4 className="font-bold text-gray-900 mb-2">🧬 2006-2010: DNA Revolution</h4>
                    <p className="text-gray-700">
                      Advances in ancient DNA analysis allowed scientists to extract genetic material from permafrost remains. The discovery of well-preserved mammoth remains with intact DNA raised possibilities of understanding extinct species and ancient ecosystems. This technological breakthrough made permafrost sites invaluable for genetic research.
                    </p>
                  </div>

                  <div className="bg-white/60 p-4 rounded-lg">
                    <h4 className="font-bold text-gray-900 mb-2">🚨 2010s-Present: The Urgency Grows</h4>
                    <p className="text-gray-700">
                      Permafrost is now thawing so rapidly that archaeologists can't keep up. Sites that were frozen for millennia are melting in just a few years. Once exposed, organic materials can decompose in days. This created an urgent race to document and preserve these irreplaceable windows into the past before they're lost forever. International teams now work year-round in Arctic regions.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-red-900 mb-3">The Crisis: Permafrost Degradation</h3>
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">By the Numbers:</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Arctic warming: 2-3× faster than global average</li>
                      <li>• Permafrost thaw: Accelerating in 70% of regions</li>
                      <li>• Estimated timeline: 20-30 years to save many sites</li>
                      <li>• Artifacts at risk: Potentially millions worldwide</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">What's Being Lost:</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Ancient human settlements and camps</li>
                      <li>• Ice Age animal remains and DNA</li>
                      <li>• Traditional knowledge from frozen artifacts</li>
                      <li>• Climate history locked in ice cores</li>
                    </ul>
                  </div>
                </div>
                <p className="text-gray-800 font-semibold">
                  This is why permafrost archaeology has become one of the most important and time-sensitive fields in modern archaeology. We're literally watching history melt away.
                </p>
              </div>

              <div className="bg-green-50 p-6 rounded-xl border-l-4 border-green-500">
                <h3 className="text-xl font-bold text-green-900 mb-3">Hope: Modern Solutions</h3>
                <p className="text-gray-700 mb-3">
                  Despite the challenges, archaeologists are developing innovative approaches:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-white/60 p-3 rounded">
                    <p className="text-sm text-gray-700"><strong>Drone Surveys:</strong> Quickly map large permafrost areas to identify sites</p>
                  </div>
                  <div className="bg-white/60 p-3 rounded">
                    <p className="text-sm text-gray-700"><strong>Satellite Monitoring:</strong> Track permafrost thaw in real-time</p>
                  </div>
                  <div className="bg-white/60 p-3 rounded">
                    <p className="text-sm text-gray-700"><strong>Community Partnerships:</strong> Local people report finds immediately</p>
                  </div>
                  <div className="bg-white/60 p-3 rounded">
                    <p className="text-sm text-gray-700"><strong>Rapid DNA Analysis:</strong> Process samples in field labs</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'science' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-blue-900 mb-4">The Science of Permafrost Preservation</h2>

              <div className="space-y-6">
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-xl">
                  <h3 className="text-2xl font-bold text-blue-900 mb-4">How Does Freezing Preserve Artifacts?</h3>
                  <div className="space-y-4">
                    <div className="flex gap-4 items-start">
                      <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">1</div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-1">Stops Bacterial Decomposition</h4>
                        <p className="text-gray-700">Most bacteria that break down organic matter can't function in freezing temperatures. This halts the normal decay process.</p>
                      </div>
                    </div>
                    <div className="flex gap-4 items-start">
                      <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">2</div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-1">Prevents Oxygen Exposure</h4>
                        <p className="text-gray-700">Ice encases artifacts, limiting oxygen that would otherwise cause oxidation and breakdown of materials.</p>
                      </div>
                    </div>
                    <div className="flex gap-4 items-start">
                      <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">3</div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-1">Maintains Chemical Stability</h4>
                        <p className="text-gray-700">Cold temperatures slow down chemical reactions that would normally break down DNA, proteins, and other complex molecules.</p>
                      </div>
                    </div>
                    <div className="flex gap-4 items-start">
                      <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">4</div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-1">Protects from Scavengers</h4>
                        <p className="text-gray-700">Frozen solid in ice, remains are protected from animals and insects that would normally consume or disturb them.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-green-50 p-6 rounded-xl border-l-4 border-green-500">
                    <h3 className="text-xl font-bold text-green-900 mb-3">What Gets Preserved</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start gap-2">
                        <ChevronRight className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>Organic materials: leather, textiles, wood</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ChevronRight className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>Soft tissues: skin, organs, hair</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ChevronRight className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>Food remains: seeds, grains, last meals</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ChevronRight className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>DNA and proteins for analysis</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ChevronRight className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>Tools and weapons with wooden handles</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-red-50 p-6 rounded-xl border-l-4 border-red-500">
                    <h3 className="text-xl font-bold text-red-900 mb-3">Climate Change Impact</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start gap-2">
                        <ChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <span>Arctic warming twice as fast as global average</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <span>Permafrost thawing releases trapped artifacts</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <span>Exposed items decompose in weeks after millennia frozen</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <span>Limited time to document discoveries</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <span>Losing irreplaceable historical information</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'discoveries' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-blue-900 mb-4">Famous Permafrost Discoveries</h2>
              
              <div className="space-y-6">
                {discoveries.map((discovery, idx) => (
                  <div key={idx} className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-xl border-l-4 border-blue-600">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0 font-bold text-xl">
                        {idx + 1}
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-blue-900">{discovery.name}</h3>
                        <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            Discovered: {discovery.year}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {discovery.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Thermometer className="w-4 h-4" />
                            Age: {discovery.age}
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-700 mb-3">{discovery.description}</p>
                    <div className="bg-white/60 p-4 rounded-lg">
                      <p className="text-sm font-semibold text-blue-900 mb-1">Why It Matters:</p>
                      <p className="text-sm text-gray-700">{discovery.significance}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-purple-50 border-l-4 border-purple-500 p-6 rounded-xl mt-8">
                <h3 className="text-xl font-bold text-purple-900 mb-3">The Future of Permafrost Archaeology</h3>
                <p className="text-gray-700 mb-4">
                  Scientists are racing to document and preserve permafrost archaeology before climate change destroys these time capsules forever. New technologies like drone surveys, remote sensing, and rapid DNA analysis help archaeologists work faster than ever before.
                </p>
                <p className="text-gray-700">
                  Some researchers estimate we may only have 20-30 years to recover artifacts from many permafrost sites before they're lost to melting. Every discovery teaches us about human adaptation, ancient climates, and our shared history.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'identifier' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-blue-900 mb-4">Artifact Identifier</h2>
              
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-xl border-l-4 border-amber-500">
                <p className="text-lg text-gray-800">
                  Upload a photo of an artifact or archaeological object, and our AI will help identify it and provide historical context!
                </p>
              </div>

              <div className="bg-white border-2 border-gray-200 rounded-xl p-6 shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Upload Artifact Image</h3>
                
                <div className="border-4 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-amber-500 transition-all">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="artifactImageUpload"
                  />
                  <label htmlFor="artifactImageUpload" className="cursor-pointer">
                    <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-lg font-semibold text-gray-700 mb-2">
                      Click to upload an artifact image
                    </p>
                    <p className="text-sm text-gray-500">
                      Supports JPG, PNG, or other image formats
                    </p>
                  </label>
                </div>

                {imagePreview && (
                  <div className="mt-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-3">Uploaded Image:</h3>
                    <div className="relative rounded-lg overflow-hidden border-2 border-gray-200">
                      <img
                        src={imagePreview}
                        alt="Uploaded artifact"
                        className="w-full max-h-96 object-contain bg-gray-50"
                      />
                    </div>
                    
                    <button
                      onClick={analyzeArtifact}
                      disabled={loading}
                      className="w-full mt-4 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      {loading ? (
                        <>
                          <Loader className="w-5 h-5 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-5 h-5" />
                          Identify Artifact
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>

              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-xl">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-bold text-red-900 mb-1">Error</h3>
                      <p className="text-red-700">{error}</p>
                    </div>
                  </div>
                </div>
              )}

              {analysis && (
                <div className="bg-white border-2 border-gray-200 rounded-xl p-6 shadow-lg">
                  <div className="flex items-center gap-3 mb-4">
                    <Sparkles className="w-8 h-8 text-amber-600" />
                    <h2 className="text-2xl font-bold text-gray-900">Analysis Results</h2>
                  </div>
                  
                  <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-xl border-l-4 border-amber-500">
                    <div className="prose max-w-none">
                      <p className="text-gray-800 whitespace-pre-line leading-relaxed">
                        {analysis}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <p className="text-sm text-blue-900">
                      <strong>Note:</strong> This analysis is AI-generated and should be used as a starting point for further research. For accurate identification, please consult with professional archaeologists or museums.
                    </p>
                  </div>
                </div>
              )}

              {!imagePreview && (
                <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-xl border-2 border-cyan-400">
                  <h3 className="text-xl font-bold text-cyan-900 mb-4">How It Works</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="bg-cyan-600 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 font-bold text-white">
                        1
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-1">Upload Your Image</h4>
                        <p className="text-gray-700">Take a clear photo of the artifact and upload it.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="bg-cyan-600 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 font-bold text-white">
                        2
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-1">AI Analysis</h4>
                        <p className="text-gray-700">Our AI examines the image and provides detailed information.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="bg-cyan-600 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 font-bold text-white">
                        3
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-1">Learn More</h4>
                        <p className="text-gray-700">Get insights about age, origin, purpose, and historical context.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'team' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-blue-900 mb-4">Meet The Team</h2>
              
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl border-l-4 border-purple-500">
                <div className="flex items-center gap-4 mb-4">
                  <img 
                    src="https://i.imgur.com/bOQyX9M.jpeg" 
                    alt="EagleBots Logo" 
                    className="w-24 h-24 object-contain rounded-lg shadow-md"
                  />
                  <div>
                    <h3 className="text-2xl font-bold text-purple-900">Team Introduction</h3>
                  </div>
                </div>
                <p className="text-lg text-gray-800 leading-relaxed mb-3">
                  We are EagleBots, a group of 5th–8th graders from Queen of Apostles School in San Jose who are passionate about LEGO® and robotics. We love building robots, designing mission attachments, and competing in FIRST LEGO League Challenge competitions.
                </p>
                <p className="text-lg text-gray-800 leading-relaxed">
                  This year, we are excited to participate in the <strong>FLL UNEARTHED™</strong> season, where teams explore how the past connects to the future through science, technology, and discovery.
                </p>
              </div>

              <div className="bg-white border-2 border-gray-200 rounded-xl p-6 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Our Team Photo</h3>
                <div className="mb-4">
                  <img 
                    src="https://i.imgur.com/MGNglOC.jpeg" 
                    alt="EagleBots Team" 
                    className="w-full rounded-lg shadow-lg"
                  />
                </div>
                <div className="bg-gray-100 rounded-lg p-4 text-center">
                  <p className="text-gray-700 mb-2">📸 <strong>Left to Right:</strong></p>
                  <div className="flex flex-wrap justify-center gap-2">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-lg text-sm font-semibold">Shane</span>
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-lg text-sm font-semibold">Connor</span>
                    <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-lg text-sm font-semibold">Luke</span>
                    <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-lg text-sm font-semibold">Ryan</span>
                    <span className="bg-pink-100 text-pink-800 px-3 py-1 rounded-lg text-sm font-semibold">Emily</span>
                    <span className="bg-cyan-100 text-cyan-800 px-3 py-1 rounded-lg text-sm font-semibold">Sofia</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-xl border-2 border-cyan-400">
                <h3 className="text-2xl font-bold text-cyan-900 mb-4">Our Mission</h3>
                <p className="text-gray-800 mb-4 leading-relaxed">
                  Our team is passionate about bringing permafrost archaeology to life for the FLL UNEARTHED™ season. We are dedicated to educating students about the incredible discoveries hidden in frozen ground and the urgent need to preserve our ancient past.
                </p>
                <p className="text-gray-800 leading-relaxed">
                  In the UNEARTHED™ challenge, FIRST® LEGO® League asks teams to uncover the past to discover the future. Every artifact archaeologists discover holds a story that connects us to the people who came before us. Our mission is to use technology to help archaeologists make discoveries faster than ever before, with a special focus on permafrost.
                </p>
              </div>

              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-yellow-900 mb-3">Join Our Mission</h3>
                <p className="text-gray-700 mb-3">
                  We're excited to support FLL teams as they explore the Unearthed theme! Whether you're a student, coach, or educator, we hope this app helps you discover the fascinating world of permafrost archaeology.
                </p>
                <p className="text-gray-700">
                  Have feedback or questions? We'd love to hear from you as we continue improving this educational resource!
                </p>
              </div>
            </div>
          )}

          {activeTab === 'quiz' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-blue-900 mb-4">Test Your Knowledge</h2>
              
              <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-4 rounded-xl mb-6">
                <p className="text-gray-800">
                  Challenge yourself with {quizQuestions.length} questions about permafrost archaeology! See how much you've learned about frozen discoveries and the race to preserve our ancient past.
                </p>
              </div>
              
              <div className="space-y-6">
                {quizQuestions.map((q, idx) => (
                  <div key={q.id} className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-xl">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">
                      Question {idx + 1}: {q.question}
                    </h3>
                    <div className="space-y-3">
                      {q.options.map((option, optIdx) => (
                        <button
                          key={optIdx}
                          onClick={() => handleQuizAnswer(q.id, optIdx)}
                          className={`w-full text-left p-4 rounded-lg transition-all ${
                            quizAnswers[q.id] === optIdx
                              ? 'bg-blue-600 text-white font-semibold'
                              : 'bg-white hover:bg-blue-100 text-gray-800'
                          } ${
                            showResults && optIdx === q.correct
                              ? 'bg-green-500 text-white ring-4 ring-green-300'
                              : ''
                          } ${
                            showResults && quizAnswers[q.id] === optIdx && optIdx !== q.correct
                              ? 'bg-red-500 text-white'
                              : ''
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}

                {!showResults ? (
                  <button
                    onClick={checkAnswers}
                    disabled={Object.keys(quizAnswers).length !== quizQuestions.length}
                    className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all"
                  >
                    {Object.keys(quizAnswers).length === quizQuestions.length
                      ? 'Check My Answers'
                      : `Answer All Questions (${Object.keys(quizAnswers).length}/${quizQuestions.length})`}
                  </button>
                ) : (
                  <div className="bg-gradient-to-r from-green-100 to-blue-100 p-8 rounded-xl text-center">
                    <h3 className="text-3xl font-bold text-gray-900 mb-2">
                      Your Score: {getScore()} / {quizQuestions.length}
                    </h3>
                    <p className="text-xl text-gray-700 mb-4">
                      {getScore() === quizQuestions.length
                        ? '🎉 Perfect! You\'re a permafrost archaeology expert!'
                        : getScore() >= quizQuestions.length * 0.8
                        ? '🌟 Excellent work! You really know your permafrost archaeology!'
                        : getScore() >= quizQuestions.length * 0.6
                        ? '👍 Great job! You understand the key concepts.'
                        : getScore() >= quizQuestions.length * 0.4
                        ? '📖 Good effort! Review the material to improve.'
                        : '📚 Keep learning! Review the information and try again.'}
                    </p>
                    <div className="bg-white/70 p-4 rounded-lg mb-4">
                      <p className="text-gray-800">
                        <strong>Percentage:</strong> {Math.round((getScore() / quizQuestions.length) * 100)}%
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setQuizAnswers({});
                        setShowResults(false);
                      }}
                      className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition-all"
                    >
                      Try Again
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 text-center text-white/80 text-sm">
          <p>Created for FLL Unearthed 2025-2026 Season</p>
          <p className="mt-2">Explore how frozen ground preserves our ancient past</p>
        </div>
      </div>
    </div>
  );
}