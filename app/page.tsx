"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, XAxis, YAxis, Legend } from "recharts"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  ArrowLeft,
  Target,
  CheckCircle2,
  AlertCircle,
  FileText,
  DollarSign,
  Zap,
  TrendingUp,
  Calculator,
} from "lucide-react"

interface ProgramData {
  id: number
  department: string
  sector: string
  subSector: string
  mainProgram: string
  subProgram: string
  sci: string
  sciType: "I" | "D" // Indicator or Data
  sdg: string
  sdgType: "Direct" | "Indirect"
  pillar: string
  iso: string
  isoType: "I" | "D" | "N/A" // Indicator, Data, or N/A
  evaluationScore: number // 0-5 scale
  criteria: {
    design: number
    research: number
    concurrence: number
    declaration: number
  }
  evaluationTools?: {
    input: number
    amount: number
    technologyStandard: number
    complexEvaluation: number
    costBenefit: number
  }
}

const departments = [
  {name: "kritika deparmetn"},
  { name: "Urban Development" },
  { name: "Disaster Management" },
  { name: "Emergency Services" },
  { name: "Environmental Services" },
  { name: "Cultural Heritage" },
];

const programsData: ProgramData[] = [
  {
    id: 1,
    department: "Urban Development",
    sector: "Infrastructure Safety",
    subSector: "Fire Safety",
    mainProgram: "Fire Safety Enhancement",
    subProgram: "Fire Extinguisher Refilling",
    sci: "22113",
    sciType: "I",
    sdg: "Goal 11 / Target 11.5 / Indicator 11.5.2",
    sdgType: "Direct",
    pillar: "N/A",
    iso: "N/A",
    isoType: "N/A",
    evaluationScore: 4,
    criteria: { design: 4, research: 3, concurrence: 5, declaration: 4 },
    // Added evaluation tools data
    evaluationTools: { input: 4, amount: 4, technologyStandard: 3, complexEvaluation: 4, costBenefit: 4 },
  },
  {
    id: 2,
    department: "Urban Development",
    sector: "Infrastructure Safety",
    subSector: "Fire Safety",
    mainProgram: "Fire Safety Enhancement",
    subProgram: "Dry Riser Pipe Installation",
    sci: "22291",
    sciType: "D",
    sdg: "Goal 11 / Target 11.5 / Indicator 11.5.2",
    sdgType: "Direct",
    pillar: "N/A",
    iso: "N/A",
    isoType: "N/A",
    evaluationScore: 5,
    criteria: { design: 5, research: 4, concurrence: 5, declaration: 5 },
    // Added evaluation tools data
    evaluationTools: { input: 5, amount: 5, technologyStandard: 4, complexEvaluation: 5, costBenefit: 5 },
  },
  {
    id: 3,
    department: "Disaster Management",
    sector: "Early Warning",
    subSector: "Alert Systems",
    mainProgram: "Community Alert Program",
    subProgram: "Early Warning System Implementation",
    sci: "22522",
    sciType: "I",
    sdg: "Goal 11 / Target 11.5 / Indicator 11.5.1",
    sdgType: "Direct",
    pillar: "Pillar No. 2 / Component No.7",
    iso: "N/A",
    isoType: "N/A",
    evaluationScore: 5,
    criteria: { design: 5, research: 5, concurrence: 4, declaration: 5 },
    // Added evaluation tools data
    evaluationTools: { input: 5, amount: 5, technologyStandard: 5, complexEvaluation: 5, costBenefit: 4 },
  },
  {
    id: 4,
    department: "Emergency Services",
    sector: "Capacity Building",
    subSector: "Training Programs",
    mainProgram: "Emergency Response Training",
    subProgram: "Search and Rescue (SR) Training",
    sci: "31121",
    sciType: "I",
    sdg: "Goal 11 / Target 11.5 / Indicator 11.5.1",
    sdgType: "Indirect",
    pillar: "N/A",
    iso: "N/A",
    isoType: "N/A",
    evaluationScore: 4,
    criteria: { design: 4, research: 4, concurrence: 4, declaration: 3 },
    // Added evaluation tools data
    evaluationTools: { input: 4, amount: 3, technologyStandard: 4, complexEvaluation: 4, costBenefit: 3 },
  },
  {
    id: 5,
    department: "Emergency Services",
    sector: "Equipment Procurement",
    subSector: "Emergency Supplies",
    mainProgram: "Emergency Readiness",
    subProgram: "Emergency Response Equipment",
    sci: "31122",
    sciType: "D",
    sdg: "Goal 11 / Target 11.5 / Indicator 11.5.2",
    sdgType: "Direct",
    pillar: "Pillar No. 3 / Component No.10",
    iso: "N/A",
    isoType: "N/A",
    evaluationScore: 5,
    criteria: { design: 5, research: 3, concurrence: 5, declaration: 4 },
    // Added evaluation tools data
    evaluationTools: { input: 5, amount: 5, technologyStandard: 3, complexEvaluation: 4, costBenefit: 5 },
  },
  {
    id: 6,
    department: "Urban Development",
    sector: "Water Infrastructure",
    subSector: "Fire Hydrants",
    mainProgram: "Water Supply for Fire Safety",
    subProgram: "Fire Hydrant Installation",
    sci: "31122",
    sciType: "I",
    sdg: "Goal 11 / Target 11.c / Indicator 11.c.1",
    sdgType: "Indirect",
    pillar: "N/A",
    iso: "N/A",
    isoType: "N/A",
    evaluationScore: 3,
    criteria: { design: 3, research: 3, concurrence: 4, declaration: 3 },
    // Added evaluation tools data
    evaluationTools: { input: 3, amount: 3, technologyStandard: 3, complexEvaluation: 3, costBenefit: 2 },
  },
  {
    id: 7,
    department: "Disaster Management",
    sector: "Risk Reduction",
    subSector: "Community Programs",
    mainProgram: "DRR Capacity Enhancement",
    subProgram: "Disaster Risk Reduction Training",
    sci: "22512",
    sciType: "I",
    sdg: "Goal 11 / Target 11.b / Indicator 11.b.1",
    sdgType: "Direct",
    pillar: "Pillar No. 4 / Component No.3",
    iso: "10.4",
    isoType: "I",
    evaluationScore: 5,
    criteria: { design: 5, research: 5, concurrence: 5, declaration: 5 },
    // Added evaluation tools data
    evaluationTools: { input: 5, amount: 4, technologyStandard: 5, complexEvaluation: 5, costBenefit: 5 },
  },
  {
    id: 8,
    department: "Environmental Services",
    sector: "Waste Management",
    subSector: "Municipal Waste",
    mainProgram: "Clean City Initiative",
    subProgram: "Municipal Waste Management",
    sci: "22413",
    sciType: "D",
    sdg: "Goal 11 / Target 11.6 / Indicator 11.6.1",
    sdgType: "Direct",
    pillar: "Pillar No. 3 / Component No.3",
    iso: "N/A",
    isoType: "N/A",
    evaluationScore: 4,
    criteria: { design: 4, research: 4, concurrence: 4, declaration: 4 },
    // Added evaluation tools data
    evaluationTools: { input: 4, amount: 4, technologyStandard: 4, complexEvaluation: 4, costBenefit: 4 },
  },
  {
    id: 9,
    department: "Cultural Heritage",
    sector: "Heritage Conservation",
    subSector: "Historic Sites",
    mainProgram: "Heritage Resilience",
    subProgram: "Heritage Protection Program",
    sci: "22711",
    sciType: "I",
    sdg: "Goal 11 / Target 11.4 / Indicator 11.4.1",
    sdgType: "Indirect",
    pillar: "N/A",
    iso: "N/A",
    isoType: "N/A",
    evaluationScore: 3,
    criteria: { design: 3, research: 4, concurrence: 3, declaration: 3 },
    // Added evaluation tools data
    evaluationTools: { input: 3, amount: 3, technologyStandard: 3, complexEvaluation: 3, costBenefit: 3 },
  },
  {
    id: 10,
    department: "Disaster Management",
    sector: "Community Resilience",
    subSector: "Resilience Building",
    mainProgram: "Community Preparedness",
    subProgram: "Community Resilience Building",
    sci: "22522",
    sciType: "I",
    sdg: "Goal 11 / Target 11.b / Indicator 11.b.2",
    sdgType: "Direct",
    pillar: "Pillar No. 2 / Component No.7",
    iso: "N/A",
    isoType: "N/A",
    evaluationScore: 4,
    criteria: { design: 4, research: 4, concurrence: 5, declaration: 4 },
    // Added evaluation tools data
    evaluationTools: { input: 4, amount: 4, technologyStandard: 4, complexEvaluation: 4, costBenefit: 4 },
  },
]

