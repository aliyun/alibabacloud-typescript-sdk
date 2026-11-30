// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ConfirmUploadRequest extends $dara.Model {
  /**
   * @remarks
   * 上传记录业务句柄；值是服务端返回的字符串，不是自增主键。
   * 
   * This parameter is required.
   */
  uploadRecordId?: string;
  static names(): { [key: string]: string } {
    return {
      uploadRecordId: 'UploadRecordId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      uploadRecordId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

