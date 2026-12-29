// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDeploymentJobCertRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the deployment task. The ID is the task **ID** returned by [CreateDeploymentJob](https://help.aliyun.com/document_detail/2712234.html). You can also obtain the ID by calling the [ListDeploymentJob](https://help.aliyun.com/document_detail/2712223.html) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 8888
   */
  jobId?: number;
  static names(): { [key: string]: string } {
    return {
      jobId: 'JobId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

