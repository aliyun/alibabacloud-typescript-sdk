// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PublishAndDeployTaskFlowRequest extends $dara.Model {
  /**
   * @remarks
   * The task flow ID. You can obtain this parameter by calling the [ListTaskFlow](https://help.aliyun.com/document_detail/424565.html) or [ListLhTaskFlowAndScenario](https://help.aliyun.com/document_detail/426672.html) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 36***
   */
  dagId?: number;
  /**
   * @remarks
   * The tenant ID.
   * > You can move the pointer over the profile picture in the upper-right corner of the console and view the tenant ID. For more information, see [View tenant information](https://help.aliyun.com/document_detail/181330.html).
   * 
   * @example
   * 3***
   */
  tid?: number;
  /**
   * @remarks
   * The description of the task flow version.
   * 
   * @example
   * vc_test
   */
  versionComments?: string;
  static names(): { [key: string]: string } {
    return {
      dagId: 'DagId',
      tid: 'Tid',
      versionComments: 'VersionComments',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dagId: 'number',
      tid: 'number',
      versionComments: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

