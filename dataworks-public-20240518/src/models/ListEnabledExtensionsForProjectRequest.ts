// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEnabledExtensionsForProjectRequest extends $dara.Model {
  /**
   * @remarks
   * The extension point event code. You can obtain it from Extension.BindEventList returned by GetExtension, or see [Extension point event codes](https://www.alibabacloud.com/help/en/dataworks/user-guide/formats-of-event-messages-sent-to-eventbridge).
   * 
   * This parameter is required.
   * 
   * @example
   * commit-file
   */
  eventCode?: string;
  /**
   * @remarks
   * The code type of the file, passed as a string. For example, pass 10 for an ODPS SQL node. If specified, the system filters the extensions based on the file type rules configured for the event. If not specified, file type filtering is skipped. For valid values, see [Node types](https://www.alibabacloud.com/help/en/dataworks/user-guide/dataworks-nodes).
   * 
   * @example
   * 10
   */
  fileType?: string;
  /**
   * @remarks
   * The ID of the target workspace. The value must be a positive integer. You can view it in the workspace list in the DataWorks console.
   * 
   * This parameter is required.
   * 
   * @example
   * 123456
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      eventCode: 'EventCode',
      fileType: 'FileType',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventCode: 'string',
      fileType: 'string',
      projectId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

