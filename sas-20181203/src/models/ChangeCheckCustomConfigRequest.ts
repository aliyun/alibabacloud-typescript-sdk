// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ChangeCheckCustomConfigRequestCustomConfigs extends $dara.Model {
  /**
   * @remarks
   * The name of the custom configuration item for the check item. The name must be unique within the same check item.
   * 
   * @example
   * SessionTimeMax
   */
  name?: string;
  /**
   * @remarks
   * The operation type for the custom configuration item of the check item. Set this parameter to DELETE only when you delete the item. You do not need to set this parameter when you create or update the item.
   * 
   * @example
   * DELETE
   */
  operation?: string;
  /**
   * @remarks
   * The user-configured string value of the custom configuration item for the check item.
   * 
   * @example
   * 13
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      operation: 'Operation',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      operation: 'string',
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

export class ChangeCheckCustomConfigRequestRepairConfigs extends $dara.Model {
  /**
   * @remarks
   * The ID of the repair flow corresponding to the repair operation.
   * 
   * @example
   * ascgrmscyjgs*********
   */
  flowId?: string;
  /**
   * @remarks
   * The name of the repair parameter for the check item. The name must be unique within the same check item.
   * 
   * @example
   * Port
   */
  name?: string;
  /**
   * @remarks
   * The operation type for the custom configuration item of the check item. Set this parameter to DELETE only when you delete the item. You do not need to set this parameter when you create or update the item.
   * 
   * @example
   * DELETE
   */
  operation?: string;
  /**
   * @remarks
   * The user-configured string value of the repair configuration item for the check item.
   * 
   * @example
   * 80
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      flowId: 'FlowId',
      name: 'Name',
      operation: 'Operation',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      flowId: 'string',
      name: 'string',
      operation: 'string',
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

export class ChangeCheckCustomConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the check item.
   * 
   * > You can call the [ListCheckResult](~~ListCheckResult~~) operation to obtain the check item ID.
   * 
   * @example
   * 76
   */
  checkId?: number;
  /**
   * @remarks
   * The list of custom configuration items for the check item.
   */
  customConfigs?: ChangeCheckCustomConfigRequestCustomConfigs[];
  /**
   * @remarks
   * The region of the Security Center instance. Valid values:
   * 
   * - **cn-hangzhou**: China (Hangzhou)
   * - **ap-southeast-1**: Singapore
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The repair parameters supported by the check item repair feature.
   */
  repairConfigs?: ChangeCheckCustomConfigRequestRepairConfigs[];
  /**
   * @remarks
   * The ID of the member accounts (Alibaba Cloud account) in the resource folder.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain the value of this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      checkId: 'CheckId',
      customConfigs: 'CustomConfigs',
      regionId: 'RegionId',
      repairConfigs: 'RepairConfigs',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkId: 'number',
      customConfigs: { 'type': 'array', 'itemType': ChangeCheckCustomConfigRequestCustomConfigs },
      regionId: 'string',
      repairConfigs: { 'type': 'array', 'itemType': ChangeCheckCustomConfigRequestRepairConfigs },
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.customConfigs)) {
      $dara.Model.validateArray(this.customConfigs);
    }
    if(Array.isArray(this.repairConfigs)) {
      $dara.Model.validateArray(this.repairConfigs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

