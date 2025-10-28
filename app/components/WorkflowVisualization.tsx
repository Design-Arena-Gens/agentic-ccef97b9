'use client'

import { Sparkles, Image as ImageIcon, Twitter, Heart, MessageCircle, Repeat2, Send, Clock, Filter } from 'lucide-react'

interface WorkflowVisualizationProps {
  config: any
}

export default function WorkflowVisualization({ config }: WorkflowVisualizationProps) {
  const getFrequencyLabel = (freq: string) => {
    const labels: any = {
      hourly: 'Every Hour',
      every3hours: 'Every 3 Hours',
      every6hours: 'Every 6 Hours',
      daily: 'Daily',
      twiceDaily: 'Twice Daily'
    }
    return labels[freq] || freq
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Workflow Visualization</h2>

      <div className="space-y-4">
        {/* Start Node */}
        <div className="bg-gradient-to-r from-green-50 to-green-100 border-2 border-green-500 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="bg-green-500 text-white rounded-full p-2">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-gray-900">Trigger: Schedule</div>
              <div className="text-sm text-gray-600">{getFrequencyLabel(config.postFrequency)}</div>
            </div>
          </div>
        </div>

        {/* Arrow */}
        <div className="flex justify-center">
          <div className="w-0.5 h-8 bg-gray-300"></div>
        </div>

        {/* AI Content Generation */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-500 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="bg-blue-500 text-white rounded-full p-2">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="font-semibold text-gray-900">AI Content Generator</div>
              <div className="text-sm text-gray-600">
                Topic: {config.topic} | Niche: {config.niche}
              </div>
              <div className="text-sm text-gray-600">
                Tone: {config.tone} | Provider: {config.aiProvider.toUpperCase()}
              </div>
            </div>
          </div>
        </div>

        {/* Arrow */}
        <div className="flex justify-center">
          <div className="w-0.5 h-8 bg-gray-300"></div>
        </div>

        {/* Conditional Image Generation */}
        {config.includeImages && (
          <>
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-500 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="bg-purple-500 text-white rounded-full p-2">
                  <ImageIcon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-gray-900">AI Image Generation</div>
                  <div className="text-sm text-gray-600">
                    {config.imageFrequency}% of posts | Provider: {config.imageProvider}
                  </div>
                  <div className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded mt-1 inline-block">
                    Conditional
                  </div>
                </div>
              </div>
            </div>

            {/* Arrow */}
            <div className="flex justify-center">
              <div className="w-0.5 h-8 bg-gray-300"></div>
            </div>
          </>
        )}

        {/* Post to Twitter */}
        <div className="bg-gradient-to-r from-sky-50 to-blue-50 border-2 border-sky-500 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="bg-sky-500 text-white rounded-full p-2">
              <Twitter className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-gray-900">Post to Twitter</div>
              <div className="text-sm text-gray-600">Publish tweet with content {config.includeImages ? '+ image' : ''}</div>
            </div>
          </div>
        </div>

        {/* Parallel Branch Indicator */}
        {(config.enableEngagement || config.enableDM) && (
          <>
            <div className="flex justify-center">
              <div className="text-sm text-gray-500 bg-gray-100 px-4 py-2 rounded-full">
                Parallel Workflows
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Engagement Branch */}
              {config.enableEngagement && (
                <div className="space-y-3">
                  <div className="bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-500 rounded-xl p-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-red-500 text-white rounded-full p-2">
                        <Filter className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">Search Tweets</div>
                        <div className="text-sm text-gray-600">Filter by {config.niche}</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <div className="w-0.5 h-4 bg-gray-300"></div>
                  </div>

                  <div className="bg-gradient-to-r from-pink-50 to-red-50 border-2 border-pink-500 rounded-xl p-3">
                    <div className="font-semibold text-gray-900 text-sm mb-2">Auto Engagement</div>
                    <div className="space-y-1">
                      {config.engagementTypes.includes('like') && (
                        <div className="flex items-center gap-2 text-xs text-gray-600">
                          <Heart className="w-3 h-3 text-red-500" />
                          <span>Like tweets</span>
                        </div>
                      )}
                      {config.engagementTypes.includes('retweet') && (
                        <div className="flex items-center gap-2 text-xs text-gray-600">
                          <Repeat2 className="w-3 h-3 text-green-500" />
                          <span>Retweet</span>
                        </div>
                      )}
                      {config.engagementTypes.includes('comment') && (
                        <div className="flex items-center gap-2 text-xs text-gray-600">
                          <MessageCircle className="w-3 h-3 text-blue-500" />
                          <span>AI Comment</span>
                        </div>
                      )}
                    </div>
                    <div className="text-xs text-gray-500 mt-2">
                      {config.engagementFrequency}/day
                    </div>
                  </div>
                </div>
              )}

              {/* DM Branch */}
              {config.enableDM && (
                <div className="space-y-3">
                  <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border-2 border-indigo-500 rounded-xl p-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-indigo-500 text-white rounded-full p-2">
                        <Filter className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">Find Prospects</div>
                        <div className="text-sm text-gray-600">Target: {config.dmTargets}</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <div className="w-0.5 h-4 bg-gray-300"></div>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-500 rounded-xl p-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-500 text-white rounded-full p-2">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 text-sm">Personalize Message</div>
                        <div className="text-xs text-gray-600">AI-powered</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <div className="w-0.5 h-4 bg-gray-300"></div>
                  </div>

                  <div className="bg-gradient-to-r from-cyan-50 to-blue-50 border-2 border-cyan-500 rounded-xl p-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-cyan-500 text-white rounded-full p-2">
                        <Send className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 text-sm">Send DM</div>
                        <div className="text-xs text-gray-600">Automated outreach</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>

      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <div className="text-sm text-gray-600">
          <strong>Workflow Summary:</strong>
          <ul className="mt-2 space-y-1 list-disc list-inside">
            <li>Posts generated {getFrequencyLabel(config.postFrequency).toLowerCase()}</li>
            {config.includeImages && <li>AI images included in {config.imageFrequency}% of posts</li>}
            {config.enableEngagement && (
              <li>Auto-engages with {config.engagementFrequency} tweets per day</li>
            )}
            {config.enableDM && <li>Automated DM outreach to {config.dmTargets}</li>}
          </ul>
        </div>
      </div>
    </div>
  )
}
