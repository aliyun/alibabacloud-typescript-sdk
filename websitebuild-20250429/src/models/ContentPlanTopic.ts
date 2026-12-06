// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ContentPlanTopic extends $dara.Model {
  /**
   * @remarks
   * The session ID for article generation.
   * 
   * @example
   * conv_8a2b3c
   */
  articleConversationId?: string;
  /**
   * @remarks
   * The ID of the generated article.
   * 
   * @example
   * art_9f2k3d
   */
  articleId?: string;
  /**
   * @remarks
   * The status of the associated article. Valid values: DRAFT, PUBLISHED, and PUBLISH_FAILED. This field is empty if no article is generated.
   * 
   * @example
   * PUBLISHED
   */
  articleStatus?: string;
  /**
   * @remarks
   * The delivery mode inherited from the plan. Valid values: SOCIAL, WEBSITE, and BOTH. Historical and unplanned manual entries default to SOCIAL.
   * 
   * @example
   * BOTH
   */
  deliveryMode?: string;
  /**
   * @remarks
   * The GEO diagnostic references.
   */
  diagnosisReferences?: string[];
  /**
   * @remarks
   * The content direction.
   * 
   * @example
   * Introduction to product capabilities
   */
  direction?: string;
  /**
   * @remarks
   * The reason for execution failure.
   * 
   * @example
   * Article generation failed. Try again later
   */
  failReason?: string;
  /**
   * @remarks
   * Specifies whether user action is still required. Ignored or successful channels are not counted as pending tasks.
   */
  needsAttention?: boolean;
  /**
   * @remarks
   * The origin type. Valid values: PLAN for full-term plans and MANUAL for manual scheduling.
   * 
   * @example
   * PLAN
   */
  originType?: string;
  /**
   * @remarks
   * The content plan ID.
   * 
   * @example
   * plan_3f7a1c2e9b7d4a5f8c0e1d2b3a4c5d6e
   */
  planId?: string;
  /**
   * @remarks
   * The workspace ID, which refers to the appWorkspaceId for GEO workspaces of the brand marketing type.
   * 
   * @example
   * d4e5f60718293a4b5c6d7e8f90a1b2c3
   */
  projectId?: string;
  /**
   * @remarks
   * The topic rationale.
   * 
   * @example
   * Users show high interest in the capabilities of AI website building products, making it a suitable entry point for brand awareness
   */
  rationale?: string;
  /**
   * @remarks
   * The recommended publishing channels.
   */
  recommendedChannels?: string[];
  /**
   * @remarks
   * The scheduled publish date in the yyyy-MM-dd format.
   * 
   * @example
   * 2026-10-12
   */
  scheduledAt?: string;
  /**
   * @remarks
   * The reason for skipping.
   * 
   * @example
   * This topic is a duplicate of a published article and has been skipped
   */
  skipReason?: string;
  /**
   * @remarks
   * The social media delivery status. Valid values: PENDING, RUNNING, FAILED, SUCCESS, and IGNORED. This field is empty if no record exists. Platform drafts are not considered successful.
   * 
   * @example
   * PENDING
   */
  socialStatus?: string;
  /**
   * @remarks
   * The topic status.
   * 
   * @example
   * PENDING
   */
  status?: string;
  /**
   * @remarks
   * The content title.
   * 
   * @example
   * Core capabilities of the Wanxiaozhi AI website builder
   */
  title?: string;
  /**
   * @remarks
   * The topic ID.
   * 
   * @example
   * topic_3f7a1c2e9b7d4a5f8c0e1d2b3a4c5d6e
   */
  topicId?: string;
  /**
   * @remarks
   * The channel draft ID bound to the website delivery. This field is empty if no draft is created or no record exists.
   * 
   * @example
   * draft_example001
   */
  websiteDraftId?: string;
  /**
   * @remarks
   * The website target ID for the entry. If delivery exists, the bound website is used. If no article is generated, the plan configuration is inherited.
   * 
   * @example
   * WS20261126000000000001
   */
  websiteId?: string;
  /**
   * @remarks
   * The website delivery status. Valid values: PENDING, RUNNING, UNKNOWN, FAILED, SUCCESS, and IGNORED. This field is empty if no record exists.
   * 
   * @example
   * SUCCESS
   */
  websiteStatus?: string;
  /**
   * @remarks
   * The writing direction, which describes only the structure and perspective.
   * 
   * @example
   * Start with an overview of the product positioning, introduce the core capabilities in bullet points, and conclude with applicable scenarios
   */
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

