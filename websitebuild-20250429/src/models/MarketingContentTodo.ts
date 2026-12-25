// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MarketingContentTodo extends $dara.Model {
  /**
   * @example
   * article_example001
   */
  articleId?: string;
  /**
   * @example
   * conversation_example001
   */
  conversationId?: string;
  /**
   * @example
   * plan_example001
   */
  planId?: string;
  /**
   * @example
   * AW20261126000000000001
   */
  projectId?: string;
  /**
   * @example
   * WEBSITE_PUBLISH_FAILED
   */
  reason?: string;
  /**
   * @example
   * 2026-11-26
   */
  scheduledAt?: string;
  /**
   * @example
   * PENDING
   */
  socialStatus?: string;
  /**
   * @example
   * 关于示例科技
   */
  title?: string;
  /**
   * @example
   * topic_example001
   */
  topicId?: string;
  /**
   * @example
   * SUCCESS
   */
  websiteStatus?: string;
  static names(): { [key: string]: string } {
    return {
      articleId: 'ArticleId',
      conversationId: 'ConversationId',
      planId: 'PlanId',
      projectId: 'ProjectId',
      reason: 'Reason',
      scheduledAt: 'ScheduledAt',
      socialStatus: 'SocialStatus',
      title: 'Title',
      topicId: 'TopicId',
      websiteStatus: 'WebsiteStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      articleId: 'string',
      conversationId: 'string',
      planId: 'string',
      projectId: 'string',
      reason: 'string',
      scheduledAt: 'string',
      socialStatus: 'string',
      title: 'string',
      topicId: 'string',
      websiteStatus: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

