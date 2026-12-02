// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDetectConfigResponseBodyDetectConfigAlarmConfigs extends $dara.Model {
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

export class GetDetectConfigResponseBodyDetectConfig extends $dara.Model {
  /**
   * @remarks
   * The list of alert addresses.
   */
  alarmConfigs?: GetDetectConfigResponseBodyDetectConfigAlarmConfigs[];
  /**
   * @remarks
   * The creation time in UTC. The time follows the ISO 8601 standard in the YYYY-MM-DDTHH:mm:ssZ format.
   * 
   * @example
   * 2026-04-10T02:30:04Z
   */
  createTime?: string;
  /**
   * @remarks
   * The cron expression in UTC+8. This parameter is required when the trigger type is set to Cron.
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
   * Indicates whether scheduled detection is enabled.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The trigger type. Valid values:
   * - Manual: manual execution.
   * - Cron: scheduled execution.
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
      alarmConfigs: { 'type': 'array', 'itemType': GetDetectConfigResponseBodyDetectConfigAlarmConfigs },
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

export class GetDetectConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The drift detection configuration information.
   */
  detectConfig?: GetDetectConfigResponseBodyDetectConfig;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * BF72A6FB-B071-5F2E-A036-9D62545B962C
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      detectConfig: 'detectConfig',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      detectConfig: GetDetectConfigResponseBodyDetectConfig,
      requestId: 'string',
    };
  }

  validate() {
    if(this.detectConfig && typeof (this.detectConfig as any).validate === 'function') {
      (this.detectConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

