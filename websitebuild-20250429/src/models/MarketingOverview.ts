// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { MarketingChannelDistribution } from "./MarketingChannelDistribution";
import { MarketingEndedPlan } from "./MarketingEndedPlan";
import { MarketingGenerationDay } from "./MarketingGenerationDay";
import { MarketingDiagnosisSummary } from "./MarketingDiagnosisSummary";


export class MarketingOverview extends $dara.Model {
  /**
   * @remarks
   * The number of articles distributed, aggregated by channel.
   */
  channelDistribution?: MarketingChannelDistribution[];
  /**
   * @remarks
   * The number of items for which content generation failed.
   * 
   * @example
   * 1
   */
  contentGenerationFailedCount?: number;
  /**
   * @remarks
   * The number of content to-do items.
   * 
   * @example
   * 3
   */
  contentTodoCount?: number;
  /**
   * @remarks
   * The number of distributed articles.
   * 
   * @example
   * 4
   */
  distributedArticles?: number;
  /**
   * @remarks
   * The number of ended creation plans.
   * 
   * @example
   * 1
   */
  endedPlanCount?: number;
  /**
   * @remarks
   * The list of ended creation plans.
   */
  endedPlans?: MarketingEndedPlan[];
  /**
   * @remarks
   * The number of tasks for which articles have been generated.
   * 
   * @example
   * 5
   */
  generatedArticleTasks?: number;
  /**
   * @remarks
   * The number of tasks for which images have been generated.
   * 
   * @example
   * 2
   */
  generatedImageTasks?: number;
  /**
   * @remarks
   * The number of tasks for which videos have been generated.
   * 
   * @example
   * 1
   */
  generatedVideoTasks?: number;
  /**
   * @remarks
   * The daily content generation trend.
   */
  generationTrend?: MarketingGenerationDay[];
  /**
   * @remarks
   * The list of recently completed single diagnoses.
   */
  latestSingleDiagnoses?: MarketingDiagnosisSummary[];
  /**
   * @remarks
   * The number of items pending distribution.
   * 
   * @example
   * 2
   */
  pendingDistributionCount?: number;
  /**
   * @remarks
   * The number of pending plan drafts.
   * 
   * @example
   * 2
   */
  pendingPlanDrafts?: number;
  /**
   * @remarks
   * The cumulative number of completed single GEO diagnostic nodes, which is not limited by the 30-day window and excludes project monitoring.
   * 
   * @example
   * 8
   */
  singleDiagnosisCount?: number;
  /**
   * @remarks
   * The IANA time zone used for the statistical window.
   * 
   * @example
   * Asia/Shanghai
   */
  timezone?: string;
  /**
   * @remarks
   * The number of records that are missing an available generation time.
   * 
   * @example
   * 1
   */
  unknownGeneratedTimeCount?: number;
  /**
   * @remarks
   * The number of records that are missing an available publish time.
   * 
   * @example
   * 1
   */
  unknownPublishedTimeCount?: number;
  /**
   * @remarks
   * The list of unread diagnoses.
   */
  unreadDiagnoses?: MarketingDiagnosisSummary[];
  /**
   * @remarks
   * The number of unread diagnosis records.
   * 
   * @example
   * 2
   */
  unreadDiagnosisCount?: number;
  /**
   * @remarks
   * The number of items for which publishing to the official website failed.
   * 
   * @example
   * 1
   */
  websitePublishFailedCount?: number;
  /**
   * @remarks
   * The end time of the statistical window, as a Unix timestamp in milliseconds.
   * 
   * @example
   * 1795737600000
   */
  windowEnd?: number;
  /**
   * @remarks
   * The start time of the statistical window, as a Unix timestamp in milliseconds.
   * 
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

