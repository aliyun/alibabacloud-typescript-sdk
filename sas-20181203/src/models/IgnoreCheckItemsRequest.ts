// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class IgnoreCheckItemsRequestCheckAndRiskTypeList extends $dara.Model {
  /**
   * @remarks
   * The ID of the check item.
   * 
   * @example
   * 52
   */
  checkId?: number;
  /**
   * @remarks
   * The baseline risk type.
   * 
   * @example
   * weak_password
   */
  riskType?: string;
  static names(): { [key: string]: string } {
    return {
      checkId: 'CheckId',
      riskType: 'RiskType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkId: 'number',
      riskType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class IgnoreCheckItemsRequestContainerItems extends $dara.Model {
  /**
   * @remarks
   * The names of the containers to add to the whitelist for the current asset, separated by commas.
   * 
   * @example
   * "anythingllm,ChuanhuChat"
   */
  containerNames?: string;
  /**
   * @remarks
   * The UUID of the asset. You can call the [DescribeCloudCenterInstances](~~DescribeCloudCenterInstances~~) operation to obtain this parameter.
   * 
   * @example
   * 14eb2fb6-ab02-4869-a1e1-2cdb0f7*****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      containerNames: 'ContainerNames',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      containerNames: 'string',
      uuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class IgnoreCheckItemsRequest extends $dara.Model {
  /**
   * @remarks
   * The list of check items to ignore. You must specify at least one of CheckIds and CheckAndRiskTypeList. If neither is specified, the service returns HcIllegalParameter (HTTP 400).
   */
  checkAndRiskTypeList?: IgnoreCheckItemsRequestCheckAndRiskTypeList[];
  /**
   * @remarks
   * The list of check item IDs. You must specify at least one of CheckIds and CheckAndRiskTypeList. If neither is specified, the service returns HcIllegalParameter (HTTP 400).
   */
  checkIds?: number[];
  /**
   * @remarks
   * The list of names of the containers to add to the whitelist.
   */
  containerItems?: IgnoreCheckItemsRequestContainerItems[];
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The reason for whitelisting.
   * 
   * @example
   * already config in another way
   */
  reason?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The ID is an Alibaba Cloud account ID. You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The data source. Valid values:
   * - **default**: Host baseline.
   * - **agentless**: Agentless baseline.
   * 
   * @example
   * agentless
   */
  source?: string;
  /**
   * @remarks
   * The operation type. Valid values:
   * - **1**: Ignore.
   * - **2**: Cancel ignore.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  type?: number;
  /**
   * @remarks
   * The list of UUIDs of the servers to ignore. You can call the [DescribeCloudCenterInstances](https://help.aliyun.com/document_detail/141932.html) operation to obtain the UUIDs of the servers.
   */
  uuidList?: string[];
  static names(): { [key: string]: string } {
    return {
      checkAndRiskTypeList: 'CheckAndRiskTypeList',
      checkIds: 'CheckIds',
      containerItems: 'ContainerItems',
      lang: 'Lang',
      reason: 'Reason',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      source: 'Source',
      type: 'Type',
      uuidList: 'UuidList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkAndRiskTypeList: { 'type': 'array', 'itemType': IgnoreCheckItemsRequestCheckAndRiskTypeList },
      checkIds: { 'type': 'array', 'itemType': 'number' },
      containerItems: { 'type': 'array', 'itemType': IgnoreCheckItemsRequestContainerItems },
      lang: 'string',
      reason: 'string',
      resourceDirectoryAccountId: 'number',
      source: 'string',
      type: 'number',
      uuidList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.checkAndRiskTypeList)) {
      $dara.Model.validateArray(this.checkAndRiskTypeList);
    }
    if(Array.isArray(this.checkIds)) {
      $dara.Model.validateArray(this.checkIds);
    }
    if(Array.isArray(this.containerItems)) {
      $dara.Model.validateArray(this.containerItems);
    }
    if(Array.isArray(this.uuidList)) {
      $dara.Model.validateArray(this.uuidList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

