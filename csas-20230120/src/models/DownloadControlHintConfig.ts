// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { DownloadControlHintText } from "./DownloadControlHintText";


export class DownloadControlHintConfig extends $dara.Model {
  blockTextEn?: DownloadControlHintText;
  blockTextZh?: DownloadControlHintText;
  static names(): { [key: string]: string } {
    return {
      blockTextEn: 'BlockTextEn',
      blockTextZh: 'BlockTextZh',
    };
  }

  static types(): { [key: string]: any } {
    return {
      blockTextEn: DownloadControlHintText,
      blockTextZh: DownloadControlHintText,
    };
  }

  validate() {
    if(this.blockTextEn && typeof (this.blockTextEn as any).validate === 'function') {
      (this.blockTextEn as any).validate();
    }
    if(this.blockTextZh && typeof (this.blockTextZh as any).validate === 'function') {
      (this.blockTextZh as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

