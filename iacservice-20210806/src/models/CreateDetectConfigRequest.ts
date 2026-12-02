// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class CreateDetectConfigRequestAlarmConfigs extends $dara.Model {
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
   * The alert channel. Only cms is supported.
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

export class CreateDetectConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The list of alert addresses.
   */
  alarmConfigs?: CreateDetectConfigRequestAlarmConfigs[];
  /**
   * @remarks
   * The idempotency token. Format: `[0-9a-zA-Z-]{1,64}`. Use a UUID.
   * 
   * This parameter is required.
   * 
   * @example
   * a65451293e64979ba7a4b573950217fe
   */
  clientToken?: string;
  /**
   * @remarks
   * The cron expression (UTC+8). Required when the trigger type is Cron.
   * 
   * @example
   * 0 0 0 ? * 1
   */
  cronExpression?: string;
  /**
   * @remarks
   * The description. The value cannot exceed 256 characters in length.
   * 
   * @example
   * example
   */
  description?: string;
  /**
   * @remarks
   * The name of the detection configuration.
   * 
   * This parameter is required.
   * 
   * @example
   * test
   */
  detectConfigName?: string;
  /**
   * @remarks
   * Specifies whether to enable the detection feature. Default value: true.
   */
  enabled?: boolean;
  /**
   * @remarks
   * The trigger type. Valid values:
   * - Manual: manual execution
   * - Cron: scheduled trigger
   * 
   * @example
   * Manual
   */
  triggerType?: string;
  static names(): { [key: string]: string } {
    return {
      alarmConfigs: 'alarmConfigs',
      clientToken: 'clientToken',
      cronExpression: 'cronExpression',
      description: 'description',
      detectConfigName: 'detectConfigName',
      enabled: 'enabled',
      triggerType: 'triggerType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alarmConfigs: { 'type': 'array', 'itemType': CreateDetectConfigRequestAlarmConfigs },
      clientToken: 'string',
      cronExpression: 'string',
      description: 'string',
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

