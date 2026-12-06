// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MarketingContentTodo extends $dara.Model {
  /**
   * @remarks
   * The article ID.
   * 
   * @example
   * article_example001
   */
  articleId?: string;
  /**
   * @remarks
   * The article creation session ID.
   * 
   * @example
   * conversation_example001
   */
  conversationId?: string;
  /**
   * @remarks
   * The content creation plan ID.
   * 
   * @example
   * plan_example001
   */
  planId?: string;
  /**
   * @remarks
   * The GEO project ID.
   * 
   * @example
   * AW20261126000000000001
   */
  projectId?: string;
  /**
   * @remarks
   * The reason for adding the entry to the to-do list.
   * 
   * @example
   * WEBSITE_PUBLISH_FAILED
   */
  reason?: string;
  /**
   * @remarks
   * The scheduled publication date of the entry in yyyy-MM-dd format.
   * 
   * @example
   * 2026-11-26
   */
  scheduledAt?: string;
  /**
   * @remarks
   * The distribution status of the social media channel.
   * 
   * @example
   * PENDING
   */
  socialStatus?: string;
  /**
   * @remarks
   * The web page or content title.
   * 
   * @example
   * About Example Technology
   */
  title?: string;
  /**
   * @remarks
   * The calendar topic ID.
   * 
   * @example
   * topic_example001
   */
  topicId?: string;
  /**
   * @remarks
   * The distribution status of the official website channel.
   * 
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

