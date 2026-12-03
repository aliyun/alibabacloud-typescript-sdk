// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateCheckScopeConfigResponseBodyData extends $dara.Model {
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
   * The configuration ID.
   * 
   * @example
   * 97a1fed216908e417407344e1505xxxx
   */
  configId?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2022-10-16 18:17:16
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The modification time.
   * 
   * @example
   * 2026-04-09 18:56:15
   */
  gmtModified?: string;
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
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoConfig: 'string',
      autoType: 'number',
      configId: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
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

export class UpdateCheckScopeConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code. A value of **200** indicates success. Other values indicate failure. You can use this field to determine the cause of the failure.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The returned data.
   */
  data?: UpdateCheckScopeConfigResponseBodyData;
  /**
   * @remarks
   * The message returned for the request.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The unique ID of the request.
   * 
   * @example
   * 676F80E3-4B3F-43DA-9CBB-5FF79F202AA2
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful. Valid values:
   * - **true**: The request was successful.
   * - **false**: The request failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: UpdateCheckScopeConfigResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

