'use client'

import { useState } from 'react'
import { Sparkles, Image as ImageIcon, MessageCircle, Heart, Repeat2, Send } from 'lucide-react'

interface WorkflowFormProps {
  onSubmit: (config: any) => void
}

export default function WorkflowForm({ onSubmit }: WorkflowFormProps) {
  const [formData, setFormData] = useState({
    topic: '',
    niche: '',
    tone: 'professional',
    postFrequency: 'daily',
    includeImages: true,
    imageFrequency: '30',
    enableEngagement: true,
    engagementTypes: ['like', 'retweet', 'comment'],
    engagementFrequency: '10',
    enableDM: true,
    dmTargets: 'brands',
    dmMessage: '',
    aiProvider: 'openai',
    imageProvider: 'dalle'
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleEngagementTypeChange = (type: string) => {
    setFormData(prev => ({
      ...prev,
      engagementTypes: prev.engagementTypes.includes(type)
        ? prev.engagementTypes.filter(t => t !== type)
        : [...prev.engagementTypes, type]
    }))
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
      <div className="flex items-center gap-3 mb-6">
        <Sparkles className="w-8 h-8 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-900">Workflow Configuration</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Settings */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
            Content Settings
          </h3>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Topic / Subject
            </label>
            <input
              type="text"
              name="topic"
              value={formData.topic}
              onChange={handleChange}
              placeholder="e.g., AI technology, Marketing tips, Web development"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Niche / Industry
            </label>
            <input
              type="text"
              name="niche"
              value={formData.niche}
              onChange={handleChange}
              placeholder="e.g., Tech startups, Digital marketing, SaaS"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tone of Voice
            </label>
            <select
              name="tone"
              value={formData.tone}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="professional">Professional</option>
              <option value="casual">Casual & Friendly</option>
              <option value="humorous">Humorous</option>
              <option value="educational">Educational</option>
              <option value="inspirational">Inspirational</option>
              <option value="technical">Technical</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Posting Frequency
            </label>
            <select
              name="postFrequency"
              value={formData.postFrequency}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="hourly">Every Hour</option>
              <option value="every3hours">Every 3 Hours</option>
              <option value="every6hours">Every 6 Hours</option>
              <option value="daily">Daily</option>
              <option value="twiceDaily">Twice Daily</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              AI Provider
            </label>
            <select
              name="aiProvider"
              value={formData.aiProvider}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="openai">OpenAI (GPT-4)</option>
              <option value="anthropic">Anthropic (Claude)</option>
              <option value="google">Google (Gemini)</option>
              <option value="ollama">Ollama (Local)</option>
            </select>
          </div>
        </div>

        {/* Image Generation */}
        <div className="space-y-4 pt-6 border-t border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-purple-600" />
            AI Image Generation
          </h3>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              name="includeImages"
              checked={formData.includeImages}
              onChange={handleChange}
              className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
            <label className="text-sm font-medium text-gray-700">
              Generate AI images for posts
            </label>
          </div>

          {formData.includeImages && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Image Frequency (% of posts with images)
                </label>
                <input
                  type="range"
                  name="imageFrequency"
                  value={formData.imageFrequency}
                  onChange={handleChange}
                  min="10"
                  max="100"
                  step="10"
                  className="w-full"
                />
                <div className="text-center text-sm text-gray-600 mt-1">
                  {formData.imageFrequency}%
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Image Generation Provider
                </label>
                <select
                  name="imageProvider"
                  value={formData.imageProvider}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="dalle">DALL-E 3</option>
                  <option value="midjourney">Midjourney</option>
                  <option value="stablediffusion">Stable Diffusion</option>
                  <option value="replicate">Replicate</option>
                </select>
              </div>
            </>
          )}
        </div>

        {/* Engagement Settings */}
        <div className="space-y-4 pt-6 border-t border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-600" />
            Engagement Automation
          </h3>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              name="enableEngagement"
              checked={formData.enableEngagement}
              onChange={handleChange}
              className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
            <label className="text-sm font-medium text-gray-700">
              Auto-engage with relevant tweets
            </label>
          </div>

          {formData.enableEngagement && (
            <>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Engagement Types
                </label>
                <div className="space-y-2">
                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={formData.engagementTypes.includes('like')}
                      onChange={() => handleEngagementTypeChange('like')}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                    />
                    <Heart className="w-4 h-4 text-red-500" />
                    <span className="text-sm text-gray-700">Like tweets</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={formData.engagementTypes.includes('retweet')}
                      onChange={() => handleEngagementTypeChange('retweet')}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                    />
                    <Repeat2 className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-gray-700">Retweet</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={formData.engagementTypes.includes('comment')}
                      onChange={() => handleEngagementTypeChange('comment')}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                    />
                    <MessageCircle className="w-4 h-4 text-blue-500" />
                    <span className="text-sm text-gray-700">AI-generated comments</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Engagement Frequency (posts per day)
                </label>
                <input
                  type="number"
                  name="engagementFrequency"
                  value={formData.engagementFrequency}
                  onChange={handleChange}
                  min="1"
                  max="50"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </>
          )}
        </div>

        {/* DM Automation */}
        <div className="space-y-4 pt-6 border-t border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            <Send className="w-5 h-5 text-blue-600" />
            Direct Message Automation
          </h3>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              name="enableDM"
              checked={formData.enableDM}
              onChange={handleChange}
              className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
            <label className="text-sm font-medium text-gray-700">
              Send automated DMs to prospects
            </label>
          </div>

          {formData.enableDM && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Target Audience
                </label>
                <select
                  name="dmTargets"
                  value={formData.dmTargets}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="brands">Brands & Companies</option>
                  <option value="businesses">Local Businesses</option>
                  <option value="influencers">Influencers</option>
                  <option value="startups">Startups</option>
                  <option value="custom">Custom Target</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Service/Offering Description
                </label>
                <textarea
                  name="dmMessage"
                  value={formData.dmMessage}
                  onChange={handleChange}
                  placeholder="Describe your service or what you're offering. AI will personalize messages based on this."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-4 px-6 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          Generate Workflow
        </button>
      </form>
    </div>
  )
}