interface AlignmentAnalysis {
  sdgAlignment: {
    goal: string
    target: string
    indicator: string
    mappingType: "Direct" | "Indirect"
    percentage: number
  }[]
  sciAlignment: {
    code: string
    category: string
    type: "I" | "D"
    directMatch: boolean
    percentage: number
  }
  isoAlignment: {
    standard: string
    type: "I" | "D" | "N/A"
    directMatch: boolean
    percentage: number
  }
  pillarAlignment: {
    pillar: string
    component: string
    directMatch: boolean
    percentage: number
  }
  evaluationScore: number
  criteria: {
    design: number
    research: number
    concurrence: number
    declaration: number
  }
  evaluationTools?: {
    input: number
    amount: number
    technologyStandard: number
    complexEvaluation: number
    costBenefit: number
  }
  overallAlignment: number
}

function analyzeProgram(program: ProgramData): AlignmentAnalysis {
  const sdgParts = program.sdg.split("/").map((s) => s.trim())
  const goal = sdgParts[0] || "N/A"
  const target = sdgParts[1] || "N/A"
  const indicator = sdgParts[2] || "N/A"

  const relatedPrograms = programsData.filter((p) => p.sdg.includes(goal.replace("Goal ", "")))
  const sdgPercentage =
    program.sdgType === "Direct"
      ? Math.min(100, (relatedPrograms.length / programsData.length) * 100 + 75)
      : Math.min(100, (relatedPrograms.length / programsData.length) * 100 + 45)

  const sameScI = programsData.filter((p) => p.sci === program.sci)
  const sciPercentage =
    program.sci !== "N/A"
      ? Math.min(100, (sameScI.length / programsData.length) * 100 + (program.sciType === "I" ? 75 : 65))
      : 0

  const isoPercentage = program.iso !== "N/A" ? (program.isoType === "I" ? 90 : 75) : 25

  const pillarPercentage = program.pillar !== "N/A" ? 85 : 35

  const evaluationWeight = (program.evaluationScore / 5) * 15

  const overallAlignment =
    sdgPercentage * 0.35 + sciPercentage * 0.25 + isoPercentage * 0.15 + pillarPercentage * 0.15 + evaluationWeight

  return {
    sdgAlignment: [
      {
        goal,
        target,
        indicator,
        mappingType: program.sdgType,
        percentage: Math.round(sdgPercentage),
      },
    ],
    sciAlignment: {
      code: program.sci,
      category: getSCICategoryName(program.sci),
      type: program.sciType,
      directMatch: program.sci !== "N/A",
      percentage: Math.round(sciPercentage),
    },
    isoAlignment: {
      standard: program.iso !== "N/A" ? `ISO 37120: ${program.iso}` : "No direct ISO mapping",
      type: program.isoType,
      directMatch: program.iso !== "N/A",
      percentage: Math.round(isoPercentage),
    },
    pillarAlignment: {
      pillar: program.pillar,
      component: program.pillar !== "N/A" ? "Mapped" : "No mapping",
      directMatch: program.pillar !== "N/A",
      percentage: Math.round(pillarPercentage),
    },
    evaluationScore: program.evaluationScore,
    criteria: program.criteria,
    // Pass evaluationTools to the analysis result
    evaluationTools: program.evaluationTools,
    overallAlignment: Math.round(overallAlignment),
  }
}

