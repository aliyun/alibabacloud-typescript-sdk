// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CompleteProtectedOriginalUploadShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * 使用上传分片时相同的资产 ID、文件大小和校验值。
   * 
   * This parameter is required.
   */
  bodyShrink?: string;
  static names(): { [key: string]: string } {
    return {
      bodyShrink: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bodyShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

