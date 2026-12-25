// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DownloadControlFileType extends $dara.Model {
  category?: string;
  fileId?: string;
  format?: string;
  static names(): { [key: string]: string } {
    return {
      category: 'Category',
      fileId: 'FileId',
      format: 'Format',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      fileId: 'string',
      format: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

