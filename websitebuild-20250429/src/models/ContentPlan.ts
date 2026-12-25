// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ContentPlan extends $dara.Model {
  additionalRequirements?: string;
  analysisTaskId?: string;
  configRevision?: number;
  /**
   * @example
   * BOTH
   */
  deliveryMode?: string;
  diagnosisCompletedAt?: number;
  diagnosisTaskId?: string;
  diagnosisType?: string;
  endDate?: string;
  generationTaskId?: string;
  planId?: string;
  projectId?: string;
  publishFrequency?: number;
  reportConfigRevision?: number;
  startDate?: string;
  status?: string;
  summary?: string;
  supersededBy?: string;
  timezone?: string;
  /**
   * @example
   * WS20261126000000000001
   */
  websiteId?: string;
  weekdays?: number[];
  static names(): { [key: string]: string } {
    return {
      additionalRequirements: 'AdditionalRequirements',
      analysisTaskId: 'AnalysisTaskId',
      configRevision: 'ConfigRevision',
      deliveryMode: 'DeliveryMode',
      diagnosisCompletedAt: 'DiagnosisCompletedAt',
      diagnosisTaskId: 'DiagnosisTaskId',
      diagnosisType: 'DiagnosisType',
      endDate: 'EndDate',
      generationTaskId: 'GenerationTaskId',
      planId: 'PlanId',
      projectId: 'ProjectId',
      publishFrequency: 'PublishFrequency',
      reportConfigRevision: 'ReportConfigRevision',
      startDate: 'StartDate',
      status: 'Status',
      summary: 'Summary',
      supersededBy: 'SupersededBy',
      timezone: 'Timezone',
      websiteId: 'WebsiteId',
      weekdays: 'Weekdays',
    };
  }

  static types(): { [key: string]: any } {
    return {
      additionalRequirements: 'string',
      analysisTaskId: 'string',
      configRevision: 'number',
      deliveryMode: 'string',
      diagnosisCompletedAt: 'number',
      diagnosisTaskId: 'string',
      diagnosisType: 'string',
      endDate: 'string',
      generationTaskId: 'string',
      planId: 'string',
      projectId: 'string',
      publishFrequency: 'number',
      reportConfigRevision: 'number',
      startDate: 'string',
      status: 'string',
      summary: 'string',
      supersededBy: 'string',
      timezone: 'string',
      websiteId: 'string',
      weekdays: { 'type': 'array', 'itemType': 'number' },
    };
  }

  validate() {
    if(Array.isArray(this.weekdays)) {
      $dara.Model.validateArray(this.weekdays);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

