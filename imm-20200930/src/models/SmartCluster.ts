// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { SmartClusterRule } from "./SmartClusterRule";


export class SmartCluster extends $dara.Model {
  clusterType?: string;
  createTime?: string;
  datasetName?: string;
  description?: string;
  /**
   * @example
   * 42
   */
  metaLockVersion?: number;
  name?: string;
  objectId?: string;
  objectStatus?: string;
  objectType?: string;
  ownerId?: string;
  projectName?: string;
  reason?: string;
  rule?: SmartClusterRule;
  rules?: SmartClusterRule[];
  updateTime?: string;
  static names(): { [key: string]: string } {
    return {
      clusterType: 'ClusterType',
      createTime: 'CreateTime',
      datasetName: 'DatasetName',
      description: 'Description',
      metaLockVersion: 'MetaLockVersion',
      name: 'Name',
      objectId: 'ObjectId',
      objectStatus: 'ObjectStatus',
      objectType: 'ObjectType',
      ownerId: 'OwnerId',
      projectName: 'ProjectName',
      reason: 'Reason',
      rule: 'Rule',
      rules: 'Rules',
      updateTime: 'UpdateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterType: 'string',
      createTime: 'string',
      datasetName: 'string',
      description: 'string',
      metaLockVersion: 'number',
      name: 'string',
      objectId: 'string',
      objectStatus: 'string',
      objectType: 'string',
      ownerId: 'string',
      projectName: 'string',
      reason: 'string',
      rule: SmartClusterRule,
      rules: { 'type': 'array', 'itemType': SmartClusterRule },
      updateTime: 'string',
    };
  }

  validate() {
    if(this.rule && typeof (this.rule as any).validate === 'function') {
      (this.rule as any).validate();
    }
    if(Array.isArray(this.rules)) {
      $dara.Model.validateArray(this.rules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

