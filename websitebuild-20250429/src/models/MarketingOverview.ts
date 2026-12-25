// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { MarketingChannelDistribution } from "./MarketingChannelDistribution";
import { MarketingEndedPlan } from "./MarketingEndedPlan";
import { MarketingGenerationDay } from "./MarketingGenerationDay";
import { MarketingDiagnosisSummary } from "./MarketingDiagnosisSummary";


export class MarketingOverview extends $dara.Model {
  channelDistribution?: MarketingChannelDistribution[];
  /**
   * @example
   * 1
   */
  contentGenerationFailedCount?: number;
  /**
   * @example
   * 3
   */
  contentTodoCount?: number;
  /**
   * @example
   * 4
   */
  distributedArticles?: number;
  /**
   * @example
   * 1
   */
  endedPlanCount?: number;
  endedPlans?: MarketingEndedPlan[];
  /**
   * @example
   * 5
   */
  generatedArticleTasks?: number;
  /**
   * @example
   * 2
   */
  generatedImageTasks?: number;
  /**
   * @example
   * 1
   */
  generatedVideoTasks?: number;
  generationTrend?: MarketingGenerationDay[];
  latestSingleDiagnoses?: MarketingDiagnosisSummary[];
  /**
   * @example
   * 2
   */
  pendingDistributionCount?: number;
  /**
   * @example
   * 2
   */
  pendingPlanDrafts?: number;
  /**
   * @example
   * 8
   */
  singleDiagnosisCount?: number;
  /**
   * @example
   * Asia/Shanghai
   */
  timezone?: string;
  /**
   * @example
   * 1
   */
  unknownGeneratedTimeCount?: number;
  /**
   * @example
   * 1
   */
  unknownPublishedTimeCount?: number;
  unreadDiagnoses?: MarketingDiagnosisSummary[];
  /**
   * @example
   * 2
   */
  unreadDiagnosisCount?: number;
  /**
   * @example
   * 1
   */
  websitePublishFailedCount?: number;
  /**
   * @example
   * 1795737600000
   */
  windowEnd?: number;
  /**
   * @example
   * 1795651200000
   */
  windowStart?: number;
  static names(): { [key: string]: string } {
    return {
      channelDistribution: 'ChannelDistribution',
      contentGenerationFailedCount: 'ContentGenerationFailedCount',
      contentTodoCount: 'ContentTodoCount',
      distributedArticles: 'DistributedArticles',
      endedPlanCount: 'EndedPlanCount',
      endedPlans: 'EndedPlans',
      generatedArticleTasks: 'GeneratedArticleTasks',
      generatedImageTasks: 'GeneratedImageTasks',
      generatedVideoTasks: 'GeneratedVideoTasks',
      generationTrend: 'GenerationTrend',
      latestSingleDiagnoses: 'LatestSingleDiagnoses',
      pendingDistributionCount: 'PendingDistributionCount',
      pendingPlanDrafts: 'PendingPlanDrafts',
      singleDiagnosisCount: 'SingleDiagnosisCount',
      timezone: 'Timezone',
      unknownGeneratedTimeCount: 'UnknownGeneratedTimeCount',
      unknownPublishedTimeCount: 'UnknownPublishedTimeCount',
      unreadDiagnoses: 'UnreadDiagnoses',
      unreadDiagnosisCount: 'UnreadDiagnosisCount',
      websitePublishFailedCount: 'WebsitePublishFailedCount',
      windowEnd: 'WindowEnd',
      windowStart: 'WindowStart',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channelDistribution: { 'type': 'array', 'itemType': MarketingChannelDistribution },
      contentGenerationFailedCount: 'number',
      contentTodoCount: 'number',
      distributedArticles: 'number',
      endedPlanCount: 'number',
      endedPlans: { 'type': 'array', 'itemType': MarketingEndedPlan },
      generatedArticleTasks: 'number',
      generatedImageTasks: 'number',
      generatedVideoTasks: 'number',
      generationTrend: { 'type': 'array', 'itemType': MarketingGenerationDay },
      latestSingleDiagnoses: { 'type': 'array', 'itemType': MarketingDiagnosisSummary },
      pendingDistributionCount: 'number',
      pendingPlanDrafts: 'number',
      singleDiagnosisCount: 'number',
      timezone: 'string',
      unknownGeneratedTimeCount: 'number',
      unknownPublishedTimeCount: 'number',
      unreadDiagnoses: { 'type': 'array', 'itemType': MarketingDiagnosisSummary },
      unreadDiagnosisCount: 'number',
      websitePublishFailedCount: 'number',
      windowEnd: 'number',
      windowStart: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.channelDistribution)) {
      $dara.Model.validateArray(this.channelDistribution);
    }
    if(Array.isArray(this.endedPlans)) {
      $dara.Model.validateArray(this.endedPlans);
    }
    if(Array.isArray(this.generationTrend)) {
      $dara.Model.validateArray(this.generationTrend);
    }
    if(Array.isArray(this.latestSingleDiagnoses)) {
      $dara.Model.validateArray(this.latestSingleDiagnoses);
    }
    if(Array.isArray(this.unreadDiagnoses)) {
      $dara.Model.validateArray(this.unreadDiagnoses);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

