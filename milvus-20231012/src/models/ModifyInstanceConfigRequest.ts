// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyInstanceConfigRequestBody extends $dara.Model {
  /**
   * @remarks
   * The configuration content to write to the instance, formatted as a YAML string.
   * 
   * @example
   * dataCoord:\n  segment:\n    maxSize: 1024
   */
  userConfig?: string;
  static names(): { [key: string]: string } {
    return {
      userConfig: 'userConfig',
    };
  }

  static types(): { [key: string]: any } {
    return {
      userConfig: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModifyInstanceConfigRequest extends $dara.Model {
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
  body?: ModifyInstanceConfigRequestBody;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      reason: 'Reason',
      userConfig: 'UserConfig',
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      reason: 'string',
      userConfig: 'string',
      body: ModifyInstanceConfigRequestBody,
    };
  }

  validate() {
    if(this.body && typeof (this.body as any).validate === 'function') {
      (this.body as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

