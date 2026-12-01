// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyInstanceConfigShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * c-123xxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The reason for the update.
   * 
   * This parameter is required.
   * 
   * @example
   * for test
   */
  reason?: string;
  /**
   * @remarks
   * The custom configuration.
   * 
   * @example
   * dataCoord:\n  segment:\n    maxSize: 1024
   */
  userConfig?: string;
  /**
   * @remarks
   * Submits the instance configurations to be updated as a JSON object.
   */
  bodyShrink?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      reason: 'Reason',
      userConfig: 'UserConfig',
      bodyShrink: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      reason: 'string',
      userConfig: 'string',
      bodyShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

