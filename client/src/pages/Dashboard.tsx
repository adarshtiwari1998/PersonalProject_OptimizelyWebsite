import React from 'react';
import { createComponent } from '@lit/react';
import { PersonalizationPanel } from '../components/lit/personalization-panel';
import { ABTestConfig } from '../components/lit/ab-test-config';
import { WorkflowStatus } from '../components/lit/workflow-status';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Users, FileText, CheckCircle } from "lucide-react";

const PersonalizationPanelLit = createComponent({
  tagName: 'personalization-panel',
  elementClass: PersonalizationPanel,
  react: React,
});

const ABTestConfigLit = createComponent({
  tagName: 'ab-test-config',
  elementClass: ABTestConfig,
  react: React,
});

const WorkflowStatusLit = createComponent({
  tagName: 'workflow-status',
  elementClass: WorkflowStatus,
  react: React,
});

//todo: remove mock functionality
const stats = [
  {
    title: "Active Campaigns",
    value: "24",
    icon: TrendingUp,
    change: "+12% from last month",
    color: "text-chart-1"
  },
  {
    title: "Total Audience",
    value: "45.2K",
    icon: Users,
    change: "+18% growth",
    color: "text-chart-2"
  },
  {
    title: "Published Content",
    value: "186",
    icon: FileText,
    change: "32 this week",
    color: "text-chart-3"
  },
  {
    title: "Approval Rate",
    value: "94%",
    icon: CheckCircle,
    change: "Above target",
    color: "text-chart-4"
  }
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">CMP Dashboard</h1>
          <p className="text-muted-foreground">Content Marketing Platform management and analytics</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} data-testid={`card-stat-${index}`}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <PersonalizationPanelLit />
          <ABTestConfigLit testName="Hero CTA Optimization Test" />
        </div>

        <WorkflowStatusLit />
      </div>
    </div>
  );
}
