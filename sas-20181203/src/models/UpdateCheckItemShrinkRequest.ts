// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateCheckItemShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The help information of the check item.
   */
  assistInfoShrink?: string;
  /**
   * @remarks
   * The ID of the custom check item to be updated.
   * > You can call the [ListCheckItems](~~ListCheckItems~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 10000000001
   */
  checkId?: number;
  /**
   * @remarks
   * The definition rules of the custom check item.
   * 
   * @example
   * {"AssociatedData":{"ToDataList":[{"DataName":"ACS_ECS_Instance","PropertyPath":"InstanceId","FromPropertyPath":"InstanceId"}]},"MatchProperty":{"Operator":"AND","MatchProperties":[{"DataName":"ACS_ECS_Disk","PropertyPath":"InstanceId","MatchOperator":"EQ","MatchPropertyValue":"testId"},{"DataName":"ACS_ECS_Instance","PropertyPath":"InstanceId","MatchOperator":"EQ","MatchPropertyValue":"testInstanceId"}]}}
   */
  checkRule?: string;
  /**
   * @remarks
   * The name of the custom check item.
   * 
   * @example
   * testCheckItemName
   */
  checkShowName?: string;
  /**
   * @remarks
   * The description of the check item.
   */
  descriptionShrink?: string;
  /**
   * @remarks
   * The asset subtype of the cloud service.
   * > You can call the [ListCloudAssetSchemas](~~ListCloudAssetSchemas~~) operation to obtain this parameter.
   * 
   * @example
   * DISK
   */
  instanceSubType?: string;
  /**
   * @remarks
   * The asset type of the cloud service.
   * > You can call the [ListCloudAssetSchemas](~~ListCloudAssetSchemas~~) operation to obtain this parameter.
   * 
   * @example
   * ECS
   */
  instanceType?: string;
  /**
   * @remarks
   * The remarks.
   * 
   * @example
   * remark.
   */
  remark?: string;
  /**
   * @remarks
   * The ID of the resource directory member account (Alibaba Cloud account).
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The risk level of the check item. Valid values:
   * - **HIGH**: High.
   * - **MEDIUM**: Medium.
   * - **LOW**: Low.
   * 
   * @example
   * high
   */
  riskLevel?: string;
  /**
   * @remarks
   * The array of section IDs associated with the check item.
   */
  sectionIds?: number[];
  /**
   * @remarks
   * The solution information of the check item.
   */
  solutionShrink?: string;
  /**
   * @remarks
   * The status of the check item. Valid values:
   * - **EDIT**: Editing.
   * - **RELEASE**: Published.
   * 
   * > - Changing the status from **Published** to **Editing** purges all historical records.
   * > - Only check items in the **Published** state can be used for checks.
   * 
   * @example
   * RELEASE
   */
  status?: string;
  /**
   * @remarks
   * The cloud asset vendor.
   * > You can call the [ListCloudAssetSchemas](~~ListCloudAssetSchemas~~) operation to query the available vendors.
   * 
   * @example
   * ALIYUN
   */
  vendor?: string;
  static names(): { [key: string]: string } {
    return {
      assistInfoShrink: 'AssistInfo',
      checkId: 'CheckId',
      checkRule: 'CheckRule',
      checkShowName: 'CheckShowName',
      descriptionShrink: 'Description',
      instanceSubType: 'InstanceSubType',
      instanceType: 'InstanceType',
      remark: 'Remark',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      riskLevel: 'RiskLevel',
      sectionIds: 'SectionIds',
      solutionShrink: 'Solution',
      status: 'Status',
      vendor: 'Vendor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assistInfoShrink: 'string',
      checkId: 'number',
      checkRule: 'string',
      checkShowName: 'string',
      descriptionShrink: 'string',
      instanceSubType: 'string',
      instanceType: 'string',
      remark: 'string',
      resourceDirectoryAccountId: 'number',
      riskLevel: 'string',
      sectionIds: { 'type': 'array', 'itemType': 'number' },
      solutionShrink: 'string',
      status: 'string',
      vendor: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.sectionIds)) {
      $dara.Model.validateArray(this.sectionIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

