// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemoveTaskInstanceDependenciesRequest extends $dara.Model {
  /**
   * @remarks
   * The comment.
   * 
   * @example
   * this is a comment
   */
  comment?: string;
  /**
   * @remarks
   * The ID of the downstream task instance from which you want to remove upstream dependencies. You can obtain the ID from PagingInfo.TaskInstances[].Id in the response of [ListTaskInstances](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListTaskInstances).
   * 
   * This parameter is required.
   * 
   * @example
   * 1234
   */
  id?: number;
  /**
   * @remarks
   * The IDs of the upstream task instances from which you want to remove dependencies. You can specify up to 100 IDs at a time. You can obtain the IDs from PagingInfo.UpstreamTaskInstances[].TaskInstance.Id in the response of [ListUpstreamTaskInstances](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListUpstreamTaskInstances).
   */
  upstreamTaskInstanceIds?: number[];
  static names(): { [key: string]: string } {
    return {
      comment: 'Comment',
      id: 'Id',
      upstreamTaskInstanceIds: 'UpstreamTaskInstanceIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      id: 'number',
      upstreamTaskInstanceIds: { 'type': 'array', 'itemType': 'number' },
    };
  }

  validate() {
    if(Array.isArray(this.upstreamTaskInstanceIds)) {
      $dara.Model.validateArray(this.upstreamTaskInstanceIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

