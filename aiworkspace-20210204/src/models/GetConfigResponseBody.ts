// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetConfigResponseBodyLabels extends $dara.Model {
  /**
   * @remarks
   * The key of the label.
   * 
   * @example
   * key1
   */
  key?: string;
  /**
   * @remarks
   * The value of the label.
   * 
   * @example
   * value1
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

export class GetConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The categorization of the configuration item. Valid values:
   * - CommonResourceConfig: general resource configuration
   * - DLCAutoRecycle: automatic DLC revoke
   * - DLCPriorityConfig: DLC priority settings
   * - DSWPriorityConfig: DSW priority settings
   * - QuotaMaximumDuration: maximum runtime of DLC nodes for a quota
   * - CommonTagConfig: label settings
   * 
   * @example
   * CommonResourceConfig
   */
  categoryName?: string;
  /**
   * @remarks
   * The key of the configuration item. Valid values:
   * - tempStoragePath: temporary storage path, which can be used only when CategoryName is set to CommonResourceConfig
   * - isAutoRecycle: automatic revoke configuration, which can be used only when CategoryName is set to DLCAutoRecycle
   * - priorityConfig: priority configuration, which can be used only when CategoryName is set to DLCPriorityConfig or DSWPriorityConfig
   * - quotaMaximumDuration: maximum runtime of DLC nodes for a quota, which can be used only when CategoryName is set to QuotaMaximumDuration
   * - predefinedTags: preset labels for the workspace, which must be added to created resources
   * 
   * @example
   * tempStoragePath
   */
  configKey?: string;
  /**
   * @remarks
   * The value of the configuration item.
   * 
   * @example
   * oss://***
   */
  configValue?: string;
  /**
   * @remarks
   * The UTC time when the configuration item was created.
   * 
   * @example
   * 2026-07-17T06:53:04.000Z
   */
  gmtCreateTime?: string;
  /**
   * @remarks
   * The UTC time when the configuration item was modified.
   * 
   * @example
   * 2026-07-17T06:55:04.000Z
   */
  gmtModifiedTime?: string;
  /**
   * @remarks
   * The list of labels for the configuration item.
   */
  labels?: GetConfigResponseBodyLabels[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 473469C7-AA6F-4DC5-B3DB-A******C83E
   */
  requestId?: string;
  /**
   * @remarks
   * The workspace ID.
   * 
   * @example
   * 1234******2
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      categoryName: 'CategoryName',
      configKey: 'ConfigKey',
      configValue: 'ConfigValue',
      gmtCreateTime: 'GmtCreateTime',
      gmtModifiedTime: 'GmtModifiedTime',
      labels: 'Labels',
      requestId: 'RequestId',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      categoryName: 'string',
      configKey: 'string',
      configValue: 'string',
      gmtCreateTime: 'string',
      gmtModifiedTime: 'string',
      labels: { 'type': 'array', 'itemType': GetConfigResponseBodyLabels },
      requestId: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.labels)) {
      $dara.Model.validateArray(this.labels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

