// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddMediaWorkflowResponseBodyMediaWorkflow extends $dara.Model {
  /**
   * @remarks
   * The creation time. The time follows the ISO 8601 standard in the YYYY-MM-DDTHH:mm:ssZ format. The time is displayed in UTC.
   * 
   * @example
   * 016-04-01T05:29:37Z
   */
  creationTime?: string;
  /**
   * @remarks
   * The ID of the media workflow. We recommend that you save this ID for subsequent operations on the workflow.
   * 
   * @example
   * e00732b977da427d9177a4deb1aa****
   */
  mediaWorkflowId?: string;
  /**
   * @remarks
   * The name of the media workflow.
   * 
   * @example
   * mediaworkflow-example
   */
  name?: string;
  /**
   * @remarks
   * The state of the media workflow. A newly created workflow is in the **Active** state by default.
   * 
   * @example
   * Active
   */
  state?: string;
  /**
   * @remarks
   * The topology of the media workflow. The value is a JSON object that includes the activity list and activity dependencies.
   */
  topology?: string;
  /**
   * @remarks
   * The trigger mode. Valid values:
   * 
   * - **OssAutoTrigger**: automatically triggered.
   * 
   * - **NotInAuto**: not automatically triggered.
   * 
   * @example
   * OssAutoTrigger
   */
  triggerMode?: string;
  static names(): { [key: string]: string } {
    return {
      creationTime: 'CreationTime',
      mediaWorkflowId: 'MediaWorkflowId',
      name: 'Name',
      state: 'State',
      topology: 'Topology',
      triggerMode: 'TriggerMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      creationTime: 'string',
      mediaWorkflowId: 'string',
      name: 'string',
      state: 'string',
      topology: 'string',
      triggerMode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AddMediaWorkflowResponseBody extends $dara.Model {
  /**
   * @remarks
   * The detailed information of the media workflow.
   */
  mediaWorkflow?: AddMediaWorkflowResponseBodyMediaWorkflow;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * F1D21261-ADB9-406A-1234-491382139D59
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      mediaWorkflow: 'MediaWorkflow',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mediaWorkflow: AddMediaWorkflowResponseBodyMediaWorkflow,
      requestId: 'string',
    };
  }

  validate() {
    if(this.mediaWorkflow && typeof (this.mediaWorkflow as any).validate === 'function') {
      (this.mediaWorkflow as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

