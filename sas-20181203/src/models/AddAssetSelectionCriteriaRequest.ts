// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class AddAssetSelectionCriteriaRequestTargetOperationList extends $dara.Model {
  /**
   * @remarks
   * The operation type. Valid values:
   * 
   * - **add**: Adds.
   * - **del**: Deletes.
   * 
   * @example
   * del
   */
  operation?: string;
  /**
   * @remarks
   * The asset ID. If you select assets by machine, the value is the UUID of the machine. If you select assets by group, the value is the group ID. If you select assets by VPC, the value is the VPC ID.
   * 
   * @example
   * 1188****
   */
  target?: string;
  static names(): { [key: string]: string } {
    return {
      operation: 'Operation',
      target: 'Target',
    };
  }

  static types(): { [key: string]: any } {
    return {
      operation: 'string',
      target: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AddAssetSelectionCriteriaRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. Different requests must use different tokens. The token can contain only ASCII characters and cannot exceed 64 characters in length.
   * 
   * @example
   * 02fb3da4-130e-11e9-8e44-0016e04115b
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies the conditions for searching assets. This parameter is in JSON format and is case-sensitive.
   * > You can search for assets by using conditions such as the instance ID, instance name, VPC ID, region, and public IP address of the asset. You can call the [DescribeCriteria](~~DescribeCriteria~~) operation to query the supported search conditions.
   * 
   * @example
   * {"LogicalExp":"AND","Criteria":"[{\"name\":\"osType\",\"value\":\"linux\",\"logicalExp\":\"AND\"},{\"name\":\"alarmStatus\",\"value\":\"YES\",\"logicalExp\":\"AND\"}]"}
   */
  criteria?: string;
  /**
   * @remarks
   * The operation type for the criteria. Valid values:
   * 
   * - **add**: Adds assets.
   * - **del**: Deletes assets.
   * 
   * @example
   * add
   */
  criteriaOperation?: string;
  /**
   * @remarks
   * Specifies whether to only precheck the request. A value of true indicates that only the request is checked and no actual operation is performed. A value of false indicates that the request is executed. Default value: false.
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The unique identifier for the current asset selection.
   * 
   * This parameter is required.
   * 
   * @example
   * 5196d280-5bfa-496a-ba70-8a3935e3****
   */
  selectionKey?: string;
  /**
   * @remarks
   * The list of assets.
   */
  targetOperationList?: AddAssetSelectionCriteriaRequestTargetOperationList[];
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      criteria: 'Criteria',
      criteriaOperation: 'CriteriaOperation',
      dryRun: 'DryRun',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      selectionKey: 'SelectionKey',
      targetOperationList: 'TargetOperationList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      criteria: 'string',
      criteriaOperation: 'string',
      dryRun: 'boolean',
      resourceDirectoryAccountId: 'number',
      selectionKey: 'string',
      targetOperationList: { 'type': 'array', 'itemType': AddAssetSelectionCriteriaRequestTargetOperationList },
    };
  }

  validate() {
    if(Array.isArray(this.targetOperationList)) {
      $dara.Model.validateArray(this.targetOperationList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

