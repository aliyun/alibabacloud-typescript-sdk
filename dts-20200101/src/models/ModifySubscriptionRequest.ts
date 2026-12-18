// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifySubscriptionRequest extends $dara.Model {
  /**
   * @remarks
   * The modified subscription objects. The value is a JSON string. For more information, see [Objects to migrate, synchronize, or track](https://help.aliyun.com/document_detail/209545.html).
   * > - The original DbList is overwritten by the new DbList. Make sure that the new DbList contains all the objects that you want to track. Otherwise, subscription objects may be lost. Proceed with caution.
   * - To query the original subscription objects, you can call the [DescribeDtsJobDetail](https://help.aliyun.com/document_detail/208925.html) operation.
   * 
   * @example
   * {"dtstest":{"name":"dtstest","all":true}}
   */
  dbList?: string;
  /**
   * @remarks
   * The ID of the change tracking instance. You can call the [DescribeDtsJobs](https://help.aliyun.com/document_detail/209702.html) operation to query the instance ID.
   * 
   * @example
   * dtsboss6pn1w******
   */
  dtsInstanceId?: string;
  /**
   * @remarks
   * The ID of the change tracking task. You can call the [DescribeDtsJobs](https://help.aliyun.com/document_detail/209702.html) operation to query the task ID.
   * 
   * @example
   * boss6pn1w******
   */
  dtsJobId?: string;
  /**
   * @remarks
   * The modification type. A value of update_dbList indicates that the subscription objects are modified. A value of update_reserved indicates that the extended configuration of the change tracking task is updated.
   * 
   * @example
   * update_dbList
   */
  modifyType?: string;
  /**
   * @remarks
   * The region where the DTS instance resides. For more information, see [Supported regions](https://help.aliyun.com/document_detail/141033.html).
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The extended configuration of the change tracking task. The value is a JSON object string. This parameter is used to update the extended configuration when ModifyType is set to update_reserved.
   * 
   * @example
   * {"publicSbeSwitch":"off"}
   */
  reserved?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-acfmzawhxxc****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * Specifies whether the modified task tracks DDL statements. Valid values:
   * - **true**: Yes.
   * - **false**: No.
   * 
   * @example
   * true
   */
  subscriptionDataTypeDDL?: boolean;
  /**
   * @remarks
   * Specifies whether the modified task tracks DML statements. Valid values:
   * - **true**: Yes.
   * - **false**: No.
   * 
   * @example
   * true
   */
  subscriptionDataTypeDML?: boolean;
  static names(): { [key: string]: string } {
    return {
      dbList: 'DbList',
      dtsInstanceId: 'DtsInstanceId',
      dtsJobId: 'DtsJobId',
      modifyType: 'ModifyType',
      regionId: 'RegionId',
      reserved: 'Reserved',
      resourceGroupId: 'ResourceGroupId',
      subscriptionDataTypeDDL: 'SubscriptionDataTypeDDL',
      subscriptionDataTypeDML: 'SubscriptionDataTypeDML',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dbList: 'string',
      dtsInstanceId: 'string',
      dtsJobId: 'string',
      modifyType: 'string',
      regionId: 'string',
      reserved: 'string',
      resourceGroupId: 'string',
      subscriptionDataTypeDDL: 'boolean',
      subscriptionDataTypeDML: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

