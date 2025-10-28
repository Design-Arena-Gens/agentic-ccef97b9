'use client'

import { useState } from 'react'
import { Download, Copy, Check } from 'lucide-react'

interface WorkflowExportProps {
  config: any
}

export default function WorkflowExport({ config }: WorkflowExportProps) {
  const [copied, setCopied] = useState(false)

  const generateN8nWorkflow = (): any => {
    const workflow: any = {
      name: `Twitter AI Workflow - ${config.topic}`,
      nodes: [
        {
          parameters: {
            rule: {
              interval: [
                {
                  field: config.postFrequency === 'hourly' ? 'hours' : 'days',
                  hoursInterval: config.postFrequency === 'hourly' ? 1 :
                               config.postFrequency === 'every3hours' ? 3 :
                               config.postFrequency === 'every6hours' ? 6 : 1,
                },
              ],
            },
          },
          name: 'Schedule Trigger',
          type: 'n8n-nodes-base.scheduleTrigger',
          typeVersion: 1,
          position: [250, 300],
        },
        {
          parameters: {
            resource: 'text',
            operation: 'message',
            modelId: config.aiProvider === 'openai' ? 'gpt-4-turbo-preview' :
                      config.aiProvider === 'anthropic' ? 'claude-3-opus-20240229' :
                      config.aiProvider === 'google' ? 'gemini-pro' : 'llama2',
            prompt: `=Generate a ${config.tone} tweet about ${config.topic} in the ${config.niche} niche.
Keep it under 280 characters. Make it engaging and relevant.
Do not use hashtags excessively. Return only the tweet text.`,
          },
          name: 'AI Content Generator',
          type: config.aiProvider === 'openai' ? 'n8n-nodes-base.openAi' :
                config.aiProvider === 'anthropic' ? '@n8n/n8n-nodes-langchain.lmChatAnthropic' :
                config.aiProvider === 'google' ? '@n8n/n8n-nodes-langchain.lmChatGooglePalm' :
                'n8n-nodes-base.httpRequest',
          typeVersion: 1,
          position: [450, 300],
        },
      ],
    }

    // Add image generation node if enabled
    if (config.includeImages) {
      workflow.nodes.push({
        parameters: {
          conditions: {
            number: [
              {
                value1: '={{ Math.random() }}',
                operation: 'smaller',
                value2: `={{ ${parseInt(config.imageFrequency) / 100} }}`,
              },
            ],
          },
        },
        name: 'Should Generate Image?',
        type: 'n8n-nodes-base.if',
        typeVersion: 1,
        position: [650, 300],
      })

      workflow.nodes.push({
        parameters: {
          resource: 'image',
          operation: 'create',
          prompt: `=Create an image for this tweet: {{$node["AI Content Generator"].json["output"]}}. Style: ${config.niche} themed, professional, eye-catching`,
          size: '1024x1024',
          model: config.imageProvider === 'dalle' ? 'dall-e-3' : 'stable-diffusion',
        },
        name: 'AI Image Generator',
        type: config.imageProvider === 'dalle' ? 'n8n-nodes-base.openAi' :
              'n8n-nodes-base.httpRequest',
        typeVersion: 1,
        position: [850, 250],
      })
    }

    // Add Twitter post node
    workflow.nodes.push({
      parameters: {
        resource: 'tweet',
        operation: 'create',
        text: '={{ $node["AI Content Generator"].json["output"] }}',
        additionalFields: config.includeImages ? {
          attachments: '={{ $node["AI Image Generator"].json["url"] }}',
        } : {},
      },
      name: 'Post to Twitter',
      type: 'n8n-nodes-base.twitter',
      typeVersion: 2,
      position: config.includeImages ? [1050, 300] : [850, 300],
    })

    // Add engagement workflow
    if (config.enableEngagement) {
      const engagementStart = config.includeImages ? 1250 : 1050

      workflow.nodes.push({
        parameters: {
          resource: 'search',
          operation: 'tweets',
          searchText: `=${config.niche} -is:retweet lang:en`,
          additionalFields: {
            maxResults: parseInt(config.engagementFrequency),
          },
        },
        name: 'Search Relevant Tweets',
        type: 'n8n-nodes-base.twitter',
        typeVersion: 2,
        position: [engagementStart, 150],
      })

      if (config.engagementTypes.includes('like')) {
        workflow.nodes.push({
          parameters: {
            resource: 'tweet',
            operation: 'like',
            tweetId: '={{ $json["id"] }}',
          },
          name: 'Like Tweet',
          type: 'n8n-nodes-base.twitter',
          typeVersion: 2,
          position: [engagementStart + 200, 100],
        })
      }

      if (config.engagementTypes.includes('retweet')) {
        workflow.nodes.push({
          parameters: {
            resource: 'tweet',
            operation: 'retweet',
            tweetId: '={{ $json["id"] }}',
          },
          name: 'Retweet',
          type: 'n8n-nodes-base.twitter',
          typeVersion: 2,
          position: [engagementStart + 200, 200],
        })
      }

      if (config.engagementTypes.includes('comment')) {
        workflow.nodes.push({
          parameters: {
            resource: 'text',
            operation: 'message',
            modelId: 'gpt-4-turbo-preview',
            prompt: `=Generate a thoughtful, ${config.tone} reply to this tweet: {{$json["text"]}}.
Keep it under 280 characters. Be helpful and relevant to ${config.niche}. Return only the reply text.`,
          },
          name: 'Generate AI Comment',
          type: 'n8n-nodes-base.openAi',
          typeVersion: 1,
          position: [engagementStart + 200, 300],
        })

        workflow.nodes.push({
          parameters: {
            resource: 'tweet',
            operation: 'create',
            text: '={{ $json["output"] }}',
            additionalFields: {
              inReplyToStatusId: '={{ $node["Search Relevant Tweets"].json["id"] }}',
            },
          },
          name: 'Post Comment',
          type: 'n8n-nodes-base.twitter',
          typeVersion: 2,
          position: [engagementStart + 400, 300],
        })
      }
    }

    // Add DM workflow
    if (config.enableDM) {
      const dmStart = config.includeImages ? 1250 : 1050

      workflow.nodes.push({
        parameters: {
          resource: 'search',
          operation: 'users',
          searchText: `=${config.dmTargets}`,
          additionalFields: {
            maxResults: 10,
          },
        },
        name: 'Find Target Users',
        type: 'n8n-nodes-base.twitter',
        typeVersion: 2,
        position: [dmStart, 450],
      })

      workflow.nodes.push({
        parameters: {
          resource: 'text',
          operation: 'message',
          modelId: 'gpt-4-turbo-preview',
          prompt: `=Personalize this service pitch for {{$json["name"]}} ({{$json["description"]}}):
${config.dmMessage}

Keep it under 280 characters, professional, personalized, and ${config.tone}. Return only the DM text.`,
        },
        name: 'Personalize DM with AI',
        type: 'n8n-nodes-base.openAi',
        typeVersion: 1,
        position: [dmStart + 200, 450],
      })

      workflow.nodes.push({
        parameters: {
          resource: 'directMessage',
          operation: 'create',
          text: '={{ $json["output"] }}',
          user: '={{ $node["Find Target Users"].json["id"] }}',
        },
        name: 'Send DM',
        type: 'n8n-nodes-base.twitter',
        typeVersion: 2,
        position: [dmStart + 400, 450],
      })
    }

    // Add connections
    workflow.connections = {
      'Schedule Trigger': {
        main: [[{ node: 'AI Content Generator', type: 'main', index: 0 }]],
      },
      'AI Content Generator': {
        main: [[{
          node: config.includeImages ? 'Should Generate Image?' : 'Post to Twitter',
          type: 'main',
          index: 0
        }]],
      },
    }

    if (config.includeImages) {
      workflow.connections['Should Generate Image?'] = {
        main: [
          [{ node: 'AI Image Generator', type: 'main', index: 0 }],
          [{ node: 'Post to Twitter', type: 'main', index: 0 }],
        ],
      }
      workflow.connections['AI Image Generator'] = {
        main: [[{ node: 'Post to Twitter', type: 'main', index: 0 }]],
      }
    }

    if (config.enableEngagement) {
      workflow.connections['Post to Twitter'] = workflow.connections['Post to Twitter'] || { main: [[]] }
      workflow.connections['Post to Twitter'].main[0].push({
        node: 'Search Relevant Tweets',
        type: 'main',
        index: 0,
      })

      workflow.connections['Search Relevant Tweets'] = { main: [[]] }
      if (config.engagementTypes.includes('like')) {
        workflow.connections['Search Relevant Tweets'].main[0].push({
          node: 'Like Tweet',
          type: 'main',
          index: 0,
        })
      }
      if (config.engagementTypes.includes('retweet')) {
        workflow.connections['Search Relevant Tweets'].main[0].push({
          node: 'Retweet',
          type: 'main',
          index: 0,
        })
      }
      if (config.engagementTypes.includes('comment')) {
        workflow.connections['Search Relevant Tweets'].main[0].push({
          node: 'Generate AI Comment',
          type: 'main',
          index: 0,
        })
        workflow.connections['Generate AI Comment'] = {
          main: [[{ node: 'Post Comment', type: 'main', index: 0 }]],
        }
      }
    }

    if (config.enableDM) {
      workflow.connections['Post to Twitter'] = workflow.connections['Post to Twitter'] || { main: [[]] }
      workflow.connections['Post to Twitter'].main[0].push({
        node: 'Find Target Users',
        type: 'main',
        index: 0,
      })

      workflow.connections['Find Target Users'] = {
        main: [[{ node: 'Personalize DM with AI', type: 'main', index: 0 }]],
      }
      workflow.connections['Personalize DM with AI'] = {
        main: [[{ node: 'Send DM', type: 'main', index: 0 }]],
      }
    }

    return JSON.stringify(workflow, null, 2)
  }

  const workflowJSON = generateN8nWorkflow()

  const handleCopy = async () => {
    await navigator.clipboard.writeText(workflowJSON)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    const blob = new Blob([workflowJSON], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `twitter-ai-workflow-${config.topic.replace(/\s+/g, '-').toLowerCase()}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Export Workflow</h2>

      <div className="space-y-4">
        <div className="bg-gray-50 rounded-lg p-4">
          <h3 className="font-semibold text-gray-900 mb-2">📦 n8n Workflow JSON</h3>
          <p className="text-sm text-gray-600 mb-3">
            Import this workflow into your n8n instance to get started.
          </p>

          <div className="flex gap-3">
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Copy JSON'}
            </button>

            <button
              onClick={handleDownload}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Download className="w-4 h-4" />
              Download JSON
            </button>
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-lg p-4">
          <h3 className="font-semibold text-gray-900 mb-2">⚙️ Setup Instructions</h3>
          <ol className="text-sm text-gray-700 space-y-2 list-decimal list-inside">
            <li>Install n8n: <code className="bg-white px-2 py-1 rounded text-xs">npm install -g n8n</code></li>
            <li>Start n8n: <code className="bg-white px-2 py-1 rounded text-xs">n8n start</code></li>
            <li>Open n8n in your browser (usually http://localhost:5678)</li>
            <li>Click "Import Workflow" and paste/upload the JSON</li>
            <li>Configure credentials:
              <ul className="ml-6 mt-1 space-y-1">
                <li>• Twitter API credentials (OAuth 2.0)</li>
                <li>• {config.aiProvider.toUpperCase()} API key</li>
                {config.includeImages && <li>• {config.imageProvider} API key</li>}
              </ul>
            </li>
            <li>Activate the workflow</li>
          </ol>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-semibold text-gray-900 mb-2">🔑 Required API Keys</h3>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>• <strong>Twitter API v2:</strong> https://developer.twitter.com</li>
            <li>• <strong>{config.aiProvider.toUpperCase()}:</strong> {
              config.aiProvider === 'openai' ? 'https://platform.openai.com' :
              config.aiProvider === 'anthropic' ? 'https://console.anthropic.com' :
              config.aiProvider === 'google' ? 'https://makersuite.google.com' :
              'Self-hosted'
            }</li>
            {config.includeImages && (
              <li>• <strong>{config.imageProvider}:</strong> {
                config.imageProvider === 'dalle' ? 'OpenAI Platform' :
                config.imageProvider === 'midjourney' ? 'Midjourney API' :
                config.imageProvider === 'stablediffusion' ? 'Stability AI' :
                'Replicate.com'
              }</li>
            )}
          </ul>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-lg p-4">
          <h3 className="font-semibold text-gray-900 mb-2">💡 Pro Tips</h3>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>• Test the workflow in n8n's test mode before activating</li>
            <li>• Monitor Twitter API rate limits to avoid suspension</li>
            <li>• Adjust AI prompts in nodes for better content quality</li>
            <li>• Use n8n's error workflow to handle failures gracefully</li>
            <li>• Enable logging to track performance and engagement</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
