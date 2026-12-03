// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteRecordFileRequest extends $dara.Model {
  /**
   * @remarks
   * The list of screen recording file names to delete.
   * 
   * This parameter is required.
   */
  fileNames?: string[];
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      fileNames: 'FileNames',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileNames: { 'type': 'array', 'itemType': 'string' },
      regionId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.fileNames)) {
      $dara.Model.validateArray(this.fileNames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

