'use client'

import { useState } from 'react'
import WorkflowForm from './components/WorkflowForm'
import WorkflowVisualization from './components/WorkflowVisualization'
import WorkflowExport from './components/WorkflowExport'

export default function Home() {
  const [workflowConfig, setWorkflowConfig] = useState<any>(null)

  const handleFormSubmit = (config: any) => {
    setWorkflowConfig(config)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            🤖 n8n Twitter AI Workflow
          </h1>
          <p className="text-xl text-gray-600">
            Automated AI-powered Twitter posting, engagement & DM automation
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <WorkflowForm onSubmit={handleFormSubmit} />
          </div>

          <div className="space-y-6">
            {workflowConfig && (
              <>
                <WorkflowVisualization config={workflowConfig} />
                <WorkflowExport config={workflowConfig} />
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
