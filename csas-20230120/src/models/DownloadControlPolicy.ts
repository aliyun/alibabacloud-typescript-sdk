// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { DownloadControlMatchExpression } from "./DownloadControlMatchExpression";
import { DownloadControlHintConfig } from "./DownloadControlHintConfig";


export class DownloadControlPolicy extends $dara.Model {
  description?: string;
  devTags?: string[];
  deviceGroupIds?: string[];
  downloadAction?: string;
  matchExpression?: DownloadControlMatchExpression;
  matchMode?: string;
  policyId?: string;
  policyName?: string;
  popHintConfig?: DownloadControlHintConfig;
  priority?: number;
  status?: string;
  targetIds?: string[];
  targetType?: string;
  userGroupIds?: string[];
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      devTags: 'DevTags',
      deviceGroupIds: 'DeviceGroupIds',
      downloadAction: 'DownloadAction',
      matchExpression: 'MatchExpression',
      matchMode: 'MatchMode',
      policyId: 'PolicyId',
      policyName: 'PolicyName',
      popHintConfig: 'PopHintConfig',
      priority: 'Priority',
      status: 'Status',
      targetIds: 'TargetIds',
      targetType: 'TargetType',
      userGroupIds: 'UserGroupIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      devTags: { 'type': 'array', 'itemType': 'string' },
      deviceGroupIds: { 'type': 'array', 'itemType': 'string' },
      downloadAction: 'string',
      matchExpression: DownloadControlMatchExpression,
      matchMode: 'string',
      policyId: 'string',
      policyName: 'string',
      popHintConfig: DownloadControlHintConfig,
      priority: 'number',
      status: 'string',
      targetIds: { 'type': 'array', 'itemType': 'string' },
      targetType: 'string',
      userGroupIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.devTags)) {
      $dara.Model.validateArray(this.devTags);
    }
    if(Array.isArray(this.deviceGroupIds)) {
      $dara.Model.validateArray(this.deviceGroupIds);
    }
    if(this.matchExpression && typeof (this.matchExpression as any).validate === 'function') {
      (this.matchExpression as any).validate();
    }
    if(this.popHintConfig && typeof (this.popHintConfig as any).validate === 'function') {
      (this.popHintConfig as any).validate();
    }
    if(Array.isArray(this.targetIds)) {
      $dara.Model.validateArray(this.targetIds);
    }
    if(Array.isArray(this.userGroupIds)) {
      $dara.Model.validateArray(this.userGroupIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