function getSCICategoryName(sci: string): string {
  const categories: { [key: string]: string } = {
    "21135": "Urban Planning & Development",
    "22113": "Fire Safety Services",
    "22291": "Fire Prevention Infrastructure",
    "22419": "Emergency Response",
    "22512": "Capacity Building",
    "22522": "Early Warning Systems",
    "22711": "Cultural Heritage",
    "22413": "Waste Management",
    "31121": "Search & Rescue",
    "31122": "Emergency Equipment",
    "31159": "Resilient Infrastructure",
    "31156": "Sustainable Construction",
  }
  return categories[sci] || "Other Services"
}

function getEvaluationLabel(score: number): { label: string; color: string } {
  const labels = [
    { label: "No Contribution", color: "text-slate-500" },
    { label: "Very Low", color: "text-red-600" },
    { label: "Low", color: "text-orange-600" },
    { label: "Medium", color: "text-amber-600" },
    { label: "High", color: "text-lime-600" },
    { label: "Very High", color: "text-emerald-600" },
  ]
  return labels[score] || labels[0]
}

const sciData = [
  { code: "22113", count: 1 },
  { code: "22291", count: 1 },
  { code: "22522", count: 2 },
  { code: "31121", count: 1 },
  { code: "31122", count: 2 },
  { code: "22413", count: 1 },
  { code: "22711", count: 1 },
]

