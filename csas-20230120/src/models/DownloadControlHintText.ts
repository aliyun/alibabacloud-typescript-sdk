// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DownloadControlHintText extends $dara.Model {
  alertContent?: string;
  alertTitle?: string;
  static names(): { [key: string]: string } {
    return {
      alertContent: 'AlertContent',
      alertTitle: 'AlertTitle',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertContent: 'string',
      alertTitle: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

