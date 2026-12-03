// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateCheckScopeConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The JSON string for the automatic scan configuration. Fields:
   * 
   * - **autoInclude**: specifies whether to enable automatic scanning. Valid values: **true** (enabled) and **false** (disabled).
   * - **autoRule**: the enablement configuration.
   * - **ruleOperator**: the enablement configuration rule. Valid value: **include**.
   * - **operator**: the logical operator. Valid value: **or**.
   * - **rule**: the rule.
   * - **condition**: the rule condition. Valid values: **vendor** (vendor), **assetType** (primary asset type), and **assetSubType** (secondary asset type).
   * > For more information about the specific meanings, refer to the [GetCloudAssetCriteria](~~GetCloudAssetCriteria~~) operation.
   * 
   * If AutoType is set to 1 (enable automatic scanning), this parameter is required and must be a valid JSON configuration string. If AutoType is set to 0, this parameter is optional.
   * 
   * @example
   * "{\"autoInclude\":true,\"autoRule\":{\"ruleOperator\":\"include\",\"operator\":\"or\",\"rule\":[{\"condition\":\"assetSubType\",\"ruleOperator\":\"include\",\"value\":[{\"vendor\":\"0\",\"assetType\":\"0\",\"assetSubType\":\"100\"}]}]}}"
   */
  autoConfig?: string;
  /**
   * @remarks
   * The type of the automatic scan configuration. Valid values:
   * - **0**: disable automatic scanning
   * - **1**: automatically scan new cloud assets
   * 
   * @example
   * 1
   */
  autoType?: number;
  /**
   * @remarks
   * The configuration ID. You can call the [GetCheckScopeConfig](~~GetCheckScopeConfig~~) operation to query this parameter.
   * 
   * @example
   * 00cfa8161da093089e6804ba6a33****
   */
  configId?: string;
  /**
   * @remarks
   * The ID of the Alibaba Cloud account that is the primary account of the member accounts of the resource folder. You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to query this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The type of the scan scope configuration. Valid values:
   * - **1**: scan by instance
   * - **3**: scan all
   * 
   * @example
   * 1
   */
  type?: number;
  static names(): { [key: string]: string } {
    return {
      autoConfig: 'AutoConfig',
      autoType: 'AutoType',
      configId: 'ConfigId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoConfig: 'string',
      autoType: 'number',
      configId: 'string',
      resourceDirectoryAccountId: 'number',
      type: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

