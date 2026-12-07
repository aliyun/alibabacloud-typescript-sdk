// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTagResourcesResponseBodyTagResources extends $dara.Model {
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * MQ_INST_188077086902****_BXSuW61e
   */
  instanceId?: string;
  /**
   * @remarks
   * The resource ID.
   * 
   * @example
   * TopicA
   */
  resourceId?: string;
  /**
   * @remarks
   * The resource type.
   * 
   * - ALIYUN::MQ::INSTANCE: The resource is an instance.
   * - ALIYUN::MQ::TOPIC: The resource is a topic.
   * - ALIYUN::MQ::GROUP: The resource is a group.
   * 
   * @example
   * ALIYUN::MQ::TOPIC
   */
  resourceType?: string;
  /**
   * @remarks
   * The tag key.
   * 
   * @example
   * CartService
   */
  tagKey?: string;
  /**
   * @remarks
   * The tag value.
   * 
   * @example
   * ServiceA
   */
  tagValue?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      resourceId: 'ResourceId',
      resourceType: 'ResourceType',
      tagKey: 'TagKey',
      tagValue: 'TagValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      resourceId: 'string',
      resourceType: 'string',
      tagKey: 'string',
      tagValue: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTagResourcesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The token used to start the next query.
   * 
   * @example
   * caeba0****be03f84eb48b699f0a4883
   */
  nextToken?: string;
  /**
   * @remarks
   * The common parameter. The ID of each request is unique and can be used to troubleshoot and locate issues.
   * 
   * @example
   * 301D2CBE-66F8-403D-AEC0-82582478****
   */
  requestId?: string;
  /**
   * @remarks
   * The collection of resources and their tags, which includes information such as the resource ID, resource type, and tag key-value pairs.
   */
  tagResources?: ListTagResourcesResponseBodyTagResources[];
  static names(): { [key: string]: string } {
    return {
      nextToken: 'NextToken',
      requestId: 'RequestId',
      tagResources: 'TagResources',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nextToken: 'string',
      requestId: 'string',
      tagResources: { 'type': 'array', 'itemType': ListTagResourcesResponseBodyTagResources },
    };
  }

  validate() {
    if(Array.isArray(this.tagResources)) {
      $dara.Model.validateArray(this.tagResources);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

