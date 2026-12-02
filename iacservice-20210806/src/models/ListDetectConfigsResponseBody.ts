// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDetectConfigsResponseBodyDetectConfigsAlarmConfigs extends $dara.Model {
  /**
   * @remarks
   * The alert address.
   * 
   * @example
   * https://metrichub-cms-cn-hangzhou.aliyuncs.com/event/notify?xxxxx
   */
  address?: string;
  /**
   * @remarks
   * The alert channel. Only `cms` is supported.
   * 
   * @example
   * cms
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      address: 'address',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      address: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDetectConfigsResponseBodyDetectConfigs extends $dara.Model {
  /**
   * @remarks
   * The list of alert addresses.
   */
  alarmConfigs?: ListDetectConfigsResponseBodyDetectConfigsAlarmConfigs[];
  /**
   * @remarks
   * The creation time. The time is displayed in UTC and follows the ISO 8601 standard in the YYYY-MM-DDTHH:mm:ssZ format.
   * 
   * @example
   * 2026-04-10T02:30:04Z
   */
  createTime?: string;
  /**
   * @remarks
   * The cron expression in UTC+8. This parameter is required when the trigger type is Cron.
   * 
   * @example
   * 0 0 0 ? * 1
   */
  cronExpression?: string;
  /**
   * @remarks
   * The description.
   * 
   * @example
   * this is a description
   */
  description?: string;
  /**
   * @remarks
   * The ID of the drift detection configuration.
   * 
   * @example
   * dc-xxxx
   */
  detectConfigId?: string;
  /**
   * @remarks
   * The name of the drift detection configuration.
   * 
   * @example
   * test
   */
  detectConfigName?: string;
  /**
   * @remarks
   * Specifies whether scheduled detection is enabled.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The trigger type. Valid values:
   * 
   * - Manual: manual execution.
   * - Cron: scheduled trigger.
   * 
   * @example
   * Cron
   */
  triggerType?: string;
  static names(): { [key: string]: string } {
    return {
      alarmConfigs: 'alarmConfigs',
      createTime: 'createTime',
      cronExpression: 'cronExpression',
      description: 'description',
      detectConfigId: 'detectConfigId',
      detectConfigName: 'detectConfigName',
      enabled: 'enabled',
      triggerType: 'triggerType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alarmConfigs: { 'type': 'array', 'itemType': ListDetectConfigsResponseBodyDetectConfigsAlarmConfigs },
      createTime: 'string',
      cronExpression: 'string',
      description: 'string',
      detectConfigId: 'string',
      detectConfigName: 'string',
      enabled: 'boolean',
      triggerType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.alarmConfigs)) {
      $dara.Model.validateArray(this.alarmConfigs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDetectConfigsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of drift detection configurations.
   */
  detectConfigs?: ListDetectConfigsResponseBodyDetectConfigs[];
  /**
   * @remarks
   * The maximum number of records to return at a time.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * 30BaZ9ekYWXJdqshYecA++coNg7qT1Zbm3RfLyFIZeY=
   */
  nextToken?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 79284133-D4BA-56B3-954C-D538256F7EAA
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of records.
   * 
   * @example
   * 82
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      detectConfigs: 'detectConfigs',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      detectConfigs: { 'type': 'array', 'itemType': ListDetectConfigsResponseBodyDetectConfigs },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.detectConfigs)) {
      $dara.Model.validateArray(this.detectConfigs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

