// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnsTopicListRequestTag extends $dara.Model {
  /**
   * @remarks
   * The tag key of the topic. **Key** and **Value** must be both specified or both left empty. If both are specified, topics are filtered based on the tag. If neither is specified, all topics are queried.
   * 
   * - If this parameter is specified, the value cannot be an empty string.
   * - The value can be up to 128 characters in length, and cannot start with `aliyun` or `acs:`, or contain `http://` or `https://`.
   * 
   * This parameter is required.
   * 
   * @example
   * CartService
   */
  key?: string;
  /**
   * @remarks
   * The tag value of the topic. **Key** and **Value** must be both specified or both left empty. If both are specified, topics are filtered based on the tag. If neither is specified, all topics are queried.
   * 
   * - If this parameter is specified, the value can be an empty string.
   * - The value can be up to 128 characters in length, and cannot start with `aliyun` or `acs:`, or contain `http://` or `https://`.
   * 
   * This parameter is required.
   * 
   * @example
   * ServiceA
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OnsTopicListRequest extends $dara.Model {
  /**
   * @remarks
   * The instance ID corresponding to the topic list to retrieve.
   * 
   * @example
   * MQ_INST_188077086902****_BXSuW61e
   */
  instanceId?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page. Valid values: 1 to 1000. If you do not specify this parameter, all data is returned without pagination, which is compatible with legacy calls. If you specify this parameter, pagination is enabled.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The next token returned from the previous call. Do not specify this parameter for the first query. This parameter must be specified together with MaxResults. If you specify only this parameter, a parameter error is reported.
   * 
   * @example
   * FFmyTO70tTpLG6I3FmYAXG****
   */
  nextToken?: string;
  /**
   * @remarks
   * The list of tags bound to the topics. The list can contain a maximum of 20 elements.
   */
  tag?: OnsTopicListRequestTag[];
  /**
   * @remarks
   * Specifies the topic to query. If this parameter is not specified, all topics are queried.
   * 
   * @example
   * test
   */
  topic?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      tag: 'Tag',
      topic: 'Topic',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      maxResults: 'number',
      nextToken: 'string',
      tag: { 'type': 'array', 'itemType': OnsTopicListRequestTag },
      topic: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