export default function DRRDashboard() {
  const [selectedProgram, setSelectedProgram] = useState<ProgramData | null>(null)
  const [analysis, setAnalysis] = useState<AlignmentAnalysis | null>(null)

  const handleProgramClick = (program: ProgramData) => {
    setSelectedProgram(program)
    setAnalysis(analyzeProgram(program))
  }

  const handleBack = () => {
    setSelectedProgram(null)
    setAnalysis(null)
  }

  const sdgData = [
    { name: "Target 11.5", value: 4, color: "#10b981" },
    { name: "Target 11.b", value: 2, color: "#3b82f6" },
    { name: "Target 11.6", value: 1, color: "#f59e0b" },
    { name: "Target 11.c", value: 1, color: "#8b5cf6" },
    { name: "Target 11.4", value: 1, color: "#ec4899" },
  ]

  const pillarData = [
    { name: "Pillar 2", value: 2, color: "#06b6d4" },
    { name: "Pillar 3", value: 2, color: "#f97316" },
    { name: "Pillar 4", value: 1, color: "#a855f7" },
    { name: "N/A", value: 5, color: "#64748b" },
  ]

  if (selectedProgram && analysis) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6 md:p-10">
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="flex items-center gap-4">
            <Button variant="outline" onClick={handleBack} className="gap-2 bg-white">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
          </div>

          <div className="space-y-2">
            <h1 className="text-balance text-4xl font-bold text-slate-900">{selectedProgram.subProgram}</h1>
            <p className="text-pretty text-lg text-slate-600">
              Detailed alignment analysis with international standards and frameworks
            </p>
          </div>

          <Card className="border-2 border-indigo-200 bg-gradient-to-br from-indigo-50 to-indigo-100/50 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-indigo-900">
                <Target className="h-6 w-6" />
                Overall Alignment Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-6xl font-bold text-indigo-900">{analysis.overallAlignment}%</div>
                  <p className="mt-2 text-slate-600">
                    Comprehensive alignment across SDG, SCI, ISO, and Framework Pillars
                  </p>
                </div>
                <div className="h-32 w-32">
                  <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#e0e7ff" strokeWidth="12" />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#6366f1"
                      strokeWidth="12"
                      strokeDasharray={`${analysis.overallAlignment * 2.51} 251`}
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </CardContent>
          </Card>

          {analysis.evaluationTools && (
            <Card className="border-violet-200 bg-white/80 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-900">
                  <Calculator className="h-5 w-5 text-violet-600" />
                  Evaluation Regime / Tools Assessment
                </CardTitle>
                <CardDescription>
                  Multi-dimensional project evaluation using 5 standardized assessment tools
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <FileText className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-semibold text-slate-900">Input</p>
                        <p className="text-xs text-slate-500">Basic resources used</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1">
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-600"
                            style={{ width: `${(analysis.evaluationTools.input / 5) * 100}%` }}
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-2xl font-bold text-blue-600">{analysis.evaluationTools.input}</span>
                        <span className="text-xs text-slate-500">/5</span>
                      </div>
                    </div>
                    <p className={`text-sm font-medium ${getEvaluationLabel(analysis.evaluationTools.input).color}`}>
                      {getEvaluationLabel(analysis.evaluationTools.input).label}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-emerald-600" />
                      <div>
                        <p className="font-semibold text-slate-900">Amount</p>
                        <p className="text-xs text-slate-500">Budget allocation</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1">
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600"
                            style={{ width: `${(analysis.evaluationTools.amount / 5) * 100}%` }}
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-2xl font-bold text-emerald-600">{analysis.evaluationTools.amount}</span>
                        <span className="text-xs text-slate-500">/5</span>
                      </div>
                    </div>
                    <p className={`text-sm font-medium ${getEvaluationLabel(analysis.evaluationTools.amount).color}`}>
                      {getEvaluationLabel(analysis.evaluationTools.amount).label}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-amber-600" />
                      <div>
                        <p className="font-semibold text-slate-900">Technology Standard</p>
                        <p className="text-xs text-slate-500">Standards & technology use</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1">
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-600"
                            style={{ width: `${(analysis.evaluationTools.technologyStandard / 5) * 100}%` }}
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-2xl font-bold text-amber-600">
                          {analysis.evaluationTools.technologyStandard}
                        </span>
                        <span className="text-xs text-slate-500">/5</span>
                      </div>
                    </div>
                    <p
                      className={`text-sm font-medium ${getEvaluationLabel(analysis.evaluationTools.technologyStandard).color}`}
                    >
                      {getEvaluationLabel(analysis.evaluationTools.technologyStandard).label}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-purple-600" />
                      <div>
                        <p className="font-semibold text-slate-900">Complex Evaluation</p>
                        <p className="text-xs text-slate-500">Advanced assessment</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1">
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-purple-500 to-purple-600"
                            style={{ width: `${(analysis.evaluationTools.complexEvaluation / 5) * 100}%` }}
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-2xl font-bold text-purple-600">
                          {analysis.evaluationTools.complexEvaluation}
                        </span>
                        <span className="text-xs text-slate-500">/5</span>
                      </div>
                    </div>
                    <p
                      className={`text-sm font-medium ${getEvaluationLabel(analysis.evaluationTools.complexEvaluation).color}`}
                    >
                      {getEvaluationLabel(analysis.evaluationTools.complexEvaluation).label}
                    </p>
                  </div>

                  <div className="space-y-3 md:col-span-2 lg:col-span-1">
                    <div className="flex items-center gap-2">
                      <Calculator className="h-5 w-5 text-rose-600" />
                      <div>
                        <p className="font-semibold text-slate-900">Cost-Benefit</p>
                        <p className="text-xs text-slate-500">Economic efficiency</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1">
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-rose-500 to-rose-600"
                            style={{ width: `${(analysis.evaluationTools.costBenefit / 5) * 100}%` }}
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-2xl font-bold text-rose-600">{analysis.evaluationTools.costBenefit}</span>
                        <span className="text-xs text-slate-500">/5</span>
                      </div>
                    </div>
                    <p
                      className={`text-sm font-medium ${getEvaluationLabel(analysis.evaluationTools.costBenefit).color}`}
                    >
                      {getEvaluationLabel(analysis.evaluationTools.costBenefit).label}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <Card className="border-emerald-200 bg-white/80 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-slate-900">
                <Target className="h-5 w-5 text-emerald-600" />
                SDG (Sustainable Development Goals) Alignment
              </CardTitle>
              <CardDescription>Mapping to United Nations SDG 11 Framework</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {analysis.sdgAlignment.map((sdg, idx) => (
                <div key={idx} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        {sdg.mappingType === "Direct" ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                        ) : (
                          <AlertCircle className="h-5 w-5 text-amber-600" />
                        )}
                        <span className="font-semibold text-slate-900">
                          {sdg.mappingType === "Direct" ? "Direct" : "Indirect"} Mapping
                        </span>
                        <Badge variant={sdg.mappingType === "Direct" ? "default" : "secondary"}>
                          {sdg.mappingType}
                        </Badge>
                      </div>
                      <div className="ml-7 space-y-1 text-sm">
                        <p className="text-slate-700">
                          <span className="font-medium">Goal:</span> {sdg.goal}
                        </p>
                        <p className="text-slate-700">
                          <span className="font-medium">Target:</span> {sdg.target}
                        </p>
                        <p className="text-slate-700">
                          <span className="font-medium">Indicator:</span> {sdg.indicator}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-emerald-600">{sdg.percentage}%</div>
                      <p className="text-xs text-slate-500">Alignment</p>
                    </div>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 transition-all"
                      style={{ width: `${sdg.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-blue-200 bg-white/80 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-slate-900">
                <Target className="h-5 w-5 text-blue-600" />
                SCI (Service Category Identifier) Alignment
              </CardTitle>
              <CardDescription>Service classification and category mapping</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      {analysis.sciAlignment.directMatch ? (
                        <CheckCircle2 className="h-5 w-5 text-blue-600" />
                      ) : (
                        <AlertCircle className="h-5 w-5 text-amber-600" />
                      )}
                      <span className="font-semibold text-slate-900">
                        {analysis.sciAlignment.type === "I" ? "Indicator (I)" : "Data (D)"}
                      </span>
                      <Badge variant={analysis.sciAlignment.type === "I" ? "default" : "secondary"}>
                        {analysis.sciAlignment.type}
                      </Badge>
                    </div>
                    <div className="ml-7 space-y-1 text-sm">
                      <p className="text-slate-700">
                        <span className="font-medium">SCI Code:</span> {analysis.sciAlignment.code}
                      </p>
                      <p className="text-slate-700">
                        <span className="font-medium">Category:</span> {analysis.sciAlignment.category}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-blue-600">{analysis.sciAlignment.percentage}%</div>
                    <p className="text-xs text-slate-500">Alignment</p>
                  </div>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all"
                    style={{ width: `${analysis.sciAlignment.percentage}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="border-amber-200 bg-white/80 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-900">
                  <Target className="h-5 w-5 text-amber-600" />
                  ISO 37120 Alignment
                </CardTitle>
                <CardDescription>City Indicator Standards</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        {analysis.isoAlignment.directMatch ? (
                          <CheckCircle2 className="h-5 w-5 text-amber-600" />
                        ) : (
                          <AlertCircle className="h-5 w-5 text-amber-600" />
                        )}
                        <span className="font-semibold text-slate-900">
                          {analysis.isoAlignment.type === "I"
                            ? "Indicator (I)"
                            : analysis.isoAlignment.type === "D"
                              ? "Data (D)"
                              : "N/A"}
                        </span>
                        {analysis.isoAlignment.type !== "N/A" && (
                          <Badge variant={analysis.isoAlignment.type === "I" ? "default" : "secondary"}>
                            {analysis.isoAlignment.type}
                          </Badge>
                        )}
                      </div>
                      <div className="ml-7 text-sm">
                        <p className="text-slate-700">
                          <span className="font-medium">Standard:</span> {analysis.isoAlignment.standard}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-amber-600">{analysis.isoAlignment.percentage}%</div>
                      <p className="text-xs text-slate-500">Alignment</p>
                    </div>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-600 transition-all"
                      style={{ width: `${analysis.isoAlignment.percentage}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-purple-200 bg-white/80 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-900">
                  <Target className="h-5 w-5 text-purple-600" />
                  Framework Pillar Alignment
                </CardTitle>
                <CardDescription>DRR Framework Mapping</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        {analysis.pillarAlignment.directMatch ? (
                          <CheckCircle2 className="h-5 w-5 text-purple-600" />
                        ) : (
                          <AlertCircle className="h-5 w-5 text-amber-600" />
                        )}
                        <span className="font-semibold text-slate-900">
                          {analysis.pillarAlignment.directMatch ? "Mapped" : "No Mapping"}
                        </span>
                        {analysis.pillarAlignment.directMatch && <Badge variant="default">Active</Badge>}
                      </div>
                      <div className="ml-7 text-sm">
                        <p className="text-slate-700">
                          <span className="font-medium">Pillar:</span> {analysis.pillarAlignment.pillar}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-purple-600">{analysis.pillarAlignment.percentage}%</div>
                      <p className="text-xs text-slate-500">Alignment</p>
                    </div>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-purple-500 to-purple-600 transition-all"
                      style={{ width: `${analysis.pillarAlignment.percentage}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-slate-200 bg-white/80 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-slate-900">
                <FileText className="h-5 w-5 text-slate-700" />
                Key Evaluation Criteria (0-5 Scale)
              </CardTitle>
              <CardDescription>Quality assessment across four critical dimensions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-slate-900">Design</p>
                      <p className="text-xs text-slate-500">Quality and clarity of project design</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-2xl font-bold text-slate-700">{analysis.criteria.design}</span>
                      <span className="text-xs text-slate-500">/5</span>
                    </div>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-cyan-600"
                      style={{ width: `${(analysis.criteria.design / 5) * 100}%` }}
                    />
                  </div>
                  <p className={`text-sm font-medium ${getEvaluationLabel(analysis.criteria.design).color}`}>
                    {getEvaluationLabel(analysis.criteria.design).label}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-slate-900">Research</p>
                      <p className="text-xs text-slate-500">Research-based justification</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-2xl font-bold text-slate-700">{analysis.criteria.research}</span>
                      <span className="text-xs text-slate-500">/5</span>
                    </div>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-teal-500 to-teal-600"
                      style={{ width: `${(analysis.criteria.research / 5) * 100}%` }}
                    />
                  </div>
                  <p className={`text-sm font-medium ${getEvaluationLabel(analysis.criteria.research).color}`}>
                    {getEvaluationLabel(analysis.criteria.research).label}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-slate-900">Concurrence</p>
                      <p className="text-xs text-slate-500">Approval and alignment with policy</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-2xl font-bold text-slate-700">{analysis.criteria.concurrence}</span>
                      <span className="text-xs text-slate-500">/5</span>
                    </div>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-500 to-sky-600"
                      style={{ width: `${(analysis.criteria.concurrence / 5) * 100}%` }}
                    />
                  </div>
                  <p className={`text-sm font-medium ${getEvaluationLabel(analysis.criteria.concurrence).color}`}>
                    {getEvaluationLabel(analysis.criteria.concurrence).label}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-slate-900">Declaration</p>
                      <p className="text-xs text-slate-500">Official declaration or validation</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-2xl font-bold text-slate-700">{analysis.criteria.declaration}</span>
                      <span className="text-xs text-slate-500">/5</span>
                    </div>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-indigo-600"
                      style={{ width: `${(analysis.criteria.declaration / 5) * 100}%` }}
                    />
                  </div>
                  <p className={`text-sm font-medium ${getEvaluationLabel(analysis.criteria.declaration).color}`}>
                    {getEvaluationLabel(analysis.criteria.declaration).label}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white/80 shadow-sm">
            <CardHeader>
              <CardTitle className="text-slate-900">Project Hierarchy</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between border-b border-slate-100 py-2">
                  <span className="font-medium text-slate-600">Department:</span>
                  <span className="text-slate-900">{selectedProgram.department}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 py-2">
                  <span className="font-medium text-slate-600">Sector:</span>
                  <span className="text-slate-900">{selectedProgram.sector}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 py-2">
                  <span className="font-medium text-slate-600">Sub-Sector:</span>
                  <span className="text-slate-900">{selectedProgram.subSector}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 py-2">
                  <span className="font-medium text-slate-600">Main Program:</span>
                  <span className="text-slate-900">{selectedProgram.mainProgram}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="font-medium text-slate-600">Sub Program / Project:</span>
                  <span className="text-slate-900">{selectedProgram.subProgram}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6 md:p-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="space-y-2">
          <h1 className="text-balance text-4xl font-bold text-slate-900 md:text-5xl">Decision Support System</h1>
          <div className="flex w-full justify-end">
            <select className="w-[300px]  px-4 py-2 text-[15px] bg-[gray-300] border border-gray-300 rounded-md 0">
              {departments.map((dept, index) => (
                <option key={index}>{dept.name}</option>
              ))}
            </select>
          </div>

          <p className="text-pretty text-lg text-slate-600">
            Disaster Risk Reduction Mapping with SDG, ISO 37120, and SCI Framework Analysis
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="border-emerald-200 bg-gradient-to-br from-emerald-50 to-emerald-100/50 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-emerald-900">Total Programs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-emerald-900">{programsData.length}</div>
              <p className="mt-1 text-xs text-emerald-700">Active projects in portfolio</p>
            </CardContent>
          </Card>

          <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-blue-100/50 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-blue-900">SDG Targets</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-900">{sdgData.length}</div>
              <p className="mt-1 text-xs text-blue-700">Sustainable Development Goals</p>
            </CardContent>
          </Card>

          <Card className="border-amber-200 bg-gradient-to-br from-amber-50 to-amber-100/50 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-amber-900">SCI Codes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-amber-900">{sciData.length}</div>
              <p className="mt-1 text-xs text-amber-700">Service Category Identifiers</p>
            </CardContent>
          </Card>

          <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-purple-100/50 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-purple-900">Framework Pillars</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-900">
                {pillarData.filter((p) => p.name !== "N/A").length}
              </div>
              <p className="mt-1 text-xs text-purple-700">Active pillars mapped</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="border-slate-200 bg-white/80 shadow-sm">
            <CardHeader>
              <CardTitle className="text-slate-900">SDG Target Distribution</CardTitle>
              <CardDescription>Distribution of programs across SDG 11 targets</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  value: {
                    label: "Programs",
                    color: "hsl(var(--chart-1))",
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={sdgData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(entry) =>
                        `${entry.name}\n${entry.value} (${((entry.value / programsData.length) * 100).toFixed(1)}%)`
                      }
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {sdgData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white/80 shadow-sm">
            <CardHeader>
              <CardTitle className="text-slate-900">Framework Pillar Distribution</CardTitle>
              <CardDescription>Programs mapped to DRR framework pillars</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  value: {
                    label: "Programs",
                    color: "hsl(var(--chart-2))",
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pillarData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(entry) =>
                        `${entry.name}\n${entry.value} (${((entry.value / programsData.length) * 100).toFixed(1)}%)`
                      }
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {pillarData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        <Card className="border-slate-200 bg-white/80 shadow-sm">
          <CardHeader>
            <CardTitle className="text-slate-900">SCI Code Frequency</CardTitle>
            <CardDescription>Number of programs per Service Category Identifier</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                count: {
                  label: "Programs",
                  color: "hsl(var(--chart-1))",
                },
              }}
              className="h-[350px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sciData}>
                  <XAxis dataKey="code" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                    {sciData.map((entry, index) => {
                      const colors = ["#10b981", "#3b82f6", "#f59e0b", "#8b5cf6", "#ec4899", "#06b6d4", "#f97316"]
                      return <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    })}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-white/80 shadow-sm">
          <CardHeader>
            <CardTitle className="text-slate-900">Program Details</CardTitle>
            <CardDescription>Click on any program to view detailed alignment analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50">
                    {/* <TableHead className="font-semibold">Department</TableHead> */}
                    <TableHead className="font-semibold">Sector</TableHead>
                    <TableHead className="font-semibold">Sub Program</TableHead>
                    <TableHead className="font-semibold">SCI</TableHead>
                    <TableHead className="font-semibold">SDG</TableHead>
                    <TableHead className="font-semibold">ISO</TableHead>
                    <TableHead className="text-center font-semibold">Eval Score</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {programsData.map((program) => (
                    <TableRow
                      key={program.id}
                      className="cursor-pointer transition-colors hover:bg-blue-50"
                      onClick={() => handleProgramClick(program)}
                    >
                      {/* <TableCell className="font-medium">{program.department}</TableCell> */}
                      <TableCell>{program.sector}</TableCell>
                      <TableCell>{program.subProgram}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Badge variant={program.sciType === "I" ? "default" : "secondary"}>{program.sciType}</Badge>
                          <span className="text-sm">{program.sci}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={program.sdgType === "Direct" ? "default" : "secondary"}>
                          {program.sdgType}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {program.iso !== "N/A" ? (
                          <Badge variant={program.isoType === "I" ? "default" : "secondary"}>{program.isoType}</Badge>
                        ) : (
                          <span className="text-xs text-slate-400">N/A</span>
                        )}
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-1">
                          <span className="text-lg font-bold text-slate-900">{program.evaluationScore}</span>
                          <span className="text-xs text-slate-500">/5</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
