// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyImageFixCycleConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The scheduled fix cycle. Unit: days.
   * 
   * @example
   * 7
   */
  imageFixCycle?: number;
  /**
   * @remarks
   * The scheduled image fix switch.
   * 
   * - **on**: Enabled.
   * - **off**: Disabled.
   * 
   * @example
   * on
   */
  imageFixSwitch?: string;
  /**
   * @remarks
   * The scope of scheduled image fixes. This parameter is in JSON format and includes the following fields:
   * 
   * - **type**: The target type. Fixed value: repo.
   * - **target**: The target content. Format: namespace/image repository.
   * 
   * This parameter is required when ImageFixSwitch is set to on. If this parameter is not provided, the service returns HTTP 400, error code -101, and the error message "illegal parameter, param is fixTarget".
   * 
   * @example
   * {\"type\":\"repo\",\"target\":[\"cdp-uat/zentao\",\"qa-dac/yyuan9\",\"cafdms-qa/xxl-job-admin\"]}
   */
  imageFixTarget?: string;
  /**
   * @remarks
   * The time range during which the image was modified. Unit: days.
   * 
   * @example
   * 30
   */
  imageTimeRange?: number;
  /**
   * @remarks
   * The ID of the resource folder member account (Alibaba Cloud account).
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      imageFixCycle: 'ImageFixCycle',
      imageFixSwitch: 'ImageFixSwitch',
      imageFixTarget: 'ImageFixTarget',
      imageTimeRange: 'ImageTimeRange',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      imageFixCycle: 'number',
      imageFixSwitch: 'string',
      imageFixTarget: 'string',
      imageTimeRange: 'number',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

