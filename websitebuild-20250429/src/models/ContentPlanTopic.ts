// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ContentPlanTopic extends $dara.Model {
  articleConversationId?: string;
  articleId?: string;
  articleStatus?: string;
  /**
   * @example
   * BOTH
   */
  deliveryMode?: string;
  diagnosisReferences?: string[];
  direction?: string;
  failReason?: string;
  needsAttention?: boolean;
  /**
   * @example
   * PLAN
   */
  originType?: string;
  planId?: string;
  /**
   * @example
   * WS20261126000000000002
   */
  plannedWebsiteId?: string;
  projectId?: string;
  rationale?: string;
  recommendedChannels?: string[];
  scheduledAt?: string;
  skipReason?: string;
  /**
   * @example
   * PENDING
   */
  socialStatus?: string;
  status?: string;
  title?: string;
  topicId?: string;
  /**
   * @example
   * draft_example001
   */
  websiteDraftId?: string;
  /**
   * @example
   * 1
   */
  websiteDraftVersion?: number;
  /**
   * @example
   * WS20261126000000000001
   */
  websiteId?: string;
  /**
   * @example
   * SUCCESS
   */
  websiteStatus?: string;
  writingDirection?: string;
  static names(): { [key: string]: string } {
    return {
      articleConversationId: 'ArticleConversationId',
      articleId: 'ArticleId',
      articleStatus: 'ArticleStatus',
      deliveryMode: 'DeliveryMode',
      diagnosisReferences: 'DiagnosisReferences',
      direction: 'Direction',
      failReason: 'FailReason',
      needsAttention: 'NeedsAttention',
      originType: 'OriginType',
      planId: 'PlanId',
      plannedWebsiteId: 'PlannedWebsiteId',
      projectId: 'ProjectId',
      rationale: 'Rationale',
      recommendedChannels: 'RecommendedChannels',
      scheduledAt: 'ScheduledAt',
      skipReason: 'SkipReason',
      socialStatus: 'SocialStatus',
      status: 'Status',
      title: 'Title',
      topicId: 'TopicId',
      websiteDraftId: 'WebsiteDraftId',
      websiteDraftVersion: 'WebsiteDraftVersion',
      websiteId: 'WebsiteId',
      websiteStatus: 'WebsiteStatus',
      writingDirection: 'WritingDirection',
    };
  }

  static types(): { [key: string]: any } {
    return {
      articleConversationId: 'string',
      articleId: 'string',
      articleStatus: 'string',
      deliveryMode: 'string',
      diagnosisReferences: { 'type': 'array', 'itemType': 'string' },
      direction: 'string',
      failReason: 'string',
      needsAttention: 'boolean',
      originType: 'string',
      planId: 'string',
      plannedWebsiteId: 'string',
      projectId: 'string',
      rationale: 'string',
      recommendedChannels: { 'type': 'array', 'itemType': 'string' },
      scheduledAt: 'string',
      skipReason: 'string',
      socialStatus: 'string',
      status: 'string',
      title: 'string',
      topicId: 'string',
      websiteDraftId: 'string',
      websiteDraftVersion: 'number',
      websiteId: 'string',
      websiteStatus: 'string',
      writingDirection: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.diagnosisReferences)) {
      $dara.Model.validateArray(this.diagnosisReferences);
    }
    if(Array.isArray(this.recommendedChannels)) {
      $dara.Model.validateArray(this.recommendedChannels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

