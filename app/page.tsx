'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Video, Sparkles, Upload, Download, Wand2, Music, Image as ImageIcon, Type, Clock } from 'lucide-react';

interface ReelConfig {
  topic: string;
  duration: number;
  style: string;
  music: string;
  transitions: string;
}

interface GeneratedScene {
  id: number;
  type: 'text' | 'image' | 'video';
  content: string;
  duration: number;
  timestamp: string;
}

export default function Home() {
  const [step, setStep] = useState<'config' | 'generating' | 'preview'>('config');
  const [config, setConfig] = useState<ReelConfig>({
    topic: '',
    duration: 30,
    style: 'modern',
    music: 'upbeat',
    transitions: 'smooth',
  });
  const [generatedScenes, setGeneratedScenes] = useState<GeneratedScene[]>([]);
  const [progress, setProgress] = useState(0);

  const handleGenerate = async () => {
    setStep('generating');
    setProgress(0);

    // Simulate AI generation process
    const scenes: GeneratedScene[] = [];
    const totalScenes = Math.ceil(config.duration / 5);

    for (let i = 0; i < totalScenes; i++) {
      await new Promise(resolve => setTimeout(resolve, 800));

      const sceneTypes: ('text' | 'image' | 'video')[] = ['text', 'image', 'video'];
      const randomType = sceneTypes[Math.floor(Math.random() * sceneTypes.length)];

      scenes.push({
        id: i + 1,
        type: randomType,
        content: randomType === 'text'
          ? `Scene ${i + 1}: ${config.topic} - ${getRandomTextContent()}`
          : randomType === 'image'
          ? `AI-generated visual for: ${config.topic}`
          : `AI-generated video clip: ${config.topic} motion`,
        duration: 5,
        timestamp: `00:${String(i * 5).padStart(2, '0')}`,
      });

      setGeneratedScenes([...scenes]);
      setProgress(((i + 1) / totalScenes) * 100);
    }

    await new Promise(resolve => setTimeout(resolve, 500));
    setStep('preview');
  };

  const getRandomTextContent = () => {
    const contents = [
      'Hook your audience',
      'Key message delivery',
      'Visual storytelling',
      'Engaging transition',
      'Call to action',
      'Brand showcase',
    ];
    return contents[Math.floor(Math.random() * contents.length)];
  };

  const handleReset = () => {
    setStep('config');
    setGeneratedScenes([]);
    setProgress(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Video className="w-12 h-12 text-purple-400" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Reel Maker AI
            </h1>
            <Sparkles className="w-12 h-12 text-pink-400" />
          </div>
          <p className="text-gray-300 text-lg">Create stunning video reels with AI-powered automation</p>
        </motion.header>

        <AnimatePresence mode="wait">
          {/* Configuration Step */}
          {step === 'config' && (
            <motion.div
              key="config"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-2xl mx-auto"
            >
              <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-gray-700">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Wand2 className="w-6 h-6 text-purple-400" />
                  Configure Your Reel
                </h2>

                <div className="space-y-6">
                  {/* Topic Input */}
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">
                      What's your reel about?
                    </label>
                    <input
                      type="text"
                      value={config.topic}
                      onChange={(e) => setConfig({ ...config, topic: e.target.value })}
                      placeholder="e.g., Travel vlog, Product showcase, Cooking tutorial..."
                      className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-white placeholder-gray-400"
                    />
                  </div>

                  {/* Duration Slider */}
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300 flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      Duration: {config.duration} seconds
                    </label>
                    <input
                      type="range"
                      min="15"
                      max="90"
                      step="15"
                      value={config.duration}
                      onChange={(e) => setConfig({ ...config, duration: parseInt(e.target.value) })}
                      className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
                    />
                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                      <span>15s</span>
                      <span>30s</span>
                      <span>45s</span>
                      <span>60s</span>
                      <span>90s</span>
                    </div>
                  </div>

                  {/* Style Selection */}
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">Visual Style</label>
                    <div className="grid grid-cols-3 gap-3">
                      {['modern', 'cinematic', 'minimal'].map((style) => (
                        <button
                          key={style}
                          onClick={() => setConfig({ ...config, style })}
                          className={`px-4 py-3 rounded-lg font-medium transition-all ${
                            config.style === style
                              ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/50'
                              : 'bg-gray-700/50 text-gray-300 hover:bg-gray-700'
                          }`}
                        >
                          {style.charAt(0).toUpperCase() + style.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Music Selection */}
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300 flex items-center gap-2">
                      <Music className="w-4 h-4" />
                      Background Music
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {['upbeat', 'chill', 'dramatic'].map((music) => (
                        <button
                          key={music}
                          onClick={() => setConfig({ ...config, music })}
                          className={`px-4 py-3 rounded-lg font-medium transition-all ${
                            config.music === music
                              ? 'bg-pink-600 text-white shadow-lg shadow-pink-500/50'
                              : 'bg-gray-700/50 text-gray-300 hover:bg-gray-700'
                          }`}
                        >
                          {music.charAt(0).toUpperCase() + music.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Transitions */}
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">Transitions</label>
                    <div className="grid grid-cols-3 gap-3">
                      {['smooth', 'quick', 'dynamic'].map((transitions) => (
                        <button
                          key={transitions}
                          onClick={() => setConfig({ ...config, transitions })}
                          className={`px-4 py-3 rounded-lg font-medium transition-all ${
                            config.transitions === transitions
                              ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/50'
                              : 'bg-gray-700/50 text-gray-300 hover:bg-gray-700'
                          }`}
                        >
                          {transitions.charAt(0).toUpperCase() + transitions.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Generate Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleGenerate}
                    disabled={!config.topic.trim()}
                    className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg shadow-lg shadow-purple-500/50 hover:shadow-purple-500/75 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-5 h-5" />
                    Generate Reel with AI
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Generating Step */}
          {step === 'generating' && (
            <motion.div
              key="generating"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-4xl mx-auto"
            >
              <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-gray-700">
                <div className="text-center mb-8">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="inline-block mb-4"
                  >
                    <Wand2 className="w-16 h-16 text-purple-400" />
                  </motion.div>
                  <h2 className="text-3xl font-bold mb-2">AI is Creating Your Reel...</h2>
                  <p className="text-gray-400">Analyzing content, generating scenes, and applying effects</p>
                </div>

                {/* Progress Bar */}
                <div className="mb-8">
                  <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.5 }}
                      className="h-full bg-gradient-to-r from-purple-600 to-pink-600"
                    />
                  </div>
                  <p className="text-center mt-2 text-sm text-gray-400">{Math.round(progress)}% Complete</p>
                </div>

                {/* Generated Scenes */}
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {generatedScenes.map((scene, index) => (
                    <motion.div
                      key={scene.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-gray-700/50 rounded-lg p-4 flex items-center gap-4"
                    >
                      <div className={`p-3 rounded-lg ${
                        scene.type === 'text' ? 'bg-blue-500/20 text-blue-400' :
                        scene.type === 'image' ? 'bg-green-500/20 text-green-400' :
                        'bg-purple-500/20 text-purple-400'
                      }`}>
                        {scene.type === 'text' && <Type className="w-5 h-5" />}
                        {scene.type === 'image' && <ImageIcon className="w-5 h-5" />}
                        {scene.type === 'video' && <Video className="w-5 h-5" />}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-300">{scene.content}</p>
                        <p className="text-xs text-gray-500">{scene.timestamp} - {scene.duration}s</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Preview Step */}
          {step === 'preview' && (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-5xl mx-auto"
            >
              <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-gray-700">
                <div className="text-center mb-6">
                  <h2 className="text-3xl font-bold mb-2">Your Reel is Ready! 🎉</h2>
                  <p className="text-gray-400">Preview your AI-generated reel below</p>
                </div>

                {/* Preview Player */}
                <div className="mb-8">
                  <div className="aspect-[9/16] max-w-sm mx-auto bg-gradient-to-br from-purple-900/50 to-pink-900/50 rounded-2xl overflow-hidden shadow-2xl border-4 border-gray-700 relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center space-y-4 p-8">
                        <Video className="w-20 h-20 text-purple-400 mx-auto" />
                        <div>
                          <h3 className="text-xl font-bold mb-2">{config.topic}</h3>
                          <p className="text-sm text-gray-400">{config.duration}s • {config.style} style</p>
                          <p className="text-sm text-gray-400">{config.music} music • {config.transitions} transitions</p>
                        </div>
                        <div className="mt-6 space-y-2">
                          <p className="text-xs text-gray-500">Timeline Preview:</p>
                          <div className="flex gap-1 justify-center">
                            {generatedScenes.map((scene) => (
                              <div
                                key={scene.id}
                                className={`h-2 w-8 rounded ${
                                  scene.type === 'text' ? 'bg-blue-500' :
                                  scene.type === 'image' ? 'bg-green-500' :
                                  'bg-purple-500'
                                }`}
                                title={scene.content}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Scene List */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <ImageIcon className="w-5 h-5 text-purple-400" />
                    Scene Breakdown ({generatedScenes.length} scenes)
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-64 overflow-y-auto">
                    {generatedScenes.map((scene) => (
                      <div
                        key={scene.id}
                        className="bg-gray-700/50 rounded-lg p-3 flex items-start gap-3"
                      >
                        <div className={`p-2 rounded ${
                          scene.type === 'text' ? 'bg-blue-500/20 text-blue-400' :
                          scene.type === 'image' ? 'bg-green-500/20 text-green-400' :
                          'bg-purple-500/20 text-purple-400'
                        }`}>
                          {scene.type === 'text' && <Type className="w-4 h-4" />}
                          {scene.type === 'image' && <ImageIcon className="w-4 h-4" />}
                          {scene.type === 'video' && <Video className="w-4 h-4" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-gray-300 truncate">{scene.content}</p>
                          <p className="text-xs text-gray-500">{scene.timestamp}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleReset}
                    className="flex-1 py-3 bg-gray-700 text-white font-medium rounded-lg hover:bg-gray-600 transition-all flex items-center justify-center gap-2"
                  >
                    <Wand2 className="w-5 h-5" />
                    Create Another Reel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg shadow-lg shadow-purple-500/50 hover:shadow-purple-500/75 transition-all flex items-center justify-center gap-2"
                  >
                    <Download className="w-5 h-5" />
                    Export Reel (MP4)
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Features Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { icon: Sparkles, text: 'AI-Powered' },
              { icon: Video, text: 'Multiple Formats' },
              { icon: Music, text: 'Auto Music' },
              { icon: Wand2, text: 'Smart Editing' },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                className="flex flex-col items-center gap-2"
              >
                <feature.icon className="w-8 h-8 text-purple-400" />
                <p className="text-sm text-gray-400">{feature.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.footer>
      </div>
    </div>
  );
}
