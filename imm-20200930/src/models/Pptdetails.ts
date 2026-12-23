// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PPTDetails extends $dara.Model {
  imagePath?: string;
  PPTShotIndex?: number;
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      imagePath: 'ImagePath',
      PPTShotIndex: 'PPTShotIndex',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      imagePath: 'string',
      PPTShotIndex: 'number',
      startTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

