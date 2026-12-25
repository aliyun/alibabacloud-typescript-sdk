// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ContentPlanGenerationTaskAnalysisModules extends $dara.Model {
  content?: string;
  keyQuestions?: string[];
  title?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      keyQuestions: 'KeyQuestions',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      keyQuestions: { 'type': 'array', 'itemType': 'string' },
      title: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.keyQuestions)) {
      $dara.Model.validateArray(this.keyQuestions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ContentPlanGenerationTaskAnalysis extends $dara.Model {
  modules?: ContentPlanGenerationTaskAnalysisModules[];
  referenceWritingNotes?: string[];
  summary?: string;
  static names(): { [key: string]: string } {
    return {
      modules: 'Modules',
      referenceWritingNotes: 'ReferenceWritingNotes',
      summary: 'Summary',
    };
  }

  static types(): { [key: string]: any } {
    return {
      modules: { 'type': 'array', 'itemType': ContentPlanGenerationTaskAnalysisModules },
      referenceWritingNotes: { 'type': 'array', 'itemType': 'string' },
      summary: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.modules)) {
      $dara.Model.validateArray(this.modules);
    }
    if(Array.isArray(this.referenceWritingNotes)) {
      $dara.Model.validateArray(this.referenceWritingNotes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ContentPlanGenerationTask extends $dara.Model {
  analysis?: ContentPlanGenerationTaskAnalysis;
  analysisTaskId?: string;
  configRevision?: number;
  diagnosisTaskId?: string;
  errorCode?: string;
  errorMessage?: string;
  planId?: string;
  progress?: number;
  projectId?: string;
  reportConfigRevision?: number;
  staleConfig?: boolean;
  status?: string;
  submittedAt?: number;
  taskId?: string;
  taskType?: string;
  updatedAt?: number;
  static names(): { [key: string]: string } {
    return {
      analysis: 'Analysis',
      analysisTaskId: 'AnalysisTaskId',
      configRevision: 'ConfigRevision',
      diagnosisTaskId: 'DiagnosisTaskId',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      planId: 'PlanId',
      progress: 'Progress',
      projectId: 'ProjectId',
      reportConfigRevision: 'ReportConfigRevision',
      staleConfig: 'StaleConfig',
      status: 'Status',
      submittedAt: 'SubmittedAt',
      taskId: 'TaskId',
      taskType: 'TaskType',
      updatedAt: 'UpdatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analysis: ContentPlanGenerationTaskAnalysis,
      analysisTaskId: 'string',
      configRevision: 'number',
      diagnosisTaskId: 'string',
      errorCode: 'string',
      errorMessage: 'string',
      planId: 'string',
      progress: 'number',
      projectId: 'string',
      reportConfigRevision: 'number',
      staleConfig: 'boolean',
      status: 'string',
      submittedAt: 'number',
      taskId: 'string',
      taskType: 'string',
      updatedAt: 'number',
    };
  }

  validate() {
    if(this.analysis && typeof (this.analysis as any).validate === 'function') {
      (this.analysis as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

