// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class FinishAttachmentsUploadTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The lowercase file extension without a leading dot. Keep this value consistent with the one used when creating the upload task.
   * 
   * This parameter is required.
   * 
   * @example
   * md
   */
  fileExtension?: string;
  /**
   * @remarks
   * The original file name. Include the file extension.
   * 
   * This parameter is required.
   * 
   * @example
   * report.md
   */
  sourceName?: string;
  /**
   * @remarks
   * The relative path of the file in the session workspace. Keep this value consistent with the workspacePath returned when creating the upload task.
   * 
   * This parameter is required.
   * 
   * @example
   * source/att_12345678.md
   */
  workspacePath?: string;
  static names(): { [key: string]: string } {
    return {
      fileExtension: 'fileExtension',
      sourceName: 'sourceName',
      workspacePath: 'workspacePath',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileExtension: 'string',
      sourceName: 'string',
      workspacePath: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

