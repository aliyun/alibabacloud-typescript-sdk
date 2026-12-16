// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemoveTaskInstanceDependenciesShrinkRequest extends $dara.Model {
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
  upstreamTaskInstanceIdsShrink?: string;
  static names(): { [key: string]: string } {
    return {
      comment: 'Comment',
      id: 'Id',
      upstreamTaskInstanceIdsShrink: 'UpstreamTaskInstanceIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      id: 'number',
      upstreamTaskInstanceIdsShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

